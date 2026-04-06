/** Crawlable app paths — use for nav, footer, and internal links (SEO). */
export const ROUTES = {
  home: "/",
  aVendre: "/a-vendre",
  aLouer: "/a-louer",
  villes: "/villes",
  typesDeBiens: "/types-de-biens",
  aPropos: "/a-propos",
  pourquoiNousChoisir: "/pourquoi-nous-choisir",
  blog: "/blog",
  vendreVotreBien: "/vendre-votre-bien",
  contact: "/contact",
  conditionsUtilisation: "/conditions-d-utilisation",
  confidentialite: "/politique-de-confidentialite",
  mentionsLegales: "/mentions-legales",
  cookies: "/cookies",
} as const;

export const CITY_SLUGS = [
  "marrakech",
  "casablanca",
  "tanger",
  "agadir",
  "rabat",
] as const;

export type CitySlug = (typeof CITY_SLUGS)[number];

export function villePath(slug: string) {
  return `${ROUTES.villes}/${slug}`;
}

/** Match nav/footer destination labels to slugs */
export const CITY_LABELS: Record<CitySlug, string> = {
  marrakech: "Marrakech",
  casablanca: "Casablanca",
  tanger: "Tanger",
  agadir: "Agadir",
  rabat: "Rabat",
};

export function isNavActive(pathname: string, href: string) {
  if (href === ROUTES.home) return pathname === ROUTES.home;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Parent "Biens" nav: vente, location, typologies */
export function isBiensNavActive(pathname: string) {
  return (
    isNavActive(pathname, ROUTES.aVendre) ||
    isNavActive(pathname, ROUTES.aLouer) ||
    isNavActive(pathname, ROUTES.typesDeBiens)
  );
}
