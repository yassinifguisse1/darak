import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { CITY_LABELS, CITY_SLUGS, ROUTES, villePath, type CitySlug } from "@/lib/routes";
import { CityQuickSearch } from "@/components/dar-co/cities/city-quick-search";

export const metadata: Metadata = {
  title: "Villes & destinations | Dar & Co",
  description:
    "Explorez l'immobilier de prestige par ville : Marrakech, Casablanca, Tanger, Agadir, Rabat. Dar & Co vous guide vers les quartiers et les biens les plus recherchés.",
  alternates: { canonical: ROUTES.villes },
  openGraph: {
    title: "Villes & destinations | Dar & Co",
    description:
      "Immobilier d'exception par ville au Maroc — Dar & Co.",
  },
};

type CityCard = {
  slug: CitySlug;
  tagline: string;
  image: { url: string; alt: string };
  status?: "active" | "coming-soon" | "expansion";
};

const HERO_IMAGE = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBK_-cfEpuV6SwGCdgDlIgHs4j3Ydjp1P-q6_AHTgqC7gogtTvDZfCNmHQizdKZ-IzIkf5LhyUV4MwA6or92e6yS6HajslYmF7PDNDSmnkxTh8BezfXkCDu3q_XcL1Sj6nIXaN7SkvZaHJNd4Jbdok7i7YqPNQzdJ8k4_AyDrRUTFONC1j-q82WI56F7vtfQ7qsP7THmEpFtR9a2YRInV3oOt14HvJFZ4UoejDUsshn3w44Wbw2eB0AjEbRJbIbvsCZBR8QuREvWWA",
  alt: "Patio d'un riad de luxe au Maroc avec bassin et zelliges",
};

const CITY_CARDS: Record<CitySlug, CityCard> = {
  marrakech: {
    slug: "marrakech",
    status: "active",
    tagline:
      "Le cœur battant du royaume : riads historiques, villas de la Palmeraie et adresses ultra-prisées.",
    image: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOmoX8--TU4gFGB4Nby5A3Eq8MU9GDkZHGrtaj92bwnZg5Y9CBvVfgOo1U5IB4Q1UaUH_XJPkrEvKwvascqv4J-yEl84sLDO7RDGWYRLDx0jWR44JagowZGWtHiG4ANR6JP6h4i-a1XBUr6uyIa8dkgEV-ywgFwSrWGH3S_X_c51RHQX9hNykMSKJt2-V_sqoG6iaq5Tu4rdM-xhBi0sQRCKhSkVqaqFvvKYzT0R_zDUvKDlf8Ph0lbVEqCjvC0GK2rLNp26gMx3w",
      alt: "Vue panoramique de Marrakech au coucher du soleil",
    },
  },
  agadir: {
    slug: "agadir",
    status: "active",
    tagline:
      "La douceur Atlantique : villas contemporaines, vues mer et art de vivre au soleil.",
    image: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVemcM1RMNKdnFzDkbnKjrhFuHZDJ2Q1-Md-uvvIfvnd8p03HTSwMnenYU9ad61VuqcicG4cLuzj8nZHNSGN_-mfIG6bhmhiksCCrUUbBtStkvHLT-mfPYEc_4t1gIv4AvZMdZANI6nPOgMnjjor1RTZeTFR-ARLA_VMQyHJ6a1C1uy1sOFH33DUKDeaUNtZs3KC0PIQyKGtiadvMtnxE0zG2IY6UC6VCyL_Lb3o9N4JyOl22b3a3f6Yow7Zc7XhK4NnXxVZc_9G0",
      alt: "Côte d'Agadir, plage et océan Atlantique",
    },
  },
  casablanca: {
    slug: "casablanca",
    status: "coming-soon",
    tagline: "L’énergie cosmopolite : appartements signature et adresses iconiques.",
    image: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlNCz5qPakrR3YC_Qb394rsIov-xoT6u4tLKVOkDopR165L8PWyVC-o4oygr4yPMwXa9rpO9WJlCE-v5edCQy4ERl2ik0V86S1aG_aSHxB7PVeO5qfpAp87vH8Epk1PFDlAymYeC9vj5JtNU711jUI18YJLTNKlEXJn0sgtD2aRH6htfI282-f945CE4NGe_7qRsRs3OeuOtOWSU37jdt7xQB4gejehzThi3tiGXucwAH8OoTQWW-jmsIehFhi1MzLYKslee-4-5I",
      alt: "Architecture art déco à Casablanca",
    },
  },
  tanger: {
    slug: "tanger",
    status: "expansion",
    tagline: "La porte de l’Europe : panoramas Méditerranée et résidences rares.",
    image: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOBxSibhIB5Ir7_50gPhnKn50mObkgEpY13GPJTsDZFvSwsWvDpwsR3Gl6b-ghc4WDi4AX0_9OBmew4ImabJzZW83voolI-FR0Ob8Td616ofrwD_jr0Y1Xi6jf2CYMwqF0VjwnxDjHAt3aL9u1n-Lo-y8uLv3AsgG_uBeQE19MLFhH7byywYVyqF2r6p68mDNrSSXjAIRQcqBzZoboxfzAvH77RjfBp_rIrPywAbGRw09M8TK5FzVwYoIfDGUlblvKvwLcv4HCnlk",
      alt: "Médina de Tanger surplombant le détroit",
    },
  },
  rabat: {
    slug: "rabat",
    status: "coming-soon",
    tagline: "Majesté impériale : quartiers résidentiels, jardins et élégance discrète.",
    image: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_z188MFckZeDdHpL8BVJy7DxBNRBKbticKdbsrJiEssJtmO312d4lNa0WWckj4i7uGEPcuqgAk-Vf548mk9dCqrsC-KdaFrKrOLRXPbuJOU--udKpxuS7evYWw6H42Hr9Y2NDYy-PVuq13Oivq9L_is76p0SlAV_J76XPoya9unAh2_J3KxipzkYBCPRfhfUXgTr77dIgovDCkCpQQI6TPqn5wXiUmEqmDX-bq6F4-yPCOjcsR2O18CAY8RnBcG1vSv01Z3LCxHQ",
      alt: "Remparts et monuments de Rabat au crépuscule",
    },
  },
};

