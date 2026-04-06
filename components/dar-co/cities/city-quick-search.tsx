"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CITY_LABELS, CITY_SLUGS, villePath } from "@/lib/routes";
import { MaterialIcon } from "@/components/dar-co/material-icon";

export function CityQuickSearch() {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return CITY_SLUGS;
    return CITY_SLUGS.filter((slug) =>
      CITY_LABELS[slug].toLowerCase().includes(needle),
    );
  }, [q]);

  return (
    <div className="rounded-3xl border border-black/8 bg-white p-5 shadow-sm md:p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
            Trouver une destination
          </p>
          <h3 className="mt-2 font-headline text-2xl font-extrabold text-primary">
            Recherchez une ville
          </h3>
          <p className="mt-2 max-w-xl text-sm text-on-surface-variant">
            Accédez à nos pages par destination (quartiers, tendances et sélection premium).
          </p>
        </div>

        <div className="relative w-full md:w-88">
          <div className="absolute inset-0 rounded-full bg-white/35 shadow-[0_12px_40px_-26px_rgba(0,51,49,0.55)] ring-1 ring-black/5 backdrop-blur-xl" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ex: Agadir, Marrakech…"
            className="relative h-12 w-full rounded-full border border-black/8 bg-transparent px-5 pr-11 text-sm font-semibold text-on-surface outline-none placeholder:text-outline/70 focus:border-primary/30 focus:ring-2 focus:ring-primary/25"
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-primary/70">
            <MaterialIcon name="search" />
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((slug) => (
          <Link
            key={slug}
            href={villePath(slug)}
            className="group flex items-center justify-between rounded-2xl border border-black/8 bg-white px-4 py-4 text-sm font-semibold text-primary transition-colors hover:border-primary/25 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {CITY_LABELS[slug]}
            <span className="text-outline transition-transform group-hover:translate-x-1">
              <MaterialIcon name="arrow_forward" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

