import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "./material-icon";

export type FeaturedPropertyCardProps = {
  listingId: string;
  href?: string;
  imageSrc: string;
  imageAlt: string;
  badge: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
};

export function FeaturedPropertyCard({
  listingId,
  href = "#",
  imageSrc,
  imageAlt,
  badge,
  title,
  location,
  price,
  beds,
  baths,
}: FeaturedPropertyCardProps) {
  const titleId = `listing-title-${listingId}`;

  return (
    <Link
      href={href}
      className="group/card block overflow-hidden rounded-3xl border border-black/8 bg-white shadow-[0_12px_40px_-16px_rgba(0,51,49,0.12)] ring-1 ring-primary/5 transition-[transform,box-shadow,border-color] duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_28px_56px_-20px_rgba(0,51,49,0.22)] motion-safe:hover:ring-primary/10 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      aria-labelledby={titleId}
    >
      <div className="relative h-60 overflow-hidden sm:h-64 md:h-72 lg:h-80">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover/card:scale-[1.04] motion-reduce:group-hover/card:scale-100"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent opacity-90"
          aria-hidden
        />
        <div className="absolute left-3 top-3 md:left-4 md:top-4">
          <span className="inline-flex items-center rounded-full border border-white/40 bg-white/92 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary shadow-sm backdrop-blur-sm md:text-xs">
            {badge}
          </span>
        </div>
        <span
          className="absolute bottom-3 right-3 flex size-10 translate-y-1 items-center justify-center rounded-full bg-white/95 text-primary opacity-0 shadow-md transition-all duration-300 motion-safe:group-hover/card:translate-y-0 motion-safe:group-hover/card:opacity-100 md:bottom-4 md:right-4"
          aria-hidden
        >
          <MaterialIcon name="arrow_forward" />
        </span>
      </div>

      <div className="border-t border-black/5 p-5 md:p-6 lg:p-7">
        <h3
          id={titleId}
          className="font-headline text-xl font-bold leading-snug text-primary md:text-2xl"
        >
          {title}
        </h3>
        <p className="mt-2 flex items-start gap-1.5 text-sm leading-snug text-outline md:text-[0.9375rem]">
          <MaterialIcon name="location_on" />
          <span>{location}</span>
        </p>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-black/5 pt-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-outline">
              Prix affiché
            </p>
            <p className="mt-0.5 font-headline text-xl font-black tabular-nums tracking-tight text-primary md:text-2xl">
              {price}
            </p>
          </div>
          <div className="flex gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-surface-container-low px-3 py-2 text-sm font-semibold text-primary">
              <MaterialIcon name="bed" />
              <span className="tabular-nums">{beds}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-surface-container-low px-3 py-2 text-sm font-semibold text-primary">
              <MaterialIcon name="bathtub" />
              <span className="tabular-nums">{baths}</span>
            </span>
          </div>
        </div>

        <span className="mt-4 inline-flex items-center gap-0.5 text-sm font-semibold text-primary">
          Voir la fiche
          <span
            className="transition-transform duration-300 motion-safe:group-hover/card:translate-x-0.5"
            aria-hidden
          >
            <MaterialIcon name="chevron_right" />
          </span>
        </span>
      </div>
    </Link>
  );
}
