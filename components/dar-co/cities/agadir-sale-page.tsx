import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { MOCK_LISTINGS } from "@/lib/listings/mock";
import { ROUTES } from "@/lib/routes";
import { AgadirSaleListings } from "./agadir-sale-listings";
import { formatMad } from "@/lib/listings/filter";

const HERO = {
  url: "/images/agadir-beach-morocco-hill-view.webp",
  alt: "Agadir Marina in Morocco with Hill View and Waterfront Buildings",
};

const INSIDE = {
  url: "/images/traditional-moroccan-blue-door-arched-facade.webp",
  title: "Traditional Moroccan Blue Door and Arched Facade",
  alt: "Traditional Moroccan building facade with a large blue arched door, beige walls and clear blue sky",
  caption: "Traditional Moroccan facade with a blue arched door and warm beige walls.",
  description:
    "This image shows a traditional Moroccan architectural facade with a large blue arched door, textured beige walls and decorative details under a bright blue sky. It is ideal for SEO content related to Moroccan architecture, traditional Moroccan doors, medina design, heritage buildings and cultural tourism in Morocco.",
} as const;

const COAST = {
  url: "/images/minimal-moroccan-architecture-curve-blue-sky.webp",
  title: "Minimal Moroccan Architecture Detail Against Blue Sky",
  alt: "Minimal Moroccan architectural detail with a curved beige wall against a clear blue sky",
  caption: "Minimal Moroccan architectural curve set against a clear blue sky.",
  description:
    "This image shows a minimal Moroccan architectural detail with a smooth beige curve and a clear blue sky background. It is ideal for SEO content related to Moroccan architecture, minimalist design, traditional wall forms, Moroccan aesthetics and clean visual branding inspired by Morocco.",
} as const;

const NEIGHBORHOODS = [
  {
    title: "Taghazout Bay",
    description:
      "Luxury boho: surf, eco-premium resorts and private villas overlooking the ocean.",
    url: "/images/taghazout-bay-beachfront-resort-sunset-morocco.webp",
    titleMeta: "Taghazout Bay Beachfront Resort at Sunset in Morocco",
    alt: "View of Taghazout Bay in Morocco with a modern beachfront resort, palm trees and ocean sunset",
    caption:
      "Taghazout Bay beachfront resort with ocean views, palm-lined terraces and sunset light.",
    descriptionMeta:
      "This image shows Taghazout Bay in Morocco with a modern beachfront resort, landscaped outdoor spaces, palm trees and sunset views over the Atlantic Ocean. It is ideal for SEO content related to Taghazout Bay, luxury resorts in Morocco, beachfront hotels, coastal tourism, holiday stays and oceanfront lifestyle destinations.",
  },
  {
    title: "Agadir bay",
    description:
      "Heritage and panoramic views: dominant properties on the bay, spectacular views.",
    url: "/images/agadir-bay-palm-promenade-modern-buildings.webp",
    alt: "Agadir Bay Promenade with Modern Buildings in Morocco",
    titleMeta: "Agadir Bay Promenade with Modern Buildings in Morocco",
    caption:
      "Agadir Bay promenade with palm trees, landscaped green space and modern architecture.",
    descriptionMeta:
      "This image shows the Agadir Bay area in Morocco with the Agadir Bay sign, palm-lined promenade, landscaped green lawn and modern buildings in the background. It is ideal for SEO content related to Agadir Bay, real estate in Agadir, modern developments in Morocco, coastal lifestyle, tourism and urban projects in Agadir.",
  },
  {
    title: "Marina",
    description:
      "Luxe marina : hôtels haut de gamme, villas privées et espaces de loisirs.",
    url: "/images/agadir-marina-morocco-hill-view.webp",
    alt: "Agadir Marina with Luxury Resort Buildings and Ocean Views in Morocco",
    titleMeta: "Agadir Marina Luxury Resort at Sunset in Morocco",
    caption:
      "Agadir marina luxury resort with ocean views, palm-lined terraces and sunset light.",
    descriptionMeta:
      "This image shows Agadir Marina in Morocco with a luxury resort, landscaped outdoor spaces, palm trees and sunset views over the Atlantic Ocean. It is ideal for SEO content related to Agadir Marina, luxury resorts in Morocco, beachfront hotels, coastal tourism, holiday stays and oceanfront lifestyle destinations.",
  },
  {
    title: "Imi Ouaddar",
    description:
      "Luxury beach resort : surf, eco-resorts and private villas overlooking the ocean.",
    url: "/images/imi-ouaddar-beachfront-resort-morocco.webp",
    alt: "View of Imi Ouaddar in Morocco with beachfront resort buildings, palm trees and people enjoying the water",
    titleMeta: "Imi Ouaddar Beachfront Resort at Sunset in Morocco",
    caption:
      "Imi Ouaddar beachfront scene with coastal resort buildings and seaside activity in Morocco.",
    descriptionMeta:
      "This image shows Imi Ouaddar in Morocco with beachfront resort-style buildings, palm trees, sandy shore and people enjoying the water along the coast. It is ideal for SEO content related to Imi Ouaddar, beach resorts in Morocco, coastal tourism, seaside stays, holiday destinations and oceanfront lifestyle.",
  }
  
] as const;

