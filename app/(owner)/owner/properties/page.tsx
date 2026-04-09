import type { Metadata } from "next";
import { OwnerPropertiesClient } from "./owner-properties-client";

export const metadata: Metadata = {
  title: "Mes biens",
  description:
    "Liste et suivi de vos annonces Dar & Co : statut, performance et actions rapides.",
  robots: { index: false, follow: false },
};

export default function OwnerPropertiesPage() {
  return <OwnerPropertiesClient />;
}
