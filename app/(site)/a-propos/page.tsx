import type { Metadata } from "next";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";
import { ROUTES } from "@/lib/routes";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos | Dar & Co",
  description:
    "Dar & Co : courtage immobilier de prestige au Maroc. Transparence, expertise locale et accompagnement international pour votre projet d'achat ou de vente.",
  openGraph: {
    title: "À propos | Dar & Co",
    description:
      "L'expertise locale au service de l'excellence — Dar & Co, Maroc.",
  },
};

export default function AProposPage() {
  return (
    <MarketingPageLayout
      title="À propos"
      description="Dar & Co rassemble une équipe dédiée au marché haut de gamme marocain : sélection des mandats, discrétion, et pilotage des étapes jusqu'à la signature."
    >
      <p>
        Nous privilégions la clarté des dossiers, la qualité du réseau et un
        interlocuteur unique pour chaque client — acheteur, vendeur ou
        investisseur.
      </p>
      <p>
        Une question sur votre projet ?{" "}
        <Link
          href={ROUTES.contact}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Contactez-nous
        </Link>
        .
      </p>
    </MarketingPageLayout>
  );
}
