import type { Metadata } from "next";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";

export const metadata: Metadata = {
  title: "Politique cookies | Dar & Co",
  robots: { index: false, follow: true },
};

export default function CookiesPage() {
  return (
    <MarketingPageLayout
      title="Cookies"
      description="Liste des traceurs utilisés sur darandco.ma et finalités — à compléter selon votre stack analytics et consentement."
    >
      <p>
        Après mise en place d&apos;un bandeau de consentement, détaillez ici
        les cookies strictement nécessaires vs optionnels.
      </p>
    </MarketingPageLayout>
  );
}
