"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { IControl } from "maplibre-gl";
import { MaterialIcon } from "@/components/dar-co/material-icon";

type LngLat = { lng: number; lat: number };

type Maplibre = typeof import("maplibre-gl");
type Map = import("maplibre-gl").Map;
type Marker = import("maplibre-gl").Marker;

/** True 2D ↔ 3D toggle (MapLibre’s pitch widget often only flattens). */
function createPitchToggleControl(): IControl {
  let mapInstance: Map | undefined;
  let button: HTMLButtonElement;
  let container: HTMLDivElement;

  function syncButton() {
    if (!mapInstance || !button) return;
    const is3d = mapInstance.getPitch() >= 12;
    button.setAttribute("aria-pressed", is3d ? "true" : "false");
    const next = is3d ? "Vue plan (2D)" : "Vue inclinée (3D)";
    button.title = next;
    button.setAttribute("aria-label", next);
    button.textContent = is3d ? "2D" : "3D";
  }

  function onMoveEnd() {
    syncButton();
  }

  return {
    onAdd(map: Map) {
      mapInstance = map;
      container = document.createElement("div");
      container.className = "maplibregl-ctrl maplibregl-ctrl-group dar-co-pitch-toggle";

      button = document.createElement("button");
      button.type = "button";
      button.className = "maplibregl-ctrl-icon dar-co-pitch-toggle-btn";

      button.addEventListener("click", () => {
        if (!mapInstance) return;
        if (mapInstance.getPitch() < 12) {
          mapInstance.easeTo({
            pitch: MAP_3D.pitch,
            bearing: MAP_3D.bearing,
            duration: 520,
            essential: true,
          });
        } else {
          mapInstance.easeTo({
            pitch: 0,
            duration: 520,
            essential: true,
          });
        }
        syncButton();
      });

      map.on("moveend", onMoveEnd);
      container.appendChild(button);
      syncButton();
      return container;
    },
    onRemove() {
      mapInstance?.off("moveend", onMoveEnd);
      mapInstance = undefined;
    },
  };
}

const DEFAULTS: Record<string, { center: LngLat; zoom: number }> = {
  Marrakech: { center: { lng: -7.9898, lat: 31.6295 }, zoom: 11.6 },
  Casablanca: { center: { lng: -7.5898, lat: 33.5731 }, zoom: 11.2 },
  Rabat: { center: { lng: -6.8498, lat: 34.0209 }, zoom: 11.6 },
  Agadir: { center: { lng: -9.5981, lat: 30.4278 }, zoom: 11.2 },
  Tangier: { center: { lng: -5.812, lat: 35.7595 }, zoom: 11.2 },
};

const MAP_STYLE_URL =
  process.env.NEXT_PUBLIC_MAP_STYLE_URL ??
  // Pastel streets (beige / greens / blue water / yellow roads) — OpenFreeMap, no API key.
  // Style includes `fill-extrusion` buildings; they need zoom ~14+ plus pitch to read as “3D”.
  "https://tiles.openfreemap.org/styles/liberty";

/**
 * Arabic / Hebrew: cursive + RTL in labels. Do not override `text-font` to a custom Noto stack here:
 * OpenFreeMap glyph URLs are per exact font stack; a combined Arabic+Latin stack 404s on shaped
 * codepoints (e.g. U+FECE → range 65024–65279).
 */
const MAPLIBRE_RTL_PLUGIN_URL =
  process.env.NEXT_PUBLIC_MAPLIBRE_RTL_PLUGIN_URL ??
  "https://cdn.jsdelivr.net/npm/@mapbox/mapbox-gl-rtl-text@0.2.3/mapbox-gl-rtl-text.min.js";

async function ensureMaplibreRtlTextPlugin(maplibregl: Maplibre) {
  try {
    if (maplibregl.getRTLTextPluginStatus() === "loaded") return;
  } catch {
    return;
  }
  try {
    await maplibregl.setRTLTextPlugin(MAPLIBRE_RTL_PLUGIN_URL, true);
  } catch {
    /* already registered or blocked */
  }
}

/** Liberty / OpenMapTiles often reference POI icons missing from the bundled sprite — silence warnings. */
function attachStyleImageMissingFallback(map: Map) {
  map.on("styleimagemissing", (e: { id: string }) => {
    const { id } = e;
    if (!id || map.hasImage(id)) return;
    try {
      map.addImage(id, {
        width: 1,
        height: 1,
        data: new Uint8Array(4),
      });
    } catch {
      /* ignore */
    }
  });
}

/** Oblique camera — building extrusions + depth like Maps 3D (not global terrain DEM). */
const MAP_3D = {
  pitch: 60,
  bearing: -32,
  maxPitch: 85,
  /** Liberty building-3d layer is minzoom ~14 — stay at/above this for extrusions. */
  minZoomBuildings: 14.35,
  /** Tight view for GPS / precise pin */
  zoomLocate: 15.6,
  /** After a map click, at least this zoom so the pin reads as a precise point, not a whole block */
  minZoomPick: 16.35,
} as const;

