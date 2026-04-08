"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  CITY_LABELS,
  CITY_SLUGS,
  ROUTES,
  isBiensNavActive,
  isNavActive,
  villePath,
} from "@/lib/routes";
import { MaterialIcon } from "./material-icon";

const SCROLL_THRESHOLD_PX = 24;

const BIENS_CHILDREN = [
  { href: ROUTES.aVendre, label: "À vendre" },
  { href: ROUTES.aLouer, label: "À louer" },
  { href: ROUTES.typesDeBiens, label: "Types de biens" },
] as const;

const TOP_CITY_SLUGS = CITY_SLUGS.slice(0, 5);

const HERO_NAV_PATHS = [ROUTES.home, villePath("marrakech"), villePath("agadir") ] as const;
const SUBMIT_PROPERTY_HREF = `/sign-in?next=${encodeURIComponent(ROUTES.vendreVotreBien)}`;

export function HomeTopNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <HomeTopNavInner key={pathname} pathname={pathname} scrolled={scrolled} />;
}

function HomeTopNavInner({
  pathname,
  scrolled,
}: {
  pathname: string;
  scrolled: boolean;
}) {
  const [biensOpen, setBiensOpen] = useState(false);
  const [villesOpen, setVillesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileBiensOpen, setMobileBiensOpen] = useState(false);
  const biensRef = useRef<HTMLDivElement>(null);
  const villesRef = useRef<HTMLDivElement>(null);
  /** White-on-glass chrome only over hero sections (home + selected city pages). */
  const overHero = !scrolled && HERO_NAV_PATHS.includes(pathname as (typeof HERO_NAV_PATHS)[number]);

  useEffect(() => {
    if (!biensOpen) return;
    const close = (e: MouseEvent) => {
      if (biensRef.current && !biensRef.current.contains(e.target as Node)) {
        setBiensOpen(false);
      }
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [biensOpen]);

  useEffect(() => {
    if (!villesOpen) return;
    const close = (e: MouseEvent) => {
      if (villesRef.current && !villesRef.current.contains(e.target as Node)) {
        setVillesOpen(false);
      }
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [villesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const textMain = overHero ? "text-white" : "text-black";
  const textMuted = overHero ? "text-white/80 hover:text-white" : "text-black/65 hover:text-black";
  const ringHero = overHero
    ? "focus-visible:ring-white/90 focus-visible:ring-offset-transparent"
    : "focus-visible:ring-primary";

  const linkBase =
    "relative whitespace-nowrap rounded-lg px-2.5 pb-2.5 pt-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 lg:px-3 lg:text-[0.9375rem]";

  const renderActiveUnderline = (active: boolean) =>
    active ? (
      <span
        className={`absolute bottom-1.5 left-2.5 right-2.5 h-0.5 rounded-full lg:left-3 lg:right-3 ${
          overHero ? "bg-secondary-fixed" : "bg-primary"
        }`}
        aria-hidden
      />
    ) : null;

  const homeActive = pathname === ROUTES.home;
  const biensActive = isBiensNavActive(pathname);
  const villesActive = isNavActive(pathname, ROUTES.villes);
  const blogActive = isNavActive(pathname, ROUTES.blog);
  const whyUsActive = isNavActive(pathname, ROUTES.pourquoiNousChoisir);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <nav
      aria-label="Navigation principale"
      className={`fixed top-0 z-50 flex h-18 w-full items-center justify-between px-5 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,backdrop-filter] duration-300 ease-out md:grid md:grid-cols-[1fr_auto_1fr] md:px-10 lg:h-20 lg:px-12 ${
        scrolled || mobileOpen
          ? "bg-white/95 shadow-[0_1px_0_rgba(0,0,0,0.06),0_8px_24px_rgba(0,51,49,0.06)] backdrop-blur-md"
          : "bg-transparent backdrop-blur-none"
      }`}
    >
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          className={`rounded-xl p-2.5 md:hidden ring-1 transition-colors ${
            mobileOpen
              ? "text-black bg-black/5 ring-black/10"
              : overHero
                ? "text-white bg-white/10 ring-white/20 hover:bg-white/15 [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]"
                : "text-black bg-black/3 ring-black/10 hover:bg-black/6"
          }`}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <MaterialIcon name={mobileOpen ? "close" : "menu"} />
        </button>
        <Link
          href={ROUTES.home}
          className={`text-xl font-bold tracking-tight transition-colors duration-300 lg:text-2xl ${
            mobileOpen || !overHero
              ? "text-black"
              : "text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55),0_1px_2px_rgba(0,0,0,0.8)]"
          }`}
        >
          Dar &amp; Co
        </Link>
      </div>

      {/* Desktop */}
      <div className="hidden min-w-0 justify-center md:flex">
        <div
          className={`flex items-center transition-[background-color,box-shadow,border-color,backdrop-filter,padding,border-radius] duration-300 ease-out ${
            overHero
              ? "rounded-full border border-white/30 bg-white/12 px-2 py-2 shadow-[0_8px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl supports-backdrop-filter:bg-white/10"
              : "rounded-none border-transparent bg-transparent px-0 py-0 shadow-none backdrop-blur-none"
          }`}
        >
          <div className="flex items-center gap-0.5 px-2 lg:gap-1 lg:px-4">
            <Link
              href={ROUTES.home}
              className={`${linkBase} ${homeActive ? `${textMain} font-semibold` : textMuted} ${ringHero}`}
              aria-current={homeActive ? "page" : undefined}
            >
              {renderActiveUnderline(homeActive)}
              <span className={homeActive ? "font-semibold" : ""}>Accueil</span>
            </Link>

            <div className="relative" ref={biensRef}>
              <button
                type="button"
                className={`${linkBase} flex items-center gap-0.5 ${biensActive || biensOpen ? `${textMain} font-semibold` : textMuted} ${ringHero}`}
                aria-expanded={biensOpen}
                aria-haspopup="true"
                aria-controls="nav-biens-submenu"
                id="nav-biens-trigger"
                onClick={() => setBiensOpen((v) => !v)}
              >
                {renderActiveUnderline(biensActive)}
                <span>Biens</span>
                <span
                  className={`inline-flex transition-transform duration-200 ${biensOpen ? "rotate-180" : ""}`}
                >
                  <MaterialIcon name="expand_more" />
                </span>
              </button>
              {biensOpen ? (
                <div
                  id="nav-biens-submenu"
                  role="menu"
                  aria-labelledby="nav-biens-trigger"
                  className={`absolute left-1/2 top-full z-50 mt-2 min-w-54 -translate-x-1/2 rounded-2xl py-2 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl ${
                    overHero
                      ? "border border-white/30 bg-white/15 ring-1 ring-white/20"
                      : "border border-black/10 bg-white/75 ring-1 ring-primary/8"
                  }`}
                >
                  {BIENS_CHILDREN.map((item) => {
                    const active = isNavActive(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                          overHero
                            ? active
                              ? "bg-white/20 text-white"
                              : "text-white/95 hover:bg-white/15"
                            : active
                              ? "bg-primary/8 text-primary"
                              : "text-on-surface hover:bg-black/5"
                        }`}
                        onClick={() => setBiensOpen(false)}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="relative" ref={villesRef}>
              <button
                type="button"
                className={`${linkBase} flex items-center gap-0.5 ${villesActive || villesOpen ? `${textMain} font-semibold` : textMuted} ${ringHero}`}
                aria-expanded={villesOpen}
                aria-haspopup="true"
                aria-controls="nav-villes-submenu"
                id="nav-villes-trigger"
                onClick={() => setVillesOpen((v) => !v)}
              >
                {renderActiveUnderline(villesActive)}
                <span>Villes</span>
                <span
                  className={`inline-flex transition-transform duration-200 ${villesOpen ? "rotate-180" : ""}`}
                >
                  <MaterialIcon name="expand_more" />
                </span>
              </button>
              {villesOpen ? (
                <div
                  id="nav-villes-submenu"
                  role="menu"
                  aria-labelledby="nav-villes-trigger"
                  className={`absolute left-1/2 top-full z-50 mt-2 min-w-60 -translate-x-1/2 rounded-2xl py-2 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl ${
                    overHero
                      ? "border border-white/30 bg-white/15 ring-1 ring-white/20"
                      : "border border-black/10 bg-white/75 ring-1 ring-primary/8"
                  }`}
                >
                  {TOP_CITY_SLUGS.map((slug) => {
                    const href = villePath(slug);
                    const active = isNavActive(pathname, href);
                    return (
                      <Link
                        key={slug}
                        href={href}
                        role="menuitem"
                        className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                          overHero
                            ? active
                              ? "bg-white/20 text-white"
                              : "text-white/95 hover:bg-white/15"
                            : active
                              ? "bg-primary/8 text-primary"
                              : "text-on-surface hover:bg-black/5"
                        }`}
                        onClick={() => setVillesOpen(false)}
                      >
                        {CITY_LABELS[slug]}
                      </Link>
                    );
                  })}
                  <div
                    className={`my-2 h-px ${
                      overHero ? "bg-white/20" : "bg-black/8"
                    }`}
                    aria-hidden
                  />
                  <Link
                    href={ROUTES.villes}
                    role="menuitem"
                    className={`block px-4 py-2.5 text-sm font-semibold transition-colors ${
                      overHero
                        ? "text-white/95 hover:bg-white/15"
                        : "text-on-surface hover:bg-black/5"
                    }`}
                    onClick={() => setVillesOpen(false)}
                  >
                    Toutes les destinations
                  </Link>
                </div>
              ) : null}
            </div>

            <Link
              href={ROUTES.blog}
              className={`${linkBase} ${blogActive ? `${textMain} font-semibold` : textMuted} ${ringHero}`}
              aria-current={blogActive ? "page" : undefined}
            >
              {renderActiveUnderline(blogActive)}
              <span className={blogActive ? "font-semibold" : ""}>Blog</span>
            </Link>

            <Link
              href={ROUTES.pourquoiNousChoisir}
              className={`${linkBase} ${whyUsActive ? `${textMain} font-semibold` : textMuted} ${ringHero}`}
              aria-current={whyUsActive ? "page" : undefined}
            >
              {renderActiveUnderline(whyUsActive)}
              <span className={whyUsActive ? "font-semibold" : ""}>
                Pourquoi nous choisir
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 sm:gap-3 lg:gap-4">
        <div
          className={`mr-1 hidden items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-all duration-300 lg:flex ${
            overHero && !mobileOpen
              ? "border-white/25 bg-black/15 text-white backdrop-blur-md [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]"
              : "border-black/10 bg-black/3 text-black"
          }`}
        >
          <MaterialIcon name="language" />
          <span className="font-semibold">FR</span>
        </div>
        <button
          type="button"
          className={`inline-flex items-center justify-center gap-1 rounded-full px-3 py-2 text-xs font-bold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:hidden ${
            mobileOpen || !overHero
              ? "bg-black/3 text-black ring-1 ring-black/10 focus-visible:ring-primary focus-visible:ring-offset-white"
              : "bg-white/10 text-white ring-1 ring-white/20 backdrop-blur-md focus-visible:ring-white/80 focus-visible:ring-offset-transparent"
          }`}
          aria-label="Langue : Français"
        >
          <MaterialIcon name="language" />
          <span>FR</span>
        </button>
        <Link
          href={SUBMIT_PROPERTY_HREF}
          className={`inline-flex items-center justify-center rounded-full p-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:hidden ${
            mobileOpen || !overHero
              ? "bg-primary text-on-primary focus-visible:ring-primary focus-visible:ring-offset-white"
              : "bg-white/15 text-white backdrop-blur-md focus-visible:ring-white/80 focus-visible:ring-offset-transparent"
          }`}
          aria-label="Soumettre votre bien"
        >
          <MaterialIcon name="sell" />
        </Link>
        <Link
          href={SUBMIT_PROPERTY_HREF}
          className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary shadow-[0_4px_14px_rgba(0,51,49,0.35)] transition-all hover:opacity-95 hover:shadow-[0_6px_20px_rgba(0,51,49,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:inline-flex sm:items-center sm:justify-center"
        >
          Soumettre votre bien
        </Link>
        <Link
          href={ROUTES.contact}
          className={`rounded-full p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
            mobileOpen || !overHero
              ? "text-black focus-visible:ring-primary"
              : "text-white filter-[drop-shadow(0_2px_6px_rgba(0,0,0,0.55))] focus-visible:ring-white/80 focus-visible:ring-offset-transparent"
          }`}
          aria-label="Contact"
        >
          <MaterialIcon name="account_circle" />
        </Link>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && typeof document !== "undefined"
        ? createPortal(
            <>
              <button
                type="button"
                className="fixed inset-0 z-9998 bg-black/40 md:hidden"
                aria-label="Fermer le menu"
                onClick={closeMobile}
              />
              <div
                id="mobile-nav-panel"
                className="fixed inset-y-0 left-0 z-9999 flex w-[min(100%,20rem)] flex-col border-r border-black/10 bg-white shadow-2xl md:hidden"
              >
                <div className="flex items-center justify-between border-b border-black/8 px-4 py-4">
                  <span className="font-headline text-lg font-bold text-primary">
                    Menu
                  </span>
                  <button
                    type="button"
                    className="rounded-lg p-2 text-primary"
                    aria-label="Fermer"
                    onClick={closeMobile}
                  >
                    <MaterialIcon name="close" />
                  </button>
                </div>
                <nav
                  className="flex flex-1 flex-col gap-1 overflow-y-auto p-3"
                  aria-label="Mobile"
                >
                  <Link
                    href={ROUTES.home}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-primary hover:bg-surface-container-low"
                    onClick={closeMobile}
                  >
                    Accueil
                  </Link>
                  <div className="rounded-xl">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-primary hover:bg-surface-container-low"
                      aria-expanded={mobileBiensOpen}
                      onClick={() => setMobileBiensOpen((v) => !v)}
                    >
                      Biens
                      <span
                        className={`inline-flex transition-transform duration-200 ${mobileBiensOpen ? "rotate-180" : ""}`}
                      >
                        <MaterialIcon name="expand_more" />
                      </span>
                    </button>
                    {mobileBiensOpen ? (
                      <div className="border-l-2 border-primary/20 pl-3 ml-4 mb-2 flex flex-col gap-0.5">
                        {BIENS_CHILDREN.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="rounded-lg px-3 py-2 text-sm text-outline hover:bg-surface-container-low hover:text-primary"
                            onClick={closeMobile}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <Link
                    href={ROUTES.villes}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-primary hover:bg-surface-container-low"
                    onClick={closeMobile}
                  >
                    Villes
                  </Link>
                  <Link
                    href={ROUTES.blog}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-primary hover:bg-surface-container-low"
                    onClick={closeMobile}
                  >
                    Blog
                  </Link>
                  <Link
                    href={ROUTES.pourquoiNousChoisir}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-primary hover:bg-surface-container-low"
                    onClick={closeMobile}
                  >
                    Pourquoi nous choisir
                  </Link>
                  <Link
                    href={ROUTES.contact}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-primary hover:bg-surface-container-low"
                    onClick={closeMobile}
                  >
                    Contact
                  </Link>
                  <Link
                    href={SUBMIT_PROPERTY_HREF}
                    className="mx-2 mt-2 rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-on-primary"
                    onClick={closeMobile}
                  >
                    Soumettre votre bien
                  </Link>
                </nav>
              </div>
            </>,
            document.body,
          )
        : null}
    </nav>
  );
}
