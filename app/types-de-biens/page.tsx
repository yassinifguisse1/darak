import type { Metadata } from "next";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";
import { ROUTES } from "@/lib/routes";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Types de biens | Dar & Co",
  description:
    "Villas, riads, appartements de prestige, terrains : explorez les typologies d'immobilier d'exception au Maroc avec Dar & Co.",
  openGraph: {
    title: "Types de biens | Dar & Co",
    description:
      "Villas, riads, appartements et terrains d'exception au Maroc.",
  },
};

export default function TypesDeBiensPage() {
  return (
    <MarketingPageLayout
      title="Types de biens"
      description="Chaque typologie correspond à des usages, des quartiers et des critères juridiques différents. Nous vous aidons à cibler le bon produit."
    >
      <ul className="list-inside list-disc space-y-2 marker:text-primary">
        <li>Villas et maisons de prestige</li>
        <li>Riads et patrimoine médina</li>
        <li>Appartements & penthouses</li>
        <li>Terrains et projets sur mesure</li>
      </ul>
      <p>
        Pour lancer une recherche concrète, consultez les{" "}
        <Link
          href={ROUTES.aVendre}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          biens à vendre
        </Link>{" "}
        ou{" "}
        <Link
          href={ROUTES.aLouer}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          à louer
        </Link>
        .
      </p>
    </MarketingPageLayout>
  );
}