const PIN_ANIM_MS = 900;

function cameraFlyOptions(
  map: Map | null | undefined,
  center: [number, number],
  zoom: number,
  duration: number,
  bearingFor3d?: number,
) {
  const use3d = map == null || map.getPitch() >= 12;
  return {
    center,
    zoom,
    duration,
    pitch: use3d ? MAP_3D.pitch : 0,
    bearing: use3d ? (bearingFor3d ?? MAP_3D.bearing) : (map?.getBearing() ?? 0),
    essential: true as const,
  };
}

function playPinDropAnimation(root: HTMLElement | null) {
  if (!root) return;
  root.classList.remove("pin-drop-animate");
  root.offsetHeight;
  root.classList.add("pin-drop-animate");
  window.setTimeout(() => root.classList.remove("pin-drop-animate"), PIN_ANIM_MS);
}

function toRad(v: number) {
  return (v * Math.PI) / 180;
}

function haversineKm(a: LngLat, b: LngLat) {
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s1 = Math.sin(dLat / 2);
  const s2 = Math.sin(dLng / 2);
  const aa =
    s1 * s1 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * (s2 * s2);
  return 2 * R * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
}

function nearestCityFromDefaults(coords: LngLat) {
  let best: { name: string; distKm: number } | null = null;
  for (const [name, def] of Object.entries(DEFAULTS)) {
    const distKm = haversineKm(coords, def.center);
    if (!best || distKm < best.distKm) best = { name, distKm };
  }
  return best?.name ?? null;
}

/**
 * Teardrop pin: MapLibre `anchor: "bottom"` aligns the tip to one exact lat/lng (not a large circular “zone”).
 */
