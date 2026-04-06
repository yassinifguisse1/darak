import type { Listing } from "./types";
import { MOCK_LISTINGS } from "./mock";

export function getListingById(id: string): Listing | undefined {
  return MOCK_LISTINGS.find((l) => l.id === id);
}

export function getSimilarListings(listing: Listing, limit = 3): Listing[] {
  const sameCity = MOCK_LISTINGS.filter(
    (l) =>
      l.id !== listing.id &&
      l.transaction === listing.transaction &&
      l.city === listing.city,
  );
  if (sameCity.length >= limit) return sameCity.slice(0, limit);

  const sameType = MOCK_LISTINGS.filter(
    (l) =>
      l.id !== listing.id &&
      l.transaction === listing.transaction &&
      l.type === listing.type,
  );
  const merged = [...sameCity, ...sameType].filter(
    (v, i, a) => a.findIndex((x) => x.id === v.id) === i,
  );
  return merged.slice(0, limit);
}

