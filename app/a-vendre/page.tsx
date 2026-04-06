import type { Metadata } from "next";
import { ListingsMarketplace } from "@/components/dar-co/listings/listings-marketplace";
import { hasIndexableFilters, type ListingsSearchParams } from "@/lib/listings/query";
import { ROUTES } from "@/lib/routes";

type Props = {
  searchParams: Promise<ListingsSearchParams>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = hasIndexableFilters(sp);

  const title = "Biens à vendre | Dar & Co";
  const description =
    "Découvrez villas, riads et propriétés de prestige à vendre au Maroc. Filtrez par ville, type, budget et commodités.";

  return {
    title,
    description,
    alternates: { canonical: ROUTES.aVendre },
    robots: filtered ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: "website",
      url: ROUTES.aVendre,
    },
  };
}

export default async function AVendrePage({ searchParams }: Props) {
  const sp = await searchParams;
  return (
    <ListingsMarketplace
      transaction="vente"
      searchParams={sp}
      heading="Découvrez l’Exception"
      subheading="Une collection exclusive de riads historiques, villas contemporaines et appartements de prestige à travers le Maroc."
    />
  );
}
