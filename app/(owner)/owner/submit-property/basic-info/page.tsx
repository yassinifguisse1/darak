import type { Metadata } from "next";
import { OwnerSubmitPropertyBasicInfoClient } from "./basic-info-client";

export const metadata: Metadata = {
  title: "Déposer un bien — Basic Info",
  description:
    "Étape 1/5 : informations de base pour publier votre bien (titre, type, prix, localisation).",
  robots: { index: false, follow: false },
};

export default function OwnerSubmitPropertyBasicInfoPage() {
  return <OwnerSubmitPropertyBasicInfoClient />;
}
