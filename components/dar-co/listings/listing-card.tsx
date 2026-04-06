import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/lib/listings/types";
import { formatMad } from "@/lib/listings/filter";
import { MaterialIcon } from "../material-icon";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="group relative overflow-hidden rounded-xl bg-surface-container-lowest transition-all duration-300 hover:translate-y-[-8px] shadow-[0_4px_20px_-10px_rgba(0,51,49,0.1)]">
      <Link
        href={`/biens/${listing.id}`}
        className="absolute inset-0 z-1"
        aria-label={`Voir le détail de ${listing.title}`}
      />
      <div className="relative h-[340px] overflow-hidden">
        <Image
          src={listing.image.url}
          alt={listing.image.alt}
          fill
          sizes="(min-width: 1024px) 540px, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          priority={listing.featuredLabel === "Premium"}
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {listing.verified ? (
            <span className="rounded-full bg-secondary px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white shadow-lg">
              Vérifié
            </span>
          ) : null}
          {listing.featuredLabel ? (
            <span className="rounded-full bg-primary/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white shadow-lg backdrop-blur-md">
              {listing.featuredLabel}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          className="absolute bottom-4 right-4 z-2 rounded-full bg-white/20 p-3 text-white backdrop-blur-xl transition-all hover:bg-white hover:text-primary"
          aria-label="Ajouter aux favoris"
        >
          <span
            className="material-symbols-outlined"
            aria-hidden
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            favorite
          </span>
        </button>
      </div>

      <div className="p-8">
        <div className="mb-4 flex items-start justify-between gap-6">
          <h2 className="font-headline text-2xl font-bold leading-tight text-primary">
            {listing.title}
          </h2>
          <p className="font-headline text-xl font-extrabold text-secondary whitespace-nowrap">
            {formatMad(listing.priceMad)}
          </p>
        </div>

        <p className="mb-6 flex items-center gap-2 text-sm text-on-surface-variant">
          <MaterialIcon name="location_on" />
          <span>
            {listing.city}
            {listing.areaLabel ? `, ${listing.areaLabel}` : ""}
          </span>
        </p>

        <div className="border-t border-surface-container-high pt-6">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-on-surface-variant">
            <div className="flex items-center gap-2">
              <MaterialIcon name="bed" />
              <span className="text-sm font-bold">{listing.bedrooms}</span>
            </div>
            <div className="flex items-center gap-2">
              <MaterialIcon name="bathtub" />
              <span className="text-sm font-bold">{listing.bathrooms}</span>
            </div>
            {listing.surfaceM2 ? (
              <div className="flex items-center gap-2">
                <MaterialIcon name="square_foot" />
                <span className="text-sm font-bold">{listing.surfaceM2} m²</span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

