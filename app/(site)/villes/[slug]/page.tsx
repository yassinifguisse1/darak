import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";
import { AgadirSalePage } from "@/components/dar-co/cities/agadir-sale-page";
import { MarrakechPage } from "@/components/dar-co/cities/marrakech-page";
import {
  CITY_LABELS,
  CITY_SLUGS,
  ROUTES,
  type CitySlug,
} from "@/lib/routes";
import { hasIndexableFilters, type ListingsSearchParams } from "@/lib/listings/query";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<ListingsSearchParams>;
};

export function generateStaticParams() {
  return CITY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!CITY_SLUGS.includes(slug as CitySlug)) {
    return { title: "Ville | Dar & Co" };
  }
  const city = CITY_LABELS[slug as CitySlug];
  const sp = searchParams ? await searchParams : undefined;
  const filtered = sp ? hasIndexableFilters(sp) : false;

  const title =
    slug === "agadir"
      ? `Propriétés à vendre à ${city} | Dar & Co`
      : slug === "marrakech"
        ? `Riads & villas de luxe à ${city} | Dar & Co`
      : `Immobilier de prestige à ${city} | Dar & Co`;
  const description =
    slug === "agadir"
      ? `Découvrez nos propriétés de prestige à vendre à ${city} : villas, penthouses et biens rares. Conseil, visites et accompagnement sur mesure.`
      : slug === "marrakech"
        ? `Découvrez nos riads et villas de luxe à ${city} : médina, Palmeraie, Hivernage. Sélection premium, visites et accompagnement sur mesure.`
      : `Villas, riads et propriétés d'exception à ${city}. Dar & Co : sélection, visites et accompagnement sur mesure.`;

  return {
    title,
    description,
    alternates: { canonical: `${ROUTES.villes}/${slug}` },
    robots: filtered ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { title, description: `Biens d'exception à ${city} avec Dar & Co.` },
  };
}

export default async function VillePage({ params }: Props) {
  const { slug } = await params;
  if (!CITY_SLUGS.includes(slug as CitySlug)) {
    notFound();
  }
  const city = CITY_LABELS[slug as CitySlug];

  if (slug === "agadir") {
    return <AgadirSalePage />;
  }

  if (slug === "marrakech") {
    return <MarrakechPage />;
  }

  return (
    <MarketingPageLayout
      title={city}
      description={`Marché immobilier haut de gamme à ${city}. Nous centralisons mandats vérifiés, quartiers prisés et parcours d'achat ou de location sécurisés.`}
    >
      <p>
        Les annonces détaillées par ville seront publiées ici. En attendant,
        demandez une shortlist sur mesure via notre{" "}
        <Link
          href={ROUTES.contact}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          formulaire de contact
        </Link>{" "}
        ou parcourez tous les{" "}
        <Link
          href={ROUTES.aVendre}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          biens à vendre
        </Link>
        .
      </p>
      <p>
        <Link
          href={ROUTES.villes}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          ← Toutes les destinations
        </Link>
      </p>
    </MarketingPageLayout>
  );
}
