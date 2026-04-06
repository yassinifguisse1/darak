export type ListingTransaction = "vente" | "location";

export type ListingType = "Riad" | "Villa" | "Appartement" | "Terrain";

export type ListingAmenity =
  | "Piscine"
  | "Jardin"
  | "Spa"
  | "Garage"
  | "Terrasse"
  | "Vue mer"
  | "Sécurité";

export type Listing = {
  id: string;
  transaction: ListingTransaction;
  title: string;
  city: string;
  areaLabel?: string;
  type: ListingType;
  priceMad: number;
  bedrooms: number;
  bathrooms: number;
  surfaceM2?: number;
  verified?: boolean;
  featuredLabel?: "Premium" | "Vedette";
  amenities: ListingAmenity[];
  image: {
    url: string;
    alt: string;
  };
};

export type ListingsSort =
  | "nouveautes"
  | "prix-asc"
  | "prix-desc"
  | "surface-desc";

export type ListingsFilterInput = {
  transaction: ListingTransaction;
  city?: string;
  type?: ListingType;
  priceMin?: number;
  priceMax?: number;
  bedroomsMin?: number;
  bathroomsMin?: number;
  surfaceMin?: number;
  amenities?: ListingAmenity[];
  sort: ListingsSort;
  page: number;
  perPage: number;
};

