import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { SignUpForm } from "@/components/dar-co/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Créer un compte | Dar & Co",
  description:
    "Créez un compte Dar & Co pour accéder à nos propriétés exclusives et recevoir des opportunités off-market au Maroc.",
  alternates: { canonical: "/sign-up" },
  openGraph: {
    title: "Créer un compte | Dar & Co",
    description:
      "Inscrivez-vous pour accéder à nos propriétés exclusives — Dar & Co.",
  },
  robots: { index: false, follow: true },
};

const HERO = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgl4fP1m79DA8fXNazXpuFX6UGrAErLFr8hrj0TDtcqjc6WYcATHdvADzXYYPjQz2K2ixwFk5cmbvmHRALGqrG2rA4tzW2FGRDvXfMdW9ziec-JENSDsrEfymZdiUKMINzMMBdSVb8E-HVxoclnO5DZ-ilAjUE8lO4TNLX0uweesFFldSInAx4IMpeJ3pqmO01nnH0UV0DMEoxpxkbemlZa0FHTLkQyQhfDWu8mbSh1gSzR6kRcEZGoaUViCbl5_SuBvkbmJ8uJ0E",
  alt: "Intérieur d’une villa marocaine moderne et lumineuse, arches et pierre naturelle.",
};

export default function SignUpPage() {
  return (
    <main className="min-h-screen bg-background text-on-surface">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        <aside className="relative hidden overflow-hidden bg-primary-container lg:flex lg:w-1/2">
          <div className="absolute inset-0 z-10 bg-linear-to-t from-primary to-transparent opacity-60" />
          <Image
            src={HERO.url}
            alt={HERO.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 0px"
            className="object-cover"
          />
          <div className="relative z-20 flex h-full w-full flex-col justify-end p-16 text-on-primary">
            <h1 className="font-headline text-5xl font-extrabold tracking-tight">
              L&apos;excellence de l&apos;immobilier au Maroc.
            </h1>
            <p className="mt-4 max-w-md text-xl font-medium text-primary-fixed">
              Rejoignez une communauté exclusive de propriétaires et
              d&apos;investisseurs.
            </p>
          </div>
        </aside>

        <section className="flex w-full flex-col items-center justify-center overflow-y-auto p-6 sm:p-12 lg:w-1/2 lg:p-24">
          <div className="w-full max-w-[480px]">
            <div className="mb-12 flex items-center justify-between">
              <Link
                href={ROUTES.home}
                className="flex items-center gap-2 text-sm font-semibold text-on-surface-variant transition-colors hover:text-primary"
              >
                ← Retour
              </Link>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-outline">
                Dar &amp; Co
              </span>
            </div>

            <header className="mb-10">
              <h2 className="font-headline text-4xl font-extrabold tracking-tight text-primary">
                Créer un compte
              </h2>
              <p className="mt-3 text-base text-on-surface-variant">
                Inscrivez-vous pour accéder à nos propriétés exclusives.
              </p>
            </header>

            <SignUpForm />

            <p className="pt-6 text-center text-sm text-on-surface-variant">
              Déjà un compte ?{" "}
              <Link
                href="/sign-in"
                className="ml-1 font-bold text-primary underline-offset-4 hover:underline"
              >
                Se connecter
              </Link>
            </p>

            <p className="mt-8 border-t border-outline-variant/30 pt-8 text-center text-[12px] leading-relaxed text-on-surface-variant">
              En vous inscrivant, vous acceptez nos{" "}
              <Link
                href={ROUTES.conditionsUtilisation}
                className="underline decoration-2 underline-offset-4"
              >
                Conditions d&apos;Utilisation
              </Link>{" "}
              et notre{" "}
              <Link
                href={ROUTES.confidentialite}
                className="underline decoration-2 underline-offset-4"
              >
                Politique de Confidentialité
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