export function AgadirSalePage() {
  const agadirSale = MOCK_LISTINGS.filter(
    (l) => l.transaction === "vente" && l.city === "Agadir",
  );

  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: "/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Villes",
        item: ROUTES.villes,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Agadir",
        item: `${ROUTES.villes}/agadir`,
      },
    ],
  };

  const placeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: "Agadir",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Agadir",
      addressCountry: "MA",
    },
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: agadirSale.length,
    itemListElement: agadirSale.slice(0, 9).map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: l.title,
    })),
  };

  return (
    <main className="bg-background text-on-surface">
      <header className="relative flex min-h-[78vh] items-center overflow-hidden px-5 pt-28 md:px-10 lg:px-12">
        <div className="absolute inset-0">
          <Image
            src={HERO.url}
            alt={HERO.alt}
            fill
            priority
            quality={92}
            sizes="(min-width: 1280px) 2400px, 100vw"
            className="object-cover object-[55%_62%] sm:object-[55%_58%] md:object-[56%_52%] lg:object-[56%_48%]"
          />
          <div className="absolute inset-0 bg-linear-to-r from-primary/78 via-primary/42 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_22%_42%,rgba(0,51,49,0.55)_0%,rgba(0,51,49,0.15)_55%,rgba(0,51,49,0)_100%)]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-screen-2xl">
          <nav aria-label="Fil d’Ariane" className="mb-6">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white">
                  Accueil
                </Link>
              </li>
              <li className="text-white/55" aria-hidden>
                /
              </li>
              <li>
                <Link href={ROUTES.villes} className="hover:text-white">
                  Villes
                </Link>
              </li>
              <li className="text-white/55" aria-hidden>
                /
              </li>
              <li className="font-semibold text-white">Agadir</li>
            </ol>
          </nav>

          <span className="inline-flex items-center rounded-full bg-primary/35 px-4 py-1 text-xs font-bold uppercase tracking-[0.22em] text-secondary-fixed backdrop-blur-md">
            Destination Agadir
          </span>
          <h1 className="mt-6 font-headline text-5xl font-extrabold leading-[1.02] tracking-tight text-white md:text-7xl">
            Le sanctuaire <br />
            <span className="text-secondary-fixed">Atlantique</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
            Entre montagnes de l’Atlas et brise océanique, Agadir conjugue soleil
            toute l’année, architecture moderne et art de vivre côtier.
          </p>

          <div className="mt-9 flex flex-wrap gap-2">
            <Link
              href={`${ROUTES.aVendre}?city=Agadir&type=Villa`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/18"
            >
              <MaterialIcon name="villa" /> Villas
            </Link>
            <Link
              href={`${ROUTES.aVendre}?city=Agadir&type=Appartement`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/18"
            >
              <MaterialIcon name="apartment" /> Appartements
            </Link>
            <Link
              href={`${ROUTES.aVendre}?city=Agadir&type=Terrain`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/18"
            >
              <MaterialIcon name="landscape" /> Terrains
            </Link>
          </div>
          

          <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/8 p-4 text-white backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
                Sélection
              </p>
              <p className="mt-1 text-lg font-extrabold">{agadirSale.length}</p>
              <p className="text-sm text-white/75">biens premium</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/8 p-4 text-white backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
                Budget
              </p>
              <p className="mt-1 text-lg font-extrabold">
                {agadirSale[0] ? formatMad(Math.min(...agadirSale.map((l) => l.priceMad))) : "—"}
              </p>
              <p className="text-sm text-white/75">à partir de</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/8 p-4 text-white backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
                Style
              </p>
              <p className="mt-1 text-lg font-extrabold">Océan</p>
              <p className="text-sm text-white/75">Marina · Taghazout</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={`${ROUTES.aVendre}?city=Agadir`}
              className="inline-flex items-center justify-center rounded-full bg-secondary px-7 py-4 text-base font-bold text-on-secondary transition-opacity hover:opacity-95"
            >
              Explorer les biens à vendre
            </Link>
            <Link
              href={ROUTES.contact}
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Parler à un conseiller
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-screen-2xl px-5 py-18 md:px-10 md:py-24 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <h2 className="font-headline text-3xl font-extrabold leading-tight text-primary md:text-5xl">
              Le joyau <br /> du Souss‑Massa
            </h2>
            <div className="mt-6 h-1 w-24 rounded-full bg-secondary" />
            <p className="mt-7 text-lg leading-relaxed text-on-surface-variant">
              Agadir combine infrastructures modernes, attractivité touristique
              et quartiers premium. De la Marina à Taghazout, la région vit une
              renaissance architecturale portée par des projets haut de gamme.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <span className="block text-3xl font-black text-primary">
                  300+
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-outline">
                  Jours de soleil
                </span>
              </div>
              <div>
                <span className="block text-3xl font-black text-primary">
                  12%
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-outline">
                  Rendement cible
                </span>
              </div>
            </div>
          </div>

          <div className="relative md:col-span-7">
            <div className="relative z-10 aspect-4/5 overflow-hidden rounded-2xl bg-surface-container-low shadow-[0_22px_70px_-40px_rgba(0,51,49,0.6)] md:translate-x-4">
              <figure className="m-0">
                <Image
                  src={INSIDE.url}
                  alt={INSIDE.alt}
                  title={INSIDE.title}
                  fill
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="object-cover"
                />
                <figcaption className="sr-only">
                  {INSIDE.caption} {INSIDE.description}
                </figcaption>
              </figure>
            </div>
            <div className="absolute -bottom-10 -left-10 z-0 aspect-square w-2/3 overflow-hidden rounded-2xl bg-primary-container opacity-95">
              <figure className="m-0">
                <Image
                  src={COAST.url}
                  alt={COAST.alt}
                  title={COAST.title}
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover opacity-85"
                />
                <figcaption className="sr-only">
                  {COAST.caption} {COAST.description}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="bg-surface-container-low py-18 md:py-24">
        <div className="mx-auto max-w-screen-2xl px-5 md:px-10 lg:px-12">
          <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-headline text-3xl font-extrabold text-primary">
                Quartiers à découvrir
              </h2>
              <p className="mt-2 font-medium text-on-surface-variant">
                Des districts sélectionnés pour chaque style de vie.
              </p>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary"
            >
              Voir la carte
              <span className="inline-flex transition-transform hover:translate-x-1">
                <MaterialIcon name="arrow_forward" />
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEIGHBORHOODS.map((n) => (
              <div
                key={n.title}
                className="group overflow-hidden rounded-2xl bg-white p-2 shadow-[0_8px_30px_-20px_rgba(0,51,49,0.35)]"
              >
                <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                  <Image
                    src={n.url}
                    alt={n.alt}
                    fill
                    sizes="(min-width: 1024px) 420px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-headline text-xl font-bold text-primary">
                    {n.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {n.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
 <section className="py-18 md:py-24">
        <div className="mx-auto max-w-screen-2xl px-5 md:px-10 lg:px-12">
          <div className="mb-12">
            <h2 className="font-headline text-3xl font-extrabold text-primary md:text-5xl">
              Les quartiers
            </h2>
            <p className="mt-3 max-w-xl text-on-surface-variant">
              Des atmosphères distinctes, une seule ville. Trouvez le rythme qui
              correspond à votre style de vie.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8 md:h-[700px]">
            <div className="group relative overflow-hidden rounded-4xl md:col-span-8 md:row-span-1">
              <figure className="m-0">
                <Image
                  src={NEIGHBORHOODS[0].url}
                  alt={NEIGHBORHOODS[0].alt}
                  title={"titleMeta" in NEIGHBORHOODS[0] ? NEIGHBORHOODS[0].titleMeta : undefined}
                  fill
                  sizes="(min-width: 1024px) 1100px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {"caption" in NEIGHBORHOODS[0] && "descriptionMeta" in NEIGHBORHOODS[0] ? (
                  <figcaption className="sr-only">
                    {NEIGHBORHOODS[0].caption} {NEIGHBORHOODS[0].descriptionMeta}
                  </figcaption>
                ) : null}
              </figure>
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="font-headline text-3xl font-extrabold text-white md:text-4xl">
                  {NEIGHBORHOODS[0].title}
                </h3>
                <p className="mt-2 max-w-md text-white/80">
                  {NEIGHBORHOODS[0].description}
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-4xl md:col-span-4">
              <Image
                src={NEIGHBORHOODS[1].url}
                alt={NEIGHBORHOODS[1].alt}
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="font-headline text-2xl font-extrabold text-white md:text-3xl">
                  {NEIGHBORHOODS[1].title}
                </h3>
                <p className="mt-2 text-white/80">{NEIGHBORHOODS[1].description}</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-4xl md:col-span-4">
              <Image
                src={NEIGHBORHOODS[2].url}
                alt={NEIGHBORHOODS[2].alt}
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="font-headline text-2xl font-extrabold text-white md:text-3xl">
                  {NEIGHBORHOODS[2].title}
                </h3>
                <p className="mt-2 text-white/80">{NEIGHBORHOODS[2].description}</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-4xl md:col-span-8">
              <Image
                src={NEIGHBORHOODS[3].url}
                alt={NEIGHBORHOODS[3].alt}
                fill
                sizes="(min-width: 1024px) 1100px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="font-headline text-3xl font-extrabold text-white md:text-4xl">
                  {NEIGHBORHOODS[3].title}
                </h3>
                <p className="mt-2 max-w-md text-white/80">
                  {NEIGHBORHOODS[3].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-screen-2xl px-5 md:px-10 lg:px-12">
        <AgadirSaleListings listings={agadirSale} />
        <div className="pb-22 text-center">
          <Link
            href={`${ROUTES.aVendre}?city=Agadir`}
            className="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-5 font-bold text-on-primary shadow-[0_18px_55px_-35px_rgba(0,51,49,0.8)] transition-transform hover:-translate-y-0.5"
          >
            Voir tout le catalogue à Agadir
            <span className="inline-flex transition-transform group-hover:rotate-45">
              <MaterialIcon name="north_east" />
            </span>
          </Link>
        </div>
      </div>

      <section className="bg-primary py-18 md:py-22">
        <div className="mx-auto max-w-screen-2xl px-5 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="font-headline text-3xl font-extrabold text-white md:text-5xl">
                Vous ne trouvez pas le bien idéal ?
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-white/80">
                Nous activons notre réseau et nos mandats off‑market pour vous
                proposer une shortlist alignée sur votre cahier des charges.
              </p>
            </div>
            <div className="md:col-span-5 md:justify-self-end">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={ROUTES.contact}
                  className="inline-flex items-center justify-center rounded-full bg-secondary px-8 py-4 text-base font-bold text-on-secondary transition-opacity hover:opacity-95"
                >
                  Demander une shortlist
                </Link>
                <Link
                  href={`${ROUTES.aVendre}?city=Agadir`}
                  className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  Voir le catalogue
                </Link>
              </div>
              <p className="mt-3 text-sm text-white/70">
                Réponse généralement sous 24h ouvrées.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed bottom-6 right-6 z-60">
        <Link
          href={ROUTES.contact}
          className="group inline-flex items-center gap-3 rounded-full border border-primary-container bg-primary px-4 py-3 text-on-primary shadow-[0_22px_70px_-40px_rgba(0,51,49,0.9)] transition-transform hover:-translate-y-0.5"
          aria-label="Contacter un conseiller"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-white">
            <MaterialIcon name="support_agent" />
          </span>
          <span className="hidden pr-2 text-sm font-bold sm:inline">
            Contacter un agent
          </span>
        </Link>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
    </main>
  );
}

