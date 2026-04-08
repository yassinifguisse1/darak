export type OwnerNavItem = {
  href: string;
  label: string;
  icon: string;
  badge?: string;
};

export const OWNER_NAV: OwnerNavItem[] = [
  { href: "/owner", label: "Vue d’ensemble", icon: "dashboard" },
  { href: "/owner/submit-property/basic-info", label: "Déposer un bien", icon: "add_home" },
  { href: "/owner/properties", label: "Mes biens", icon: "holiday_village", badge: "Bientôt" },
  { href: "/owner/leads", label: "Leads", icon: "support_agent", badge: "Bientôt" },
  { href: "/owner/settings", label: "Paramètres", icon: "settings", badge: "Bientôt" },
];


export function ownerNavIsActive(pathname: string, href: string) {
  if (href === "/owner") return pathname === "/owner";
  return pathname === href || pathname.startsWith(`${href}/`);
}

