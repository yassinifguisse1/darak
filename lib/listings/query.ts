import type {
  ListingAmenity,
  ListingTransaction,
  ListingType,
  ListingsFilterInput,
  ListingsSort,
} from "./types";

const LISTING_TYPES: ListingType[] = ["Riad", "Villa", "Appartement", "Terrain"];
const AMENITIES: ListingAmenity[] = [
  "Piscine",
  "Jardin",
  "Spa",
  "Garage",
  "Terrasse",
  "Vue mer",
  "Sécurité",
];

function toStringValue(
  v: string | string[] | undefined,
): string | undefined {
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v[0];
  return undefined;
}

function toNumber(v: string | string[] | undefined): number | undefined {
  const raw = toStringValue(v);
  if (!raw) return undefined;
  const n = Number(raw.replaceAll(" ", "").replaceAll(".", "").replaceAll(",", "."));
  return Number.isFinite(n) ? n : undefined;
}

function clampInt(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Math.trunc(n)));
}

function parseAmenities(v: string | string[] | undefined): ListingAmenity[] {
  const raw = v ? (Array.isArray(v) ? v : [v]) : [];
  const dedup = new Set(
    raw
      .flatMap((s) => s.split(","))
      .map((s) => s.trim())
      .filter(Boolean),
  );
  return AMENITIES.filter((a) => dedup.has(a));
}

function parseType(v: string | string[] | undefined): ListingType | undefined {
  const t = toStringValue(v);
  if (!t) return undefined;
  return LISTING_TYPES.includes(t as ListingType) ? (t as ListingType) : undefined;
}

function parseSort(v: string | string[] | undefined): ListingsSort {
  const s = toStringValue(v);
  const allowed: ListingsSort[] = [
    "nouveautes",
    "prix-asc",
    "prix-desc",
    "surface-desc",
  ];
  return allowed.includes(s as ListingsSort) ? (s as ListingsSort) : "nouveautes";
}

export type ListingsSearchParams = Record<
  string,
  string | string[] | undefined
>;

export function parseListingsSearchParams(
  transaction: ListingTransaction,
  searchParams: ListingsSearchParams,
): ListingsFilterInput {
  const page = clampInt(Number(toStringValue(searchParams.page) ?? "1"), 1, 200);
  const perPage = clampInt(
    Number(toStringValue(searchParams.perPage) ?? "12"),
    6,
    48,
  );

  const bedroomsMin = toNumber(searchParams.bedroomsMin);
  const bathroomsMin = toNumber(searchParams.bathroomsMin);
  const surfaceMin = toNumber(searchParams.surfaceMin);

  return {
    transaction,
    city: toStringValue(searchParams.city)?.trim() || undefined,
    type: parseType(searchParams.type),
    priceMin: toNumber(searchParams.priceMin),
    priceMax: toNumber(searchParams.priceMax),
    bedroomsMin: bedroomsMin ? clampInt(bedroomsMin, 0, 50) : undefined,
    bathroomsMin: bathroomsMin ? clampInt(bathroomsMin, 0, 50) : undefined,
    surfaceMin: surfaceMin ? clampInt(surfaceMin, 0, 20000) : undefined,
    amenities: parseAmenities(searchParams.amenities),
    sort: parseSort(searchParams.sort),
    page,
    perPage,
  };
}

export function hasIndexableFilters(searchParams: ListingsSearchParams) {
  const keys = Object.keys(searchParams);
  const ignored = new Set(["page", "perPage", "sort"]);
  return keys.some((k) => !ignored.has(k));
}

