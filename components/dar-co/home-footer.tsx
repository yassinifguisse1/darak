import Link from "next/link";
import {
  CITY_LABELS,
  CITY_SLUGS,
  ROUTES,
  villePath,
} from "@/lib/routes";
import { MaterialIcon } from "./material-icon";

type HomeFooterProps = {
  year: number;
};

const QUICK_LINKS = [
  { label: "À propos", href: ROUTES.aPropos },
  { label: "Pourquoi nous choisir", href: ROUTES.pourquoiNousChoisir },
  { label: "Blog", href: ROUTES.blog },
  { label: "Conditions d'utilisation", href: ROUTES.conditionsUtilisation },
  { label: "Politique de confidentialité", href: ROUTES.confidentialite },
  { label: "Support & contact", href: ROUTES.contact },
] as const;

const LEGAL_LINKS = [
  { label: "Mentions légales", href: ROUTES.mentionsLegales },
  { label: "Cookies", href: ROUTES.cookies },
] as const;

export function HomeFooter({ year }: HomeFooterProps) {
  return (
    <footer
      className="relative w-full bg-primary text-white"
      role="contentinfo"
      aria-label="Pied de page"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-secondary-fixed/45 to-transparent"
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 md:px-10 md:pb-12 md:pt-16 lg:px-12 lg:pb-14 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href={ROUTES.home}
              className="inline-block font-headline text-2xl font-black tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary md:text-3xl"
            >
              Dar &amp; Co
            </Link>
            <p className="mt-2 text-sm font-medium text-secondary-fixed/90">
              Immobilier de prestige au Maroc
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              Votre partenaire pour l&apos;achat, la vente et la mise en valeur
              de propriétés d&apos;exception. Accompagnement discret, expertise
              locale, réseau international.
            </p>
            <div className="mt-8 flex gap-3">
              <Link
                href="#"
                className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-secondary-fixed/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                aria-label="Dar & Co sur Instagram"
              >
                <MaterialIcon name="photo_camera" />
              </Link>
              <Link
                href="#"
                className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-secondary-fixed/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                aria-label="Dar & Co sur LinkedIn"
              >
                <MaterialIcon name="work" />
              </Link>
            </div>
          </div>

          <nav
            className="lg:col-span-2"
            aria-labelledby="footer-nav-quick"
          >
            <h2
              id="footer-nav-quick"
              className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-secondary-fixed/85"
            >
              Liens rapides
            </h2>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  >
                    <span className="border-b border-transparent pb-px transition-colors group-hover:border-secondary-fixed/70">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            className="lg:col-span-2"
            aria-labelledby="footer-nav-destinations"
          >
            <h2
              id="footer-nav-destinations"
              className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-secondary-fixed/85"
            >
              Destinations
            </h2>
            <ul className="flex flex-col gap-3">
              {CITY_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    href={villePath(slug)}
                    className="group inline-flex items-center gap-1 text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  >
                    <span className="border-b border-transparent pb-px transition-colors group-hover:border-secondary-fixed/70">
                      {CITY_LABELS[slug]}
                    </span>
                    <MaterialIcon name="arrow_outward" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-secondary-fixed/85">
              Contact
            </h2>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:+212500000000"
                  className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-secondary-fixed">
                    <MaterialIcon name="call" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-white/50">
                      Téléphone
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-white group-hover:text-secondary-fixed">
                      +212 5XX XX XX XX
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@darandco.ma"
                  className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-secondary-fixed">
                    <MaterialIcon name="mail" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-white/50">
                      E-mail
                    </span>
                    <span className="mt-0.5 block break-all text-sm font-semibold text-white group-hover:text-secondary-fixed">
                      contact@darandco.ma
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 md:mt-16 md:flex-row md:items-center md:justify-between md:pt-10">
          <p className="text-xs leading-relaxed text-white/50 md:text-sm">
            © {year} Dar &amp; Co. Tous droits réservés. Architectural heritage
            curated.
          </p>
          <nav aria-label="Liens légaux">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {LEGAL_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs text-white/55 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-primary md:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
