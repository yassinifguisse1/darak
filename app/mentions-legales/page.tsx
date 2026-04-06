import type { Metadata } from "next";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";

export const metadata: Metadata = {
  title: "Mentions légales | Dar & Co",
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <MarketingPageLayout
      title="Mentions légales"
      description="Éditeur du site, hébergeur, directeur de publication — informations réglementaires à compléter."
    >
      <p>
        Renseignez ici la dénomination sociale, le siège, le RCS, le numéro
        TVA et l&apos;hébergeur conformément au droit marocain applicable.
      </p>
    </MarketingPageLayout>
  );
}
