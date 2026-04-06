import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { DAR_CO_HOME_IMAGES } from "./home-images";
import { FeaturedPropertyCard } from "./featured-property-card";

const LISTINGS = [
  {
    id: "villa-al-majal",
    href: ROUTES.aVendre,
    imageSrc: DAR_CO_HOME_IMAGES.villaMarrakech,
    imageAlt: "Villa contemporaine à la Palmeraie, Marrakech",
    badge: "Marrakech",
    title: "Villa Al-Majal",
    location: "Palmeraie, Marrakech",
    price: "12 500 000 MAD",
    beds: 5,
    baths: 4,
  },
  {
    id: "penthouse-anfa-sky",
    href: ROUTES.aVendre,
    imageSrc: DAR_CO_HOME_IMAGES.penthouseCasablanca,
    imageAlt: "Penthouse vue mer à Anfa, Casablanca",
    badge: "Casablanca",
    title: "Penthouse Anfa Sky",
    location: "Anfa, Casablanca",
    price: "8 900 000 MAD",
    beds: 3,
    baths: 3,
  },
  {
    id: "residence-les-dunes",
    href: ROUTES.aVendre,
    imageSrc: DAR_CO_HOME_IMAGES.agadir,
    imageAlt: "Résidence de prestige en bord de mer, Agadir",
    badge: "Agadir",
    title: "Résidence Les Dunes",
    location: "Baie d'Agadir",
    price: "6 450 000 MAD",
    beds: 4,
    baths: 4,
  },
] as const;

export function HomeFeaturedPropertiesSection() {
  return (
    <section
      className="relative z-10 bg-surface px-5 pb-20 pt-10 md:px-10 md:pb-28 md:pt-14 lg:px-12"
      aria-labelledby="featured-properties-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-secondary">
              Collections exclusives
            </p>
            <h2
              id="featured-properties-heading"
              className="font-headline text-3xl font-extrabold leading-tight tracking-tight text-primary md:text-4xl"
            >
              Propriétés vedettes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-outline md:mt-4 md:max-w-xl md:text-[1.0625rem]">
              Un aperçu de biens d&apos;exception sélectionnés pour leur
              emplacement, leur cachet et la qualité du dossier. Mandats vérifiés
              par nos équipes.
            </p>
          </div>
          <Link
            href={ROUTES.aVendre}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border-2 border-primary bg-transparent px-6 py-3.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto md:py-3"
          >
            Voir tout le catalogue
            <span className="material-symbols-outlined text-lg" aria-hidden>
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">
          {LISTINGS.map(({ id, ...item }) => (
            <FeaturedPropertyCard key={id} listingId={id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
