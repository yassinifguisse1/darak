import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { MOCK_LISTINGS } from "@/lib/listings/mock";
import { ROUTES } from "@/lib/routes";
import { AgadirSaleListings } from "./agadir-sale-listings";
import { formatMad } from "@/lib/listings/filter";

const HERO = {
  url: "/images/agadir-marina-morocco-hill-view.webp",
  alt: "Agadir Marina in Morocco with Hill View and Waterfront Buildings",
};

const INSIDE = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmpm3liCT9dwn733T3o8yaL_p6fl40P5QDOVf13hr9bZPiYppUcLXv4AgUoqWT1u9oTXts1h-53gwWpW5WJ4me0YNygPfj1i6djvNj-4DN5TNvP64O8CicRCzOuEQIV_w1oczFymC4B5pC9llBTECuNwiTpXSqQaeVhslw8fErsHW-7lROy9KkiLB_ug_atX8dCvt4ovIx7TUcAMkP3o-xT2UHdtxwy9p8GY9WgaQ7lsXRngQptWiLLvxb4SBZ_Z2Z5TGylA8TqzY",
  alt: "Intérieur minimaliste d'un riad moderne à Agadir avec bassin",
};

const COAST = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8hCDqMvcD6EyFO2xidh3X6H4u7fmftXqS6BbCVQjzHGYdQ1wbSM_gZ86gi2TIq-LG3xlD6Gw9eQ53CWy3PHxusdjViMp8jQTPsNPknIfeY87jR3Vn9_b9Yq7UoyOoQpMBdayx4FQzVnU1HDMlNoVW_g7tco1bKgQLEaLbVUHSq_U4NRBZS6FJ9-DEQZQMzUDM28C6Q5DKcOlJpzb0D2Jn-CFUiTpfBDW_y7Ao0rMC8TikvyMrD9Q8Rpp_TkTYXv-GvKHzhJE5vY4",
  alt: "Côte d'Agadir à l'heure dorée, plage et panorama",
};

const NEIGHBORHOODS = [
  {
    title: "La Marina",
    description:
      "Vie waterfront, gastronomie, boutiques — un accès direct à l’Atlantique.",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuALFWgsF3i3oDUvhOA1b9KmJTBrtQ1SGdMZXH0YwQerDgpLcTGo1sIG1uZJl74jgmCNAvQv5TgUlY-b5RUOhLKwxTnMGtODpfSCh8TNsqRadDzFoM8YUBXoCEaYBE0PJ94Qed2DGH_MN1iYeWgdHzIrJM5N-fhnRAK_Q7lt_9tjMtRSd3DQzAsh9FBsTX_XDf_aD1V58m0cA5i47xAnry7RYsgExModSk9yJjjgvxuIQ0yAow0oxKl-9Khqzam2tkzrejuYbyAfsuo",
    alt: "Yachts et front de mer à la Marina d'Agadir",
  },
  {
    title: "Agadir Oufella",
    description:
      "Patrimoine et panoramas : propriétés dominantes sur la baie, vues spectaculaires.",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNo6sg5prOUbBWflbY8UgHkRx9ynsvHxBOONQhhpoGh6E-F4CAKb7OQkedVKuVuNjYRLs72Cem993WGqpkQtMkXTARtsBP3qPDlrOlvRAfLb4ak28T0fmGel6MsTUXsgsxq9V0LgJfKnRMFwGqBTWal3Nfz1t6DQ4UWY2SW8HpN1vTuVCg1yAxyL_n7XcODI3DpM0iLGdoOSA-6681_VNz2x-XozHJeK1hDLpTX30G56BG-dq8MFLmKV7gy59_S0b79Ewq6Od604A",
    alt: "Forteresse d'Agadir Oufella illuminée",
  },
  {
    title: "Taghazout Bay",
    description:
      "Luxe boho : surf, resorts éco-premium et villas privées en surplomb de l’océan.",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGvy5vbb6HWF053Dj7csgYFtzuiUR4bpZtphnIhqlZKOMDLyhhDu0gWrFPdNaUV2njnjsuNLn9s4UJ9xKUNapDF2S4mo73fChlUUYDlwezPBg8In0ZsmBWkpzm7nccybn0u58PdLgrBe9shJnmUQQDLku_hby-waXmxHnMMPpg38S6IjgmPMO6-XeB8Pg4f-A59M5F8hnE9HI3usEIxYhEQDmXzQcUxi0ef9sTerPV3cpthO6IOYfTzr6gD6e60aYhuBQjgjn3Ewk",
    alt: "Taghazout, surf et village côtier",
  },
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
              <Image
                src={INSIDE.url}
                alt={INSIDE.alt}
                fill
                sizes="(min-width: 1024px) 720px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 z-0 aspect-square w-2/3 overflow-hidden rounded-2xl bg-primary-container opacity-95">
              <Image
                src={COAST.url}
                alt={COAST.alt}
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover opacity-85"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-18 md:py-24">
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

