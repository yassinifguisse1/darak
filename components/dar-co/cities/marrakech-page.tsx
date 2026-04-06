import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { MOCK_LISTINGS } from "@/lib/listings/mock";
import { formatMad } from "@/lib/listings/filter";
import { ROUTES } from "@/lib/routes";
import { ListingCard } from "@/components/dar-co/listings/listing-card";

const HERO = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkZaC1Hf3u9olnPt_ITfn9md-z4fjDQxnQG0V0ePi9foZ985V_0punU9B7YZXYCAYfS61fq2qZTBIweInHQ1oN4-WbET1CgUO92VrwGb0HtQGXfTcFTuY77yIhD-jIubf7CqbZzO87Dr3tN7-vvKi6nPTfFvXwg4QK_v7EzcTqqPvEQD-YQUME2e4vWODAbLlMk7OiXNEQKUfBgKRlM8hloRq93qNU3z_MAc2-cLJrLUEc2Ee1BDefzIQMJnOH3kr8G0mZ2xV92EU",
  alt: "Patio d’un riad de luxe à Marrakech, bassin émeraude et murs ocre",
};

const BROKER = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsDhmr0zMRhA6uVfNvAaRyO6WQ0ZvqUSAwp9OloKm3n4qp0Wr80ccKojhBLT8Zomz_c9JGcUICxC49ed88RYWa45iszXuGE9wgq1DdujgjQF_egHRCLdWMgRmuZSizJ2bHXzeyLsm2RXx4I444L3AZVulQyudE9xAq27rlh-ACA5o4AsDwNyBzsX3suPmGCMwtgulz5S8TJmgnfzHA1GGiwuCarVNcxmDrG5JcFgsRod-zmSMkk09UQ6D_FM3b0KDWzY3Klkm7y4o",
  alt: "Conseiller immobilier traversant une arche marocaine, lumière dorée",
};

const NEIGHBORHOODS = [
  {
    title: "Médina",
    description: "Le cœur historique : riads anciens, artisanat et adresses confidentielles.",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2Cb10JWR_EP_-VxUzAKn0SYajzELGxsdBVErdkgvgstko24jStoI6LlKNIaXI3ZNRZa-kQnr9qXfIFd5gFLuU333EYzXapmcNAnzRzHsBnpaKxXpME08a24EGmyp8p1D88dNlhBtWhCRjkYnAvKIsGq3sxt0q7q9f3Dzu_lEiL4NED3bK9PoCVh3_8v8w9QDCKCVkk-5CVoych865oE-9jjgDdectTMqd_sVKX7A5j-MLTwwfDTLjn_r1WFJjF1ZOlYAQdl1hkHU",
    alt: "Toits de la médina de Marrakech au crépuscule, Koutoubia au loin",
  },
  {
    title: "Gueliz",
    description: "Le pouls moderne : galeries, cafés, shopping haut de gamme et appartements signature.",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQYqbaEUGcrtAohpZi292W1BU59PHPc3TS4X6jDe5Sa2-F7E8G1rgiG74NqZlTCmovQptL0Z7OmQiR3bfvCsgad6WFx5ePEW5LnS-AJjZNTjEGtasB7dk2FnxFVUj7tYw37IrUfoCTHtfnn4QTJCEkg2ozyjvXpMx9FPNIr9kho2sZXi-SQwLJOk9ijc4DnM5UDeX13fykfNGk8nW3etuHxMwD3z-N0uh1q4rlyJIKK2H-GptjxbpIMkTd_-hCTM9aR-bfJxkjbrk",
    alt: "Jardin moderne à Gueliz, lignes épurées et bougainvilliers",
  },
  {
    title: "Hivernage",
    description: "Luxe discret : hôtels palace, résidences sereines et vie nocturne raffinée.",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAydNr64oLZJaKd5n0ABq6aJ9dCM6_96NLH3ieMIlauhlQUl2HL05ZEfw2SrvKBVlqWZN78X1l7TvOkzKGzzu-1SWO0tB9qBPRuHYN8PdMlql19lddQuPw_GhUZZptF15N-FTy1wSvTrCRDb6wBMjgoEQKrbKZGTcPVHCtsUXu0qCbkpJkHu4ZkwQnlYo2WjqTgJJNvoLh6Oui8G9Es_jjigQymtCcTVWW8m7ZqhVKe46nakmPZmijPazsne2UhzwRXbYRzKHOFNAM",
    alt: "Architecture de resort à Hivernage la nuit, piscine illuminée",
  },
  {
    title: "Palmeraie",
    description: "L’oasis : domaines privés, golf et villas d’exception au calme.",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDY_-_qyHTrNw15GHY6at0cPCbtaug3LHS24M2Wbrl7vj_78NoHYHqUeI2rQ_UlPhaJRUw8mE3M8PkLvLvVv_xCcAtWSxgfcItORKfuJW9jbF0ZvAATtQt_8qiy77c-ZPvdygmQVDBBhNWrtTS3pDmNW-9X72Rzc_tKcuoi1wBdyGU7ZzrfP-0aa3z7hS61PdAGU7vtXWjRwLV4eCSCkHuIIVhEoN6DMQPP4dOg3mQnES2Hv6L9Vw2-5XlV47VckyfjpwUBXe1l8nY",
    alt: "Palmeraie vue du ciel, oasis et montagnes de l’Atlas",
  },
] as const;

