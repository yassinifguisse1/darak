"use client";

import { useMemo, useState } from "react";
import type { ListingType } from "@/lib/listings/types";
import type { Listing } from "@/lib/listings/types";
import { ListingCard } from "../listings/listing-card";

const TYPES: Array<{ key: "all" | ListingType; label: string }> = [
  { key: "all", label: "Tous les biens" },
  { key: "Villa", label: "Villas" },
  { key: "Appartement", label: "Appartements" },
  { key: "Terrain", label: "Terrains" },
];

export function AgadirSaleListings({ listings }: { listings: Listing[] }) {
  const [active, setActive] = useState<"all" | ListingType>("all");

  const filtered = useMemo(() => {
    if (active === "all") return listings;
    return listings.filter((l) => l.type === active);
  }, [active, listings]);

  return (
    <section className="py-20 md:py-28">
      <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-headline text-3xl font-extrabold text-primary md:text-4xl">
            Biens à vendre à Agadir
          </h2>
          <p className="mt-3 text-lg text-on-surface-variant">
            Une sélection premium — villas en bord d’océan, penthouses Marina et
            adresses confidentielles.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {TYPES.map((t) => {
            const on = t.key === active;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActive(t.key)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  on
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant text-primary hover:bg-primary hover:text-white"
                }`}
                aria-pressed={on}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length ? (
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-black/10 bg-white p-10">
          <p className="font-headline text-2xl font-bold text-primary">
            Aucun résultat pour ce type
          </p>
          <p className="mt-2 text-outline">
            Essayez un autre type de bien ou revenez à “Tous les biens”.
          </p>
        </div>
      )}
    </section>
  );
}

