import type { Metadata } from "next";
import { OwnerShell } from "@/components/dar-co/owner/owner-shell";

export const metadata: Metadata = {
  title: {
    default: "Espace Propriétaire | Dar & Co",
    template: "%s | Espace Propriétaire | Dar & Co",
  },
  description:
    "Tableau de bord propriétaire Dar & Co : suivi des biens, leads, visites et dépôt de nouvelles annonces.",
  robots: { index: false, follow: false },
};

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  return <OwnerShell>{children}</OwnerShell>;
}

