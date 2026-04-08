import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { SignInForm } from "@/components/dar-co/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Se connecter | Dar & Co",
  description:
    "Connectez-vous à Dar & Co pour gérer vos demandes et accéder à nos opportunités exclusives.",
  alternates: { canonical: "/sign-in" },
  openGraph: {
    title: "Se connecter | Dar & Co",
    description:
      "Accédez à votre espace Dar & Co — immobilier de prestige au Maroc.",
  },
  robots: { index: false, follow: true },
};

const HERO = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgl4fP1m79DA8fXNazXpuFX6UGrAErLFr8hrj0TDtcqjc6WYcATHdvADzXYYPjQz2K2ixwFk5cmbvmHRALGqrG2rA4tzW2FGRDvXfMdW9ziec-JENSDsrEfymZdiUKMINzMMBdSVb8E-HVxoclnO5DZ-ilAjUE8lO4TNLX0uweesFFldSInAx4IMpeJ3pqmO01nnH0UV0DMEoxpxkbemlZa0FHTLkQyQhfDWu8mbSh1gSzR6kRcEZGoaUViCbl5_SuBvkbmJ8uJ0E",
  alt: "Architecture intérieure marocaine contemporaine, ambiance premium et lumineuse.",
};

export default function SignInPage() {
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
              Accédez à votre espace.
            </h1>
            <p className="mt-4 max-w-md text-xl font-medium text-primary-fixed">
              Suivez vos demandes et recevez des opportunités ciblées.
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
                Se connecter
              </h2>
              <p className="mt-3 text-base text-on-surface-variant">
                Connectez-vous pour accéder à vos sélections et demandes.
              </p>
            </header>

            <SignInForm />

            <p className="pt-6 text-center text-sm text-on-surface-variant">
              Pas encore de compte ?{" "}
              <Link
                href="/sign-up"
                className="ml-1 font-bold text-primary underline-offset-4 hover:underline"
              >
                Créer un compte
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