export default function VillesPage() {
  const activeCities = (["marrakech", "agadir"] as CitySlug[]).filter((s) =>
    CITY_SLUGS.includes(s),
  );
  const upcoming = CITY_SLUGS.filter((s) => !activeCities.includes(s));
  const allCities = CITY_SLUGS;

  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "/" },
      { "@type": "ListItem", position: 2, name: "Villes", item: ROUTES.villes },
    ],
  };

  const citiesItemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: allCities.length,
    itemListElement: allCities.map((slug, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: CITY_LABELS[slug],
      item: villePath(slug),
    })),
  };

  return (
    <main className="bg-surface px-5 pb-24 pt-28 md:px-10 lg:px-12">
      <div className="mx-auto max-w-screen-2xl">
        <section className="flex flex-col gap-10 pb-14 md:flex-row md:items-end md:gap-12 md:pb-16">
          <div className="w-full md:w-1/2">
            <nav aria-label="Fil d’Ariane" className="mb-6">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-outline">
                <li>
                  <Link href="/" className="hover:text-primary">
                    Accueil
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="font-semibold text-primary">Villes</li>
              </ol>
            </nav>
            <h1 className="font-headline text-5xl font-extrabold tracking-tight text-primary md:text-7xl">
              Destinations <br />
              d’exception.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-on-surface-variant">
              Un parcours à travers les villes les plus prisées du Maroc — des
              riads de la médina de Marrakech à la tranquillité côtière d’Agadir.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ROUTES.aVendre}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-[0_6px_20px_rgba(0,51,49,0.22)] transition-opacity hover:opacity-95"
              >
                <MaterialIcon name="sell" /> Biens à vendre
              </Link>
              <Link
                href={ROUTES.aLouer}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-black/5"
              >
                <MaterialIcon name="key" /> Biens à louer
              </Link>
              <Link
                href={ROUTES.typesDeBiens}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-black/5"
              >
                <MaterialIcon name="category" /> Types de biens
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 md:pl-6">
            <div className="group relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-surface-container-high shadow-[0_18px_60px_-30px_rgba(0,51,49,0.55)]">
              <Image
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                fill
                sizes="(min-width: 1024px) 700px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-r from-primary/18 via-transparent to-transparent" />
            </div>
          </div>
        </section>

        {/* <section className="pb-12 md:pb-16">
          <CityQuickSearch />
        </section> */}

        <section className="rounded-3xl bg-surface-container-low px-6 py-14 md:px-10 md:py-18">
          <div className="flex flex-col gap-14">
            {activeCities.map((slug, idx) => {
              const card = CITY_CARDS[slug];
              const reverse = idx % 2 === 1;
              return (
                <div
                  key={slug}
                  className={`relative flex flex-col items-center gap-10 md:gap-0 ${
                    reverse ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  <Link
                    href={villePath(slug)}
                    className="group relative z-10 block w-full overflow-hidden rounded-2xl shadow-lg md:w-2/3"
                  >
                    <div className="relative aspect-video w-full">
                      <Image
                        src={card.image.url}
                        alt={card.image.alt}
                        fill
                        sizes="(min-width: 1024px) 900px, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  <div
                    className={`z-20 w-full max-w-xl rounded-2xl bg-surface-container-lowest p-8 shadow-xl md:p-12 ${
                      reverse ? "md:-mr-20" : "md:-ml-20"
                    }`}
                  >
                    <span className="mb-4 block text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                      Destination active
                    </span>
                    <h2 className="font-headline text-4xl font-extrabold text-primary md:text-5xl">
                      {CITY_LABELS[slug]}
                    </h2>
                    <p className="mt-5 leading-relaxed text-on-surface-variant">
                      {card.tagline}
                    </p>
                    <Link
                      href={villePath(slug)}
                      className="group mt-8 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-secondary"
                    >
                      Explorer la destination
                      <span className="inline-flex transition-transform group-hover:translate-x-1">
                        <MaterialIcon name="arrow_forward" />
                      </span>
                    </Link>

                    {slug === "agadir" ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Link
                          href={`${ROUTES.aVendre}?city=Agadir`}
                          className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/12"
                        >
                          <MaterialIcon name="sell" /> Voir les biens
                        </Link>
                        <Link
                          href={villePath("agadir")}
                          className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/12"
                        >
                          <MaterialIcon name="stars" /> Page premium Agadir
                        </Link>
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mb-10 md:mb-14">
            <h3 className="font-headline text-3xl font-extrabold text-primary md:text-4xl">
              Prochaines villes
            </h3>
            <p className="mt-3 text-lg text-on-surface-variant">
              Expansion en cours — nous sélectionnons les plus beaux biens dans
              les capitales montantes du Royaume.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {upcoming.map((slug) => {
              const card = CITY_CARDS[slug];
              const statusLabel =
                card.status === "expansion"
                  ? "Expansion"
                  : "Bientôt disponible";
              return (
                <div key={slug} className="group">
                  <div className="relative mb-6 aspect-3/4 overflow-hidden rounded-2xl bg-surface-container-high">
                    <div className="absolute inset-0 z-10 bg-primary/35 transition-colors duration-700 group-hover:bg-transparent" />
                    <div className="absolute left-6 top-6 z-20 rounded-full border border-white/20 bg-white/20 px-4 py-1 backdrop-blur-md">
                      <span className="text-[11px] font-bold tracking-[0.2em] text-white uppercase">
                        {statusLabel}
                      </span>
                    </div>
                    <Image
                      src={card.image.url}
                      alt={card.image.alt}
                      fill
                      sizes="(min-width: 1024px) 420px, 100vw"
                      className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                    />
                  </div>
                  <h4 className="font-headline text-2xl font-extrabold text-primary">
                    {CITY_LABELS[slug]}
                  </h4>
                  <p className="mt-2 text-on-surface-variant">{card.tagline}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl border border-black/10 bg-white p-6 md:p-8">
            <p className="text-sm font-semibold text-primary">
              Vous cherchez une ville non listée ?
            </p>
            <p className="mt-1 text-outline">
              Dites-nous votre destination et votre cahier des charges : nous
              revenons vers vous avec une shortlist et des opportunités off-market.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ROUTES.contact}
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-[0_6px_20px_rgba(0,51,49,0.22)] transition-opacity hover:opacity-95"
              >
                Contacter Dar &amp; Co
              </Link>
              <Link
                href={ROUTES.aVendre}
                className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-black/5"
              >
                Voir les biens à vendre
              </Link>
            </div>
          </div>
        </section>
{/* 
        <section className="pb-10">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 md:p-10">
            <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                  Toutes les destinations
                </p>
                <h3 className="mt-2 font-headline text-3xl font-extrabold text-primary md:text-4xl">
                  Explorez par ville
                </h3>
                <p className="mt-3 text-on-surface-variant">
                  Des pages par destination — conçues pour guider votre projet (achat,
                  location, investissement) et centraliser nos sélections premium.
                </p>
              </div>
              <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:max-w-xl">
                {allCities.map((slug) => (
                  <Link
                    key={slug}
                    href={villePath(slug)}
                    className="flex items-center justify-between rounded-2xl border border-black/8 bg-white px-4 py-4 font-semibold text-primary transition-colors hover:border-primary/25 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    {CITY_LABELS[slug]}
                    <span className="text-outline" aria-hidden>
                      <MaterialIcon name="arrow_forward" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section> */}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(citiesItemListJsonLd) }}
      />
    </main>
  );
}
