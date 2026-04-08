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

  const title = "Locations de prestige | Dar & Co";
  const description =
    "Locations haut de gamme au Maroc : villas, riads et appartements d'exception. Filtrez par ville, budget et commodités.";

  return {
    title,
    description,
    alternates: { canonical: ROUTES.aLouer },
    robots: filtered ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: "website",
      url: ROUTES.aLouer,
    },
  };
}

export default async function ALouerPage({ searchParams }: Props) {
  const sp = await searchParams;
  return (
    <ListingsMarketplace
      transaction="location"
      searchParams={sp}
      heading="Locations de prestige"
      subheading="Des biens sélectionnés pour leur standing et leur emplacement. Affinez par ville, type, budget et commodités."
    />
  );
}
