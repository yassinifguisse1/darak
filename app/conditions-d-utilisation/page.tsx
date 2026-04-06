import type { Metadata } from "next";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";

export const metadata: Metadata = {
  title: "Conditions d'utilisation | Dar & Co",
  robots: { index: false, follow: true },
};

export default function ConditionsPage() {
  return (
    <MarketingPageLayout
      title="Conditions d'utilisation"
      description="Document juridique en cours de rédaction. Les présentes conditions encadreront l'utilisation du site et des services Dar & Co."
    >
      <p>
        Version définitive à publier avec votre conseil. Cette page est
        référencée depuis le pied de page pour une structure SEO cohérente.
      </p>
    </MarketingPageLayout>
  );
}
