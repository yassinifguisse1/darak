import type { ListingTransaction } from "@/lib/listings/types";
import { MOCK_LISTINGS } from "@/lib/listings/mock";
import {
  hasIndexableFilters,
  parseListingsSearchParams,
  type ListingsSearchParams,
} from "@/lib/listings/query";
import { filterAndSortListings } from "@/lib/listings/filter";
import { ListingsFilters } from "./listings-filters";
import { ListingsSort } from "./listings-sort";
import { ListingCard } from "./listing-card";
import { ListingsPagination } from "./listings-pagination";

function uniqSorted(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b, "fr"));
}

export function ListingsMarketplace({
  transaction,
  searchParams,
  heading,
  subheading,
}: {
  transaction: ListingTransaction;
  searchParams: ListingsSearchParams;
  heading: string;
  subheading: string;
}) {
  const input = parseListingsSearchParams(transaction, searchParams);
  const result = filterAndSortListings(MOCK_LISTINGS, input);

  const allCities = uniqSorted(MOCK_LISTINGS.map((l) => l.city));
  const indexableFilters = hasIndexableFilters(searchParams);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: result.total,
    itemListElement: result.items.map((l, i) => ({
      "@type": "ListItem",
      position: (result.page - 1) * result.perPage + i + 1,
      name: l.title,
    })),
  };

  return (
    <main className="bg-surface px-5 pb-20 pt-28 md:px-10 lg:px-12">
      <div className="mx-auto max-w-screen-2xl">
        <header className="mb-12">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight text-primary md:text-6xl">
            {heading}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-on-surface-variant">
            {subheading}
          </p>
          {indexableFilters ? (
            <p className="mt-3 text-sm text-outline">
              Astuce: utilisez les filtres pour affiner, puis partagez l’URL.
            </p>
          ) : null}
        </header>

        <div className="flex flex-col gap-12 lg:flex-row">
          <ListingsFilters transaction={transaction} cities={allCities} />

          <section className="flex-1">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <p className="font-medium text-on-surface-variant">
                Affichage de{" "}
                <span className="font-bold text-primary">{result.total}</span>{" "}
                {result.total > 1 ? "propriétés" : "propriété"} trouvée
                {result.total > 1 ? "s" : ""}
              </p>
              <ListingsSort />
            </div>

            {result.items.length ? (
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                {result.items.map((l) => (
                  <ListingCard key={l.id} listing={l} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-black/10 bg-white p-10 text-on-surface">
                <p className="font-headline text-2xl font-bold text-primary">
                  Aucun résultat
                </p>
                <p className="mt-2 text-outline">
                  Essayez d’élargir vos critères (ville, budget, commodités…).
                </p>
              </div>
            )}

            {result.totalPages > 1 ? (
              <ListingsPagination page={result.page} totalPages={result.totalPages} />
            ) : null}
          </section>
        </div>
      </div>

      <script
        type="application/ld+json"
        // Next streams Server Components; injecting JSON-LD as raw text avoids escaping issues.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
    </main>
  );
}

