import type { Listing, ListingsFilterInput } from "./types";

export function formatMad(amount: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function filterAndSortListings(all: Listing[], input: ListingsFilterInput) {
  const filtered = all
    .filter((l) => l.transaction === input.transaction)
    .filter((l) => (input.city ? l.city === input.city : true))
    .filter((l) => (input.type ? l.type === input.type : true))
    .filter((l) => (input.priceMin ? l.priceMad >= input.priceMin : true))
    .filter((l) => (input.priceMax ? l.priceMad <= input.priceMax : true))
    .filter((l) => (input.bedroomsMin ? l.bedrooms >= input.bedroomsMin : true))
    .filter((l) =>
      input.bathroomsMin ? l.bathrooms >= input.bathroomsMin : true,
    )
    .filter((l) =>
      input.surfaceMin ? (l.surfaceM2 ?? 0) >= input.surfaceMin : true,
    )
    .filter((l) =>
      input.amenities?.length
        ? input.amenities.every((a) => l.amenities.includes(a))
        : true,
    );

  const sorted = [...filtered];
  switch (input.sort) {
    case "prix-asc":
      sorted.sort((a, b) => a.priceMad - b.priceMad);
      break;
    case "prix-desc":
      sorted.sort((a, b) => b.priceMad - a.priceMad);
      break;
    case "surface-desc":
      sorted.sort((a, b) => (b.surfaceM2 ?? 0) - (a.surfaceM2 ?? 0));
      break;
    case "nouveautes":
    default:
      break;
  }

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / input.perPage));
  const page = Math.min(input.page, totalPages);
  const start = (page - 1) * input.perPage;
  const end = start + input.perPage;
  const pageItems = sorted.slice(start, end);

  return { total, totalPages, page, perPage: input.perPage, items: pageItems };
}

