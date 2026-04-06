"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MaterialIcon } from "../material-icon";
import { ROUTES } from "@/lib/routes";

const AMENITIES = [
  "Piscine",
  "Jardin",
  "Spa",
  "Garage",
  "Terrasse",
  "Vue mer",
  "Sécurité",
] as const;

const TYPES = ["Riad", "Villa", "Appartement", "Terrain"] as const;

export function ListingsFilters({
  transaction,
  cities,
}: {
  transaction: "vente" | "location";
  cities: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const initialAmenities = useMemo(() => {
    const a = params.getAll("amenities").flatMap((v) => v.split(","));
    return new Set(a.map((s) => s.trim()).filter(Boolean));
  }, [params]);

  const [city, setCity] = useState(params.get("city") ?? "");
  const [type, setType] = useState(params.get("type") ?? "");
  const [priceMin, setPriceMin] = useState(params.get("priceMin") ?? "");
  const [priceMax, setPriceMax] = useState(params.get("priceMax") ?? "");
  const [bedroomsMin, setBedroomsMin] = useState(params.get("bedroomsMin") ?? "");
  const [bathroomsMin, setBathroomsMin] = useState(
    params.get("bathroomsMin") ?? "",
  );
  const [surfaceMin, setSurfaceMin] = useState(params.get("surfaceMin") ?? "");
  const [amenities, setAmenities] = useState<Set<string>>(initialAmenities);

  const apply = () => {
    const next = new URLSearchParams(params.toString());
    next.delete("page");

    const put = (k: string, v: string) => {
      if (v.trim()) next.set(k, v.trim());
      else next.delete(k);
    };

    put("city", city);
    put("type", type);
    put("priceMin", priceMin);
    put("priceMax", priceMax);
    put("bedroomsMin", bedroomsMin);
    put("bathroomsMin", bathroomsMin);
    put("surfaceMin", surfaceMin);

    next.delete("amenities");
    const a = [...amenities].sort();
    if (a.length) next.set("amenities", a.join(","));

    startTransition(() => {
      const qs = next.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname);
    });
  };

  const reset = () => {
    setCity("");
    setType("");
    setPriceMin("");
    setPriceMax("");
    setBedroomsMin("");
    setBathroomsMin("");
    setSurfaceMin("");
    setAmenities(new Set());
    startTransition(() => router.push(pathname));
  };

  const toggleAmenity = (a: string) => {
    setAmenities((prev) => {
      const next = new Set(prev);
      if (next.has(a)) next.delete(a);
      else next.add(a);
      return next;
    });
  };

  const switchTransaction = (nextTransaction: "vente" | "location") => {
    if (nextTransaction === transaction) return;
    const nextPath =
      nextTransaction === "vente" ? ROUTES.aVendre : ROUTES.aLouer;
    const next = new URLSearchParams(params.toString());
    next.delete("page");
    startTransition(() => {
      const qs = next.toString();
      router.push(qs ? `${nextPath}?${qs}` : nextPath);
    });
  };

  return (
    <aside className="lg:w-80 lg:shrink-0">
      <div className="sticky top-28 rounded-xl bg-surface-container-low p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h3 className="font-headline text-xl font-bold text-primary">
            Filtres avancés
          </h3>
          <button
            type="button"
            onClick={reset}
            className="rounded-full px-3 py-1 text-xs font-semibold text-primary/80 hover:bg-black/5 disabled:opacity-50"
            disabled={pending}
          >
            Réinitialiser
          </button>
        </div>

        <div className="space-y-6" aria-label="Filtres">
          <div className="grid grid-cols-2 gap-2 rounded-full bg-surface-container-highest p-1">
            <button
              type="button"
              onClick={() => switchTransaction("vente")}
              disabled={pending}
              className={`flex items-center justify-center gap-2 rounded-full py-2 text-sm font-bold shadow-sm transition-colors disabled:opacity-60 ${
                transaction === "vente"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:bg-black/5"
              }`}
              aria-pressed={transaction === "vente"}
            >
              <MaterialIcon name="sell" />
              Vente
            </button>
            <button
              type="button"
              onClick={() => switchTransaction("location")}
              disabled={pending}
              className={`flex items-center justify-center gap-2 rounded-full py-2 text-sm font-bold shadow-sm transition-colors disabled:opacity-60 ${
                transaction === "location"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:bg-black/5"
              }`}
              aria-pressed={transaction === "location"}
            >
              <MaterialIcon name="key" />
              Location
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-secondary">
                Ville
              </label>
              <select
                className="h-12 w-full rounded-lg border-none bg-surface-container-lowest px-4 focus:ring-2 focus:ring-primary"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="">Toutes</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-secondary">
                Type de bien
              </label>
              <select
                className="h-12 w-full rounded-lg border-none bg-surface-container-lowest px-4 focus:ring-2 focus:ring-primary"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="">Tous</option>
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-secondary">
              Budget (MAD)
            </label>
            <div className="flex items-center gap-2">
              <input
                className="h-10 w-full rounded-lg border-none bg-surface-container-lowest px-3 text-sm"
                placeholder="Min"
                inputMode="numeric"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
              />
              <span className="text-outline" aria-hidden>
                -
              </span>
              <input
                className="h-10 w-full rounded-lg border-none bg-surface-container-lowest px-3 text-sm"
                placeholder="Max"
                inputMode="numeric"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="mb-4 block text-xs font-bold uppercase tracking-wider text-secondary">
              Commodités
            </label>
            <div className="flex flex-wrap gap-2">
              {AMENITIES.map((a) => {
                const active = amenities.has(a);
                return (
                  <button
                    key={a}
                    type="button"
                    onClick={() => toggleAmenity(a)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary text-on-primary"
                        : "bg-primary-fixed-dim/30 text-on-surface hover:bg-outline-variant"
                    }`}
                    aria-pressed={active}
                  >
                    {a}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-secondary">
                Chambres
              </label>
              <input
                className="h-10 w-full rounded-lg border-none bg-surface-container-lowest px-3 text-sm"
                placeholder="2+"
                type="number"
                min={0}
                value={bedroomsMin}
                onChange={(e) => setBedroomsMin(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-secondary">
                SDB
              </label>
              <input
                className="h-10 w-full rounded-lg border-none bg-surface-container-lowest px-3 text-sm"
                placeholder="1+"
                type="number"
                min={0}
                value={bathroomsMin}
                onChange={(e) => setBathroomsMin(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-secondary">
              Surface min (m²)
            </label>
            <input
              className="h-10 w-full rounded-lg border-none bg-surface-container-lowest px-3 text-sm"
              placeholder="150"
              type="number"
              min={0}
              value={surfaceMin}
              onChange={(e) => setSurfaceMin(e.target.value)}
            />
          </div>

          <button
            type="button"
            onClick={apply}
            disabled={pending}
            className="w-full rounded-full bg-primary py-4 font-bold text-on-primary shadow-lg shadow-primary/10 transition-colors hover:bg-primary-container disabled:opacity-60"
          >
            {pending ? "Application..." : "Appliquer les filtres"}
          </button>
        </div>
      </div>
    </aside>
  );
}

