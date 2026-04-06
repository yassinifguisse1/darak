import type { Metadata } from "next";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";
import { ROUTES } from "@/lib/routes";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Vendre votre bien d'exception | Dar & Co",
  description:
    "Confiez la vente de votre villa, riad ou propriété de prestige à Dar & Co. Estimation, diffusion qualifiée et accompagnement jusqu'à l'acte.",
  openGraph: {
    title: "Vendre votre bien | Dar & Co",
    description:
      "Mandat sur mesure pour vendre votre propriété d'exception au Maroc.",
  },
};

export default function VendreVotreBienPage() {
  return (
    <MarketingPageLayout
      title="Vendre votre bien"
      description="Propriétaires : nous valorisons votre actif auprès d'un réseau d'acheteurs qualifiés, en France, au Maroc et à l'international."
    >
      <p>
        Décrivez-nous votre bien (localisation, surface, standing) : nous
        revenons vers vous pour une analyse de marché et une proposition de
        mandat adaptée.
      </p>
      <p>
        <Link
          href={ROUTES.contact}
          className="inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-on-primary transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Prendre contact
        </Link>
      </p>
    </MarketingPageLayout>
  );
}