export function MarrakechPage() {
  const marrakechSale = MOCK_LISTINGS.filter(
    (l) => l.transaction === "vente" && l.city === "Marrakech",
  );
  const marrakechRent = MOCK_LISTINGS.filter(
    (l) => l.transaction === "location" && l.city === "Marrakech",
  );

  const minSale = marrakechSale.length
    ? formatMad(Math.min(...marrakechSale.map((l) => l.priceMad)))
    : "—";

  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "/" },
      { "@type": "ListItem", position: 2, name: "Villes", item: ROUTES.villes },
      { "@type": "ListItem", position: 3, name: "Marrakech", item: `${ROUTES.villes}/marrakech` },
    ],
  };

  const placeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: "Marrakech",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Marrakech",
      addressCountry: "MA",
    },
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: marrakechSale.length,
    itemListElement: marrakechSale.slice(0, 9).map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: l.title,
    })),
  };

  return (
    <main className="bg-background text-on-background">
      <header className="relative flex min-h-[82vh] items-center overflow-hidden px-5 pt-28 md:px-10 lg:px-12">
        <div className="absolute inset-0">
          <Image
            src={HERO.url}
            alt={HERO.alt}
            fill
            priority
            quality={92}
            sizes="(min-width: 1280px) 2400px, 100vw"
            className="object-cover object-[52%_55%]"
          />
          <div className="absolute inset-0 bg-linear-to-r from-primary/72 via-primary/38 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_18%_35%,rgba(0,51,49,0.55)_0%,rgba(0,51,49,0.15)_55%,rgba(0,51,49,0)_100%)]" />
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
              <li className="font-semibold text-white">Marrakech</li>
            </ol>
          </nav>

          <span className="inline-flex items-center rounded-full bg-secondary-container px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-on-secondary-container">
            Destination curated
          </span>

          <h1 className="mt-6 font-headline text-5xl font-extrabold leading-[0.98] tracking-tight text-white md:text-7xl">
            Marrakech <br />
            <span className="italic text-secondary-fixed">la ville rouge</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
            De la médina aux domaines de la Palmeraie, nous sélectionnons riads et
            villas d’exception — architecture, emplacement, potentiel.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            <Link
              href={`${ROUTES.aVendre}?city=Marrakech&type=Riad`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/18"
            >
              <MaterialIcon name="home_work" /> Riads
            </Link>
            <Link
              href={`${ROUTES.aVendre}?city=Marrakech&type=Villa`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/18"
            >
              <MaterialIcon name="villa" /> Villas
            </Link>
            <Link
              href={`${ROUTES.aVendre}?city=Marrakech`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/18"
            >
              <MaterialIcon name="sell" /> À vendre
            </Link>
            <Link
              href={`${ROUTES.aLouer}?city=Marrakech`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/18"
            >
              <MaterialIcon name="key" /> À louer
            </Link>
          </div>

          <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/8 p-4 text-white backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
                Sélection
              </p>
              <p className="mt-1 text-lg font-extrabold">{marrakechSale.length}</p>
              <p className="text-sm text-white/75">biens à vendre</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/8 p-4 text-white backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
                Budget
              </p>
              <p className="mt-1 text-lg font-extrabold">{minSale}</p>
              <p className="text-sm text-white/75">à partir de</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/8 p-4 text-white backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
                Expérience
              </p>
              <p className="mt-1 text-lg font-extrabold">Heritage</p>
              <p className="text-sm text-white/75">Médina · Palmeraie</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={`${ROUTES.aVendre}?city=Marrakech`}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 text-base font-bold text-on-secondary transition-opacity hover:opacity-95"
            >
              Explorer les biens <MaterialIcon name="arrow_forward" />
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

      <section className="bg-surface-container-low py-18 md:py-24">
        <div className="mx-auto max-w-screen-2xl px-5 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-6">
              <h2 className="font-headline text-3xl font-extrabold tracking-tight text-primary md:text-5xl">
                Nous vous guidons <br /> dans la ville rouge.
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-on-surface-variant">
                <p>
                  Marrakech se lit comme un palimpseste : héritage, modernité,
                  art de vivre. Notre approche boutique combine accès, intuition
                  locale et exigence architecturale.
                </p>
                <p>
                  De la rénovation patrimoniale aux villas contemporaines, nos
                  équipes sécurisent le parcours (visites, conformité, négociation).
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-8">
                <div className="border-l-2 border-secondary pl-6">
                  <div className="text-3xl font-extrabold text-primary">150+</div>
                  <div className="text-xs font-bold uppercase tracking-[0.22em] text-on-secondary-container">
                    Riads exclusifs
                  </div>
                </div>
                <div className="border-l-2 border-secondary pl-6">
                  <div className="text-3xl font-extrabold text-primary">€420M</div>
                  <div className="text-xs font-bold uppercase tracking-[0.22em] text-on-secondary-container">
                    Actifs accompagnés
                  </div>
                </div>
              </div>
            </div>
            <div className="relative md:col-span-6">
              <div className="relative aspect-4/5 overflow-hidden rounded-4xl shadow-[0_28px_90px_-60px_rgba(0,51,49,0.7)] md:rotate-1 md:hover:rotate-0 transition-transform duration-500">
                <Image
                  src={BROKER.url}
                  alt={BROKER.alt}
                  fill
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 hidden max-w-xs rounded-3xl bg-white p-7 shadow-xl lg:block">
                <span
                  className="material-symbols-outlined mb-4 text-secondary"
                  aria-hidden
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified_user
                </span>
                <p className="font-semibold italic leading-snug text-primary">
                  “Dar &amp; Co ne nous a pas seulement trouvé une maison — ils nous ont introduits à l’âme de Marrakech.”
                </p>
                <p className="mt-4 text-sm font-bold text-on-surface-variant">
                  — Client, Villa Owner
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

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
              <Image
                src={NEIGHBORHOODS[0].url}
                alt={NEIGHBORHOODS[0].alt}
                fill
                sizes="(min-width: 1024px) 1100px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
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

      <section className="bg-surface-container-low py-18 md:py-24">
        <div className="mx-auto max-w-screen-2xl px-5 md:px-10 lg:px-12">
          <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-headline text-3xl font-extrabold text-primary md:text-5xl">
                Collection Marrakech
              </h2>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                Biens haut de gamme sélectionnés
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`${ROUTES.aVendre}?city=Marrakech`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-[0_6px_20px_rgba(0,51,49,0.22)] transition-opacity hover:opacity-95"
              >
                Voir tout <MaterialIcon name="north_east" />
              </Link>
              {marrakechRent.length ? (
                <Link
                  href={`${ROUTES.aLouer}?city=Marrakech`}
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-black/5"
                >
                  Location <MaterialIcon name="arrow_forward" />
                </Link>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {marrakechSale.slice(0, 6).map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-22 text-center md:py-28">
        <div className="absolute inset-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP2vT7C7gI_5Dtx9GAvG6lOxIMIcKSBBwI1McljbkIHvZJ-QJ57a6koVg6owCR8irD6T0bhqesnCq6ovgUVTexr8VC0f9YouL-ST7G1Tn2KPkrpF0Pq30Dl6ktZWSxv9Hk9kPJrurpv6mVgye0T2nmuZGndRH9WZu4URUboOvbZImDSxhmt0xvo4OUiZWZmXakpOUJ_OPq6JPj_zKqRRHbGKOnUInKYz0SSxFRJrzQBebMYR72mvwDGGKqVaLEuosDiWN0dwOGLog"
            alt="Coucher de soleil sur Marrakech, tons ocre et atmosphère brumeuse"
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/0 via-background/70 to-background" />
        </div>
        <div className="relative mx-auto max-w-3xl px-5 md:px-10 lg:px-12">
          <h2 className="font-headline text-4xl font-extrabold text-primary md:text-6xl">
            Votre rêve de ville rouge commence ici.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-on-surface-variant">
            Dites-nous votre cahier des charges : nous activons nos mandats et
            opportunités off‑market, et gérons chaque étape jusqu’aux clés.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={ROUTES.contact}
              className="inline-flex items-center justify-center rounded-full bg-primary px-9 py-4 text-base font-bold text-white transition-opacity hover:opacity-95"
            >
              Planifier un échange
            </Link>
            <Link
              href={ROUTES.contact}
              className="inline-flex items-center justify-center rounded-full border border-primary/10 bg-white px-9 py-4 text-base font-bold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Demande confidentielle
            </Link>
          </div>
        </div>
      </section>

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

