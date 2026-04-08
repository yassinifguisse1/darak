import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { formatMad } from "@/lib/listings/filter";
import { getListingById, getSimilarListings } from "@/lib/listings/repo";
import { ROUTES, villePath } from "@/lib/routes";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const listing = getListingById(id);
  if (!listing) return { title: "Bien | Dar & Co" };

  const title = `${listing.title} | Dar & Co`;
  const description = `${listing.type} à ${listing.city}${
    listing.areaLabel ? `, ${listing.areaLabel}` : ""
  } — ${formatMad(listing.priceMad)}. Visites, négociation et accompagnement premium par Dar & Co.`;

  return {
    title,
    description,
    alternates: { canonical: `/biens/${listing.id}` },
    openGraph: {
      title,
      description,
      type: "article",
      images: [{ url: listing.image.url, alt: listing.image.alt }],
    },
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params;
  const listing = getListingById(id);
  if (!listing) notFound();

  const similar = getSimilarListings(listing, 3);

  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "/" },
      { "@type": "ListItem", position: 2, name: "Biens", item: ROUTES.aVendre },
      { "@type": "ListItem", position: 3, name: listing.title, item: `/biens/${listing.id}` },
    ],
  };

  const realEstateJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: listing.title,
    url: `/biens/${listing.id}`,
    image: [listing.image.url],
    address: {
      "@type": "PostalAddress",
      addressLocality: listing.city,
      addressCountry: "MA",
    },
    offers: {
      "@type": "Offer",
      price: listing.priceMad,
      priceCurrency: "MAD",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <main className="mx-auto max-w-screen-2xl bg-background text-on-background">
      <section className="px-5 pb-8 pt-28 md:px-10 lg:px-12">
        <div className="mx-auto max-w-screen-2xl">
          <nav aria-label="Fil d’Ariane" className="mb-6">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-outline">
              <li>
                <Link href="/" className="hover:text-primary">
                  Accueil
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={ROUTES.aVendre} className="hover:text-primary">
                  Biens
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="font-semibold text-primary">{listing.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-4">
            <div className="relative overflow-hidden rounded-2xl md:col-span-8">
              <div className="group relative h-[460px] md:h-[716px]">
                <Image
                  src={listing.image.url}
                  alt={listing.image.alt}
                  fill
                  priority
                  quality={92}
                  sizes="(min-width: 1024px) 1100px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary/35 to-transparent" />
                <div className="absolute bottom-6 left-6 flex gap-3">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-primary backdrop-blur"
                  >
                    <MaterialIcon name="grid_view" /> Voir les photos
                  </button>
                </div>
              </div>
            </div>

            <div className="hidden gap-4 md:col-span-4 md:grid md:grid-rows-2">
              <div className="relative overflow-hidden rounded-2xl bg-surface-container-low">
                <Image
                  src={listing.image.url}
                  alt={listing.image.alt}
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover opacity-95"
                />
              </div>
              <div className="relative overflow-hidden rounded-2xl bg-surface-container-low">
                <Image
                  src={listing.image.url}
                  alt={listing.image.alt}
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover opacity-90 grayscale"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-12 px-5 pb-24 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-8">
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h1 className="font-headline text-3xl font-extrabold tracking-tight text-primary md:text-5xl">
                    {listing.title}
                  </h1>
                  <p className="mt-2 flex items-center gap-2 text-lg text-secondary">
                    <MaterialIcon name="location_on" />
                    {listing.city}
                    {listing.areaLabel ? `, ${listing.areaLabel}` : ""}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    className="rounded-full bg-surface-container-high p-3 text-primary transition-colors hover:bg-primary hover:text-white"
                    aria-label="Partager"
                  >
                    <MaterialIcon name="share" />
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-surface-container-high p-3 text-primary transition-colors hover:bg-error hover:text-white"
                    aria-label="Favori"
                  >
                    <MaterialIcon name="favorite" />
                  </button>
                </div>
              </div>

              <div className="pt-2 font-headline text-3xl font-extrabold text-primary">
                {formatMad(listing.priceMad)}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              {listing.surfaceM2 ? (
                <div className="min-w-40 rounded-2xl bg-surface-container-low px-6 py-4">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                    Surface
                  </span>
                  <span className="mt-1 block text-lg font-bold text-primary">
                    {listing.surfaceM2} m²
                  </span>
                </div>
              ) : null}
              <div className="min-w-40 rounded-2xl bg-surface-container-low px-6 py-4">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                  Chambres
                </span>
                <span className="mt-1 block text-lg font-bold text-primary">
                  {listing.bedrooms}
                </span>
              </div>
              <div className="min-w-40 rounded-2xl bg-surface-container-low px-6 py-4">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                  Salles de bain
                </span>
                <span className="mt-1 block text-lg font-bold text-primary">
                  {listing.bathrooms}
                </span>
              </div>
              <div className="min-w-40 rounded-2xl bg-surface-container-low px-6 py-4">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                  Type
                </span>
                <span className="mt-1 block text-lg font-bold text-primary">
                  {listing.type}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-headline text-2xl font-bold text-primary">
                Description
              </h2>
              <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-on-surface-variant">
                <p>
                  Une adresse sélectionnée pour son architecture, sa lumière et
                  son emplacement. Dar &amp; Co accompagne votre projet de A à Z
                  : visites, négociation et sécurisation de la transaction.
                </p>
                <p>
                  Pour recevoir un dossier complet (plans, diagnostics, détails
                  du quartier), contactez notre équipe. L’emplacement précis est
                  communiqué lors de la prise de rendez‑vous.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-headline text-2xl font-bold text-primary">
                Équipements
              </h2>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {listing.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-3 text-on-surface">
                    <span className="text-secondary">
                      <MaterialIcon name="check_circle" />
                    </span>
                    <span className="font-medium">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-headline text-2xl font-bold text-primary">
                Localisation
              </h2>
              <div className="relative h-[360px] overflow-hidden rounded-3xl bg-surface-container-low shadow-[0_18px_60px_-40px_rgba(0,51,49,0.35)]">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDucxl8c0-akScTpLfIaIJxfQmbdHEN9lSysnUclVY4kjsj8Amy1S48lwgWhwxhcU6TYx5rGogO9_oKO3Midan9M8yOmlKInICCqjbeRLsDwtD-w4xmrmz_L59SQ3MGAnrRD8wyy6CgcC_kXU2y6siq166dIIxBgTcjRhMSlJ6sJEbU3TqZatln5BlKiyQRn39GtxuRhtfilsRL6JqR0qP6hagULPQfrSLsk2ADnhXokfbA7dR5YCE4PL2KZrxkeRdjvAFVrmxuB4c"
                  alt={`Carte stylisée — ${listing.city}`}
                  fill
                  sizes="(min-width: 1024px) 1100px, 100vw"
                  className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
              </div>
              <p className="text-sm italic text-on-surface-variant">
                L’emplacement précis est communiqué lors de la prise de rendez‑vous.
              </p>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-4xl border border-outline-variant/10 bg-surface-container-lowest p-8 shadow-[0_22px_70px_-40px_rgba(0,51,49,0.35)]">
              <h3 className="font-headline text-2xl font-extrabold text-primary">
                Contacter l’agence
              </h3>
              <p className="mt-3 rounded-2xl bg-surface-container-low p-4 text-sm text-on-surface-variant">
                Nous agissons comme intermédiaire entre acheteur et propriétaire.
                Nous organisons les visites et la négociation.
              </p>

              <div className="mt-6 space-y-4">
                <Link
                  href={ROUTES.contact}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 font-bold text-on-primary transition-opacity hover:opacity-95"
                >
                  <MaterialIcon name="call" /> Appeler
                </Link>
                <div className="grid grid-cols-2 gap-4">
                  <Link
                    href={ROUTES.contact}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-bold text-white"
                  >
                    <MaterialIcon name="chat" /> WhatsApp
                  </Link>
                  <Link
                    href={ROUTES.contact}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-high px-4 py-3 text-sm font-bold text-primary"
                  >
                    <MaterialIcon name="mail" /> Email
                  </Link>
                </div>
              </div>

              <div className="mt-8 border-t border-outline-variant/20 pt-8">
                <h4 className="font-headline font-bold text-primary">
                  Demander une visite
                </h4>
                <form className="mt-4 space-y-3">
                  <input
                    className="h-12 w-full rounded-2xl border border-black/10 bg-surface-container-highest px-4 text-sm font-medium outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                    placeholder="Nom complet"
                    autoComplete="name"
                  />
                  <input
                    className="h-12 w-full rounded-2xl border border-black/10 bg-surface-container-highest px-4 text-sm font-medium outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                    placeholder="Email"
                    type="email"
                    autoComplete="email"
                  />
                  <textarea
                    className="w-full rounded-2xl border border-black/10 bg-surface-container-highest px-4 py-3 text-sm font-medium outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                    placeholder="Message"
                    rows={3}
                  />
                  <button
                    type="button"
                    className="inline-flex w-full items-center justify-center rounded-full bg-secondary px-6 py-4 font-bold text-white transition-opacity hover:opacity-95"
                  >
                    Envoyer la demande
                  </button>
                </form>
              </div>
            </div>

            <div className="rounded-3xl border border-black/8 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                Navigation
              </p>
              <div className="mt-4 space-y-2">
                <Link
                  href={villePath(listing.city.toLowerCase())}
                  className="flex items-center justify-between rounded-2xl bg-surface-container-low px-4 py-3 font-semibold text-primary"
                >
                  Découvrir {listing.city}
                  <MaterialIcon name="arrow_forward" />
                </Link>
                <Link
                  href={`${ROUTES.aVendre}?city=${encodeURIComponent(listing.city)}`}
                  className="flex items-center justify-between rounded-2xl bg-surface-container-low px-4 py-3 font-semibold text-primary"
                >
                  Voir les biens à {listing.city}
                  <MaterialIcon name="north_east" />
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </section>

      {similar.length ? (
        <section className="bg-surface-container-low px-5 py-18 md:px-10 lg:px-12">
          <div className="mx-auto max-w-screen-2xl">
            <h2 className="font-headline text-3xl font-extrabold text-primary">
              Propriétés similaires
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {similar.map((s) => (
                <Link key={s.id} href={`/biens/${s.id}`} className="group">
                  <div className="relative mb-6 aspect-4/5 overflow-hidden rounded-3xl">
                    <Image
                      src={s.image.url}
                      alt={s.image.alt}
                      fill
                      sizes="(min-width: 1024px) 420px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-xl font-extrabold text-primary group-hover:text-secondary transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-on-surface-variant">
                    <MaterialIcon name="location_on" /> {s.areaLabel ?? s.city}
                  </p>
                  <p className="mt-4 text-lg font-extrabold text-primary">
                    {formatMad(s.priceMad)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateJsonLd) }}
      />
    </main>
  );
}