function createPinMarkerElement() {
  const root = document.createElement("div");
  root.className = "dar-co-pin-marker-root";
  root.style.cursor = "grab";
  root.setAttribute("role", "img");
  root.setAttribute(
    "aria-label",
    "Point précis : la pointe touche l’emplacement exact sur la carte",
  );

  const pulse = document.createElement("div");
  pulse.className = "dar-co-pin-marker-pulse";
  pulse.setAttribute("aria-hidden", "true");

  const body = document.createElement("div");
  body.className = "dar-co-pin-marker-body";
  body.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="50" viewBox="0 0 24 24" role="presentation" aria-hidden="true" style="overflow: visible">
      <path
        fill="#003331"
        stroke="#e9c176"
        stroke-width="0.75"
        stroke-linejoin="round"
        d="M12 2C8.5 2 5.5 5 5.5 8.5 5.5 12.2 12 21.5 12 21.5 12 21.5 18.5 12.2 18.5 8.5 18.5 5 15.5 2 12 2z"
      />
      <circle cx="12" cy="8.8" r="3" fill="#ffdea5" />
    </svg>
  `;

  root.appendChild(pulse);
  root.appendChild(body);

  return root;
}

export function PinLocationMap({
  city = "Marrakech",
  height = 400,
  onLocatedCity,
}: {
  city?: string;
  height?: number;
  /** Fires when browser geolocation resolves so the form city can match. */
  onLocatedCity?: (cityName: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  const markerRef = useRef<Marker | null>(null);
  const pinRootRef = useRef<HTMLDivElement | null>(null);
  const onLocatedCityRef = useRef(onLocatedCity);
  onLocatedCityRef.current = onLocatedCity;

  const initial = DEFAULTS[city] ?? DEFAULTS.Marrakech;
  const coordsRef = useRef<LngLat>(initial.center);
  const [detectedCity, setDetectedCity] = useState<string | null>(null);

  const headerCity = detectedCity ?? city;

  const flyToAndPin = useCallback((next: LngLat, zoom: number, animate: boolean) => {
    markerRef.current?.setLngLat?.([next.lng, next.lat]);
    const z = Math.max(zoom, MAP_3D.minZoomBuildings);
    mapRef.current?.flyTo?.(
      cameraFlyOptions(mapRef.current, [next.lng, next.lat], z, 650),
    );
    coordsRef.current = next;
    if (animate) playPinDropAnimation(pinRootRef.current);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;

    async function boot() {
      if (!containerRef.current) return;
      if (mapRef.current) return;

      const maplibregl = (await import("maplibre-gl")) as unknown as Maplibre;
      if (cancelled) return;

      await ensureMaplibreRtlTextPlugin(maplibregl);

      const container = containerRef.current;

      const map = new maplibregl.Map({
        container,
        style: MAP_STYLE_URL,
        center: [initial.center.lng, initial.center.lat],
        zoom: Math.max(initial.zoom, MAP_3D.minZoomBuildings),
        pitch: MAP_3D.pitch,
        bearing: MAP_3D.bearing,
        maxPitch: MAP_3D.maxPitch,
        attributionControl: false,
        cooperativeGestures: true,
      });

      attachStyleImageMissingFallback(map);

      const safeResize = () => {
        try {
          map.resize();
        } catch {
          /* noop */
        }
      };

      map.once("load", () => {
        safeResize();
        try {
          map.getCanvas().style.cursor = "crosshair";
        } catch {
          /* noop */
        }
      });

      resizeObserver = new ResizeObserver(() => safeResize());
      resizeObserver.observe(container);

      map.addControl(
        new maplibregl.AttributionControl({ compact: true }),
        "bottom-right",
      );

      map.addControl(
        new maplibregl.NavigationControl({ showCompass: true, visualizePitch: false }),
        "top-right",
      );
      map.addControl(createPitchToggleControl(), "top-right");
      map.addControl(new maplibregl.FullscreenControl(), "top-right");

      const pinEl = createPinMarkerElement();
      pinRootRef.current = pinEl;

      const marker = new maplibregl.Marker({
        element: pinEl,
        anchor: "bottom",
        draggable: true,
      })
        .setLngLat([initial.center.lng, initial.center.lat])
        .addTo(map);

      marker.on("dragend", () => {
        const ll = marker.getLngLat();
        coordsRef.current = { lng: ll.lng, lat: ll.lat };
        playPinDropAnimation(pinRootRef.current);
      });

      map.on("click", (e: import("maplibre-gl").MapMouseEvent) => {
        marker.setLngLat(e.lngLat);
        coordsRef.current = { lng: e.lngLat.lng, lat: e.lngLat.lat };
        playPinDropAnimation(pinRootRef.current);
        if (map.getZoom() < MAP_3D.minZoomPick) {
          map.easeTo({
            center: e.lngLat,
            zoom: MAP_3D.minZoomPick,
            duration: 420,
            pitch: map.getPitch(),
            bearing: map.getBearing(),
            essential: true,
          });
        }
      });

      mapRef.current = map;
      markerRef.current = marker;

      requestAnimationFrame(safeResize);

      // Auto geolocation (browser permission prompt — no button).
      if (typeof navigator !== "undefined" && "geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            if (cancelled) return;
            const next = { lng: pos.coords.longitude, lat: pos.coords.latitude };
            const near = nearestCityFromDefaults(next);
            marker.setLngLat([next.lng, next.lat]);
            map.flyTo(
              cameraFlyOptions(
                map,
                [next.lng, next.lat],
                Math.max(MAP_3D.zoomLocate, MAP_3D.minZoomPick),
                750,
                -40,
              ),
            );
            coordsRef.current = next;
            if (near) {
              setDetectedCity(near);
              onLocatedCityRef.current?.(near);
            }
            playPinDropAnimation(pinRootRef.current);
          },
          () => {
            /* Denied or error — stay on selected city */
          },
          {
            enableHighAccuracy: true,
            maximumAge: 30_000,
            timeout: 12_000,
          },
        );
      }
    }

    void boot();

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      resizeObserver = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const next = DEFAULTS[city];
    if (!next || !mapRef.current || !markerRef.current) return;
    setDetectedCity(null);
    mapRef.current.flyTo(
      cameraFlyOptions(mapRef.current, [next.center.lng, next.center.lat], Math.max(next.zoom, MAP_3D.minZoomBuildings), 650),
    );
    markerRef.current.setLngLat([next.center.lng, next.center.lat]);
    coordsRef.current = next.center;
    playPinDropAnimation(pinRootRef.current);
  }, [city]);

  useEffect(() => {
    return () => {
      pinRootRef.current = null;
      try {
        markerRef.current?.remove?.();
      } catch {}
      try {
        mapRef.current?.remove?.();
      } catch {}
      markerRef.current = null;
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      className="grid min-h-0 overflow-hidden rounded-2xl border border-primary/15 bg-linear-to-br from-primary/[0.07] via-surface-container-low to-secondary-container/35 shadow-md shadow-primary/5"
      style={{
        height,
        gridTemplateRows: "auto minmax(0, 1fr)",
      }}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-primary/10 bg-surface-container-low/90 px-4 py-3 backdrop-blur-sm">
        <div className="min-w-0">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">
            Pin Location
          </p>
          <p className="mt-0.5 truncate text-sm font-bold text-primary">{headerCity}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary px-3.5 py-2 text-xs font-extrabold text-secondary-fixed shadow-sm transition-colors hover:bg-primary-container"
            onClick={() => {
              const next = DEFAULTS[city] ?? DEFAULTS.Marrakech;
              setDetectedCity(null);
              flyToAndPin(next.center, next.zoom, true);
            }}
            title="Recentrer sur la ville sélectionnée"
          >
            <span className="inline-flex" aria-hidden>
              <MaterialIcon name="my_location" />
            </span>
            Centrer
          </button>
        </div>
      </div>

      <div className="relative min-h-0 min-w-0 overflow-hidden">
        <div
          ref={containerRef}
          className="dar-co-map absolute inset-0 size-full rounded-b-2xl ring-1 ring-primary/10 ring-inset"
          aria-label="Carte : touchez un point précis pour placer l’épingle"
        />
        <div className="pointer-events-none absolute bottom-10 left-3 right-3 z-10 sm:bottom-9">
         
        </div>
      </div>
    </div>
  );
}
