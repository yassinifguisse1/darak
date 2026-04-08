import type { Metadata } from "next";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";
import { ROUTES } from "@/lib/routes";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Magazine & actualités | Dar & Co",
  description:
    "Conseils, tendances du marché et actualités de l'immobilier de prestige au Maroc. Dar & Co partage son expertise.",
  openGraph: {
    title: "Magazine | Dar & Co",
    description:
      "Actualités et guides immobilier luxe au Maroc — Dar & Co.",
  },
};

export default function BlogPage() {
  return (
    <MarketingPageLayout
      title="Magazine"
      description="Articles, guides du marché et coulisses de l’immobilier d’exception. La première publication arrive bientôt."
    >
      <p>
        Abonnez-vous à la newsletter ou{" "}
        <Link
          href={ROUTES.contact}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          contactez-nous
        </Link>{" "}
        pour être informé des prochains contenus.
      </p>
    </MarketingPageLayout>
  );
}
