import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { StitchContactForms } from "@/components/dar-co/contact/stitch-contact-forms";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contactez Nos Experts | Dar & Co",
  description:
    "Contactez Dar & Co pour un projet d'achat ou de vente d'exception au Maroc. Demandes traitées directement par nos experts, confidentialité garantie.",
  alternates: { canonical: ROUTES.contact },
  openGraph: {
    title: "Contactez Nos Experts | Dar & Co",
    description:
      "Écrivez à Dar & Co — immobilier de prestige au Maroc. Conseil, confidentialité, et sélection premium.",
  },
};

const HERO_IMAGE = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbyyG5iGReFkxp4fDklPMGY77mX28LOGvdaS7m_3X-ZbEaJ_b_tYwna06ncnoMCD0KpbzSonD5PKZGCDNjU-lPKAQ3H8YdBJ3Y8KpHEGCQW3KplSGe6QSg-_S-1A_-xObwAQbDW_ZWlrMsXlh8FLWe_yNFqdfttANr23nQ3PUsNobLd1y_LjNdzYbQxuD_Dgtw24S4CrU7YdXXPF5yb0zGv42vRWSqIyiCL9suxL_CAJsl1ehs-7yNzzTKBMbOQr0JN6jyTxqXnBQ",
  alt: "Intérieur d’un riad marocain de luxe, zelliges émeraude et lumière douce.",
};

const MAP_IMAGE = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzcNOFJvuPILQGe6lftWvLZFm58QYY_xXJzTsso9bxFHRk0WBrTNbVPzvZdUoctj0ebJusfZRjbBD83vBV9s19dZ9QHBurt_7DSFj-ZnNtKJhR7YSBnTEKpciNeWkS9CLdfDMeccxnqJteOi7HpCg7MMYX89zLhHvrYKMJkL-hsLrFtstuT0_dogoTfEFLi5Gr2hma6wte0XsZeRnwVs_9uJuVXkIugu2lyo4ns7k8yvoK9fyL2556JZOQ6eesa_l1C0bwkf0Donw",
  alt: "Carte stylisée du Maroc avec repères Marrakech et Agadir.",
};

