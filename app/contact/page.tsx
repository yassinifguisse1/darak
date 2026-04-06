import type { Metadata } from "next";
import { MarketingPageLayout } from "@/components/dar-co/marketing-page-layout";

export const metadata: Metadata = {
  title: "Contact | Dar & Co",
  description:
    "Contactez Dar & Co pour un projet d'achat, de vente ou de location d'exception au Maroc. Téléphone, e-mail et prise de rendez-vous.",
  openGraph: {
    title: "Contact | Dar & Co",
    description: "Écrivez ou appelez Dar & Co — immobilier de prestige au Maroc.",
  },
};

export default function ContactPage() {
  return (
    <MarketingPageLayout
      title="Contact"
      description="Notre équipe répond à vos demandes par téléphone, e-mail ou message. Indiquez votre ville d'intérêt et le type de bien recherché pour gagner du temps."
    >
      <div className="space-y-6 rounded-3xl border border-black/8 bg-white p-6 shadow-sm">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-outline">
            E-mail
          </p>
          <a
            href="mailto:contact@darandco.ma"
            className="mt-1 block text-lg font-semibold text-primary underline-offset-4 hover:underline"
          >
            contact@darandco.ma
          </a>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-outline">
            Téléphone
          </p>
          <a
            href="tel:+212500000000"
            className="mt-1 block text-lg font-semibold text-primary underline-offset-4 hover:underline"
          >
            +212 5XX XX XX XX
          </a>
        </div>
        <p className="text-sm text-outline">
          Formulaire en ligne à venir. En attendant, un e-mail avec votre nom
          et votre demande suffit pour être rappelé.
        </p>
      </div>
    </MarketingPageLayout>
  );
}
