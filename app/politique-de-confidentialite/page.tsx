import type { Metadata } from "next";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";

export const metadata: Metadata = {
  title: "Politique de confidentialité | Dar & Co",
  robots: { index: false, follow: true },
};

export default function ConfidentialitePage() {
  return (
    <MarketingPageLayout
      title="Politique de confidentialité"
      description="Traitement des données personnelles, cookies et droits des utilisateurs — texte à finaliser avec votre DPO ou avocat."
    >
      <p>
        Placeholder : liens vers les sous-traitants, durée de conservation et
        coordonnées du responsable du traitement seront ajoutés ici.
      </p>
    </MarketingPageLayout>
  );
}