export default function ContactPage() {
  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: ROUTES.home },
      { "@type": "ListItem", position: 2, name: "Contact", item: ROUTES.contact },
    ],
  };

  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contactez Nos Experts | Dar & Co",
    url: ROUTES.contact,
  };

  return (
    <main className="bg-background pb-0 pt-32 text-on-background">
      <section className="mx-auto mb-24 flex max-w-screen-2xl flex-col items-end gap-12 px-5 md:flex-row md:px-10 lg:px-12">
        <div className="w-full md:w-2/3">
          <nav aria-label="Fil d’Ariane" className="mb-6">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-outline">
              <li>
                <Link href={ROUTES.home} className="hover:text-primary">
                  Accueil
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="font-semibold text-primary">Contact</li>
            </ol>
          </nav>

          <span className="mb-4 block text-sm font-bold tracking-[0.22em] text-secondary uppercase">
            Conciergerie Immobilière
          </span>
          <h1 className="font-headline text-5xl font-extrabold tracking-tight text-primary leading-[0.92] md:text-7xl">
            Contactez Nos Experts
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-on-surface-variant">
            Dar &amp; Co agit en tant que courtier exclusif pour l&apos;ensemble de
            notre catalogue. Nous assurons une transaction sereine, confidentielle
            et sans intermédiaire direct.
          </p>
        </div>

        <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-surface-container-high shadow-[0_24px_48px_-12px_rgba(0,51,49,0.08)] md:w-1/3">
          <Image
            src={HERO_IMAGE.url}
            alt={HERO_IMAGE.alt}
            fill
            sizes="(min-width: 1024px) 420px, 100vw"
            className="object-cover"
            priority
          />
        </div>
      </section>

      <section className="bg-surface-container-low py-24">
        <div className="mx-auto max-w-screen-2xl px-5 md:px-10 lg:px-12">
          <StitchContactForms />
          <div className="mt-12 text-center">
            <p className="text-sm font-semibold text-secondary italic">
              &quot;Toutes les demandes sont traitées directement par notre équipe
              d&apos;experts. Aucun contact direct entre acheteur et propriétaire.&quot;
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 max-w-4xl px-5 md:px-10 lg:px-12">
        <div className="flex flex-col items-center gap-12 rounded-3xl bg-primary-container p-10 shadow-[0_24px_48px_-12px_rgba(0,51,49,0.08)] md:flex-row md:p-12">
          <div className="w-full flex-1 space-y-6">
            <h2 className="font-headline text-3xl font-bold text-on-primary-container">
              Ligne Directe
            </h2>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <span className="mb-1 block text-xs font-bold tracking-[0.22em] text-on-primary-container/60 uppercase">
                  Bureau Marrakech
                </span>
                <a
                  className="font-headline text-xl font-semibold text-on-primary-container transition-colors hover:text-white"
                  href="tel:+212524000000"
                >
                  +212 524 00 00 00
                </a>
              </div>
              <div>
                <span className="mb-1 block text-xs font-bold tracking-[0.22em] text-on-primary-container/60 uppercase">
                  Bureau Agadir
                </span>
                <a
                  className="font-headline text-xl font-semibold text-on-primary-container transition-colors hover:text-white"
                  href="tel:+212528000000"
                >
                  +212 528 00 00 00
                </a>
              </div>
              <div className="sm:col-span-2">
                <span className="mb-1 block text-xs font-bold tracking-[0.22em] text-on-primary-container/60 uppercase">
                  Email Officiel
                </span>
                <a
                  className="font-headline text-xl font-semibold text-on-primary-container transition-colors hover:text-white"
                  href="mailto:contact@darandco.ma"
                >
                  contact@darandco.ma
                </a>
              </div>
            </div>
          </div>

          <div className="w-full md:w-auto">
            <a
              href="https://wa.me/"
              className="flex w-full items-center justify-center gap-4 rounded-2xl bg-secondary-container px-10 py-6 text-on-secondary-container transition-transform duration-300 hover:scale-105"
            >
              <span className="inline-flex text-4xl" aria-hidden>
                <MaterialIcon name="chat" />
              </span>
              <div className="text-left">
                <span className="block text-xs font-bold uppercase opacity-70">
                  Support Instantané
                </span>
                <span className="text-xl font-bold">WhatsApp Business</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-screen-2xl grid-cols-1 items-center gap-16 px-5 py-24 md:grid-cols-2 md:px-10 lg:px-12">
        <div className="order-2 md:order-1">
          <h2 className="mb-8 font-headline text-4xl font-extrabold tracking-tight text-primary">
            Nos Implantations
          </h2>
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="rounded-xl bg-primary/10 p-3">
                <span className="text-primary" aria-hidden>
                  <MaterialIcon name="location_on" />
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary">
                  Marrakech - Hivernage
                </h3>
                <p className="leading-relaxed text-on-surface-variant">
                  Avenue Mohammed VI, Résidence Atlas, N°12. Expertises &amp; Ventes
                  Riads de luxe.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="rounded-xl bg-primary/10 p-3">
                <span className="text-primary" aria-hidden>
                  <MaterialIcon name="location_on" />
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary">Agadir - Marina</h3>
                <p className="leading-relaxed text-on-surface-variant">
                  Quai Ouest, Bureau de la Jetée. Spécialiste Villas Balnéaires
                  &amp; Domaines.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 opacity-50">
              <div className="rounded-xl bg-primary/5 p-3">
                <span className="text-primary" aria-hidden>
                  <MaterialIcon name="schedule" />
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary">
                  Casablanca - Anfa (Bientôt)
                </h3>
                <p className="leading-relaxed text-on-surface-variant">
                  Ouverture prévue Automne 2024. Résidentiel Premium &amp; Immobilier
                  Commercial.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 relative h-[500px] overflow-hidden rounded-3xl bg-surface-container-high shadow-[0_24px_48px_-12px_rgba(0,51,49,0.08)] md:order-2">
          <Image
            src={MAP_IMAGE.url}
            alt={MAP_IMAGE.alt}
            fill
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover grayscale opacity-80"
          />
          <div className="pointer-events-none absolute inset-0">
            <div className="relative h-full w-full">
              <div className="absolute left-[35%] top-[60%] animate-pulse">
                <span
                  className="material-symbols-outlined text-4xl text-primary"
                  aria-hidden
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  location_on
                </span>
              </div>
              <div
                className="absolute left-[28%] top-[75%] animate-pulse"
                style={{ animationDelay: "1s" }}
              >
                <span
                  className="material-symbols-outlined text-4xl text-primary"
                  aria-hidden
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  location_on
                </span>
              </div>
              <div className="absolute left-[45%] top-[50%] opacity-40">
                <span
                  className="material-symbols-outlined text-3xl text-secondary"
                  aria-hidden
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  add_location
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
    </main>
  );
}
