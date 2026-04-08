"use client";

import Link from "next/link";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { OWNER_NAV, ownerNavIsActive } from "./owner-nav";

function Brand() {
  return (
    <div className="flex items-center justify-between px-2 py-2">
      <Link href="/" className="group inline-flex items-center gap-2">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-on-primary shadow-[0_10px_30px_-22px_rgba(0,51,49,0.55)]">
          <MaterialIcon name="domain" />
        </span>
        <span className="leading-tight">
          <span className="block font-headline text-sm font-extrabold tracking-tight text-primary">
            Dar & Co
          </span>
          <span className="block text-xs font-semibold text-on-surface-variant">
            Espace Propriétaire
          </span>
        </span>
      </Link>

      <span className="hidden rounded-full bg-surface-container px-3 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-on-surface-variant sm:inline-flex">
        Privé
      </span>
    </div>
  );
}

function Nav({ pathname }: { pathname: string }) {
  return (
    <nav className="space-y-1">
      {OWNER_NAV.map((item) => {
        const active = ownerNavIsActive(pathname, item.href);
        const disabled = item.badge === "Bientôt";
        return (
          <Link
            key={item.href}
            href={disabled ? "/owner" : item.href}
            aria-current={active ? "page" : undefined}
            className={[
              "group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all",
              disabled ? "opacity-60" : "hover:bg-surface-container",
              active ? "bg-surface-container text-primary" : "text-on-surface",
            ].join(" ")}
          >
            <span className="flex items-center gap-3">
              <span
                className={[
                  "inline-flex h-9 w-9 items-center justify-center rounded-xl border",
                  active
                    ? "border-primary/15 bg-primary/5 text-primary"
                    : "border-black/10 bg-white text-on-surface-variant group-hover:text-primary",
                ].join(" ")}
                aria-hidden
              >
                <MaterialIcon name={item.icon} />
              </span>
              {item.label}
            </span>
            {item.badge ? (
              <span className="rounded-full bg-secondary-container px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-on-secondary-container">
                {item.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

function Cta() {
  return (
    <div className="rounded-2xl bg-linear-to-br from-primary/10 via-white to-secondary-container/40 p-4">
      <p className="font-headline text-sm font-extrabold tracking-tight text-primary">
        Publiez un bien en quelques minutes
      </p>
      <p className="mt-1 text-xs font-semibold leading-relaxed text-on-surface-variant">
        Ajoutez des photos, vérifiez le résumé, puis soumettez pour validation Dar & Co.
      </p>
      <Link
        href="/owner/submit-property/basic-info"
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-sm font-extrabold text-on-primary shadow-[0_10px_30px_-22px_rgba(0,51,49,0.55)] transition-all hover:bg-primary/90"
      >
        Commencer
        <span className="inline-flex" aria-hidden>
          <MaterialIcon name="chevron_right" />
        </span>
      </Link>
    </div>
  );
}

export function OwnerSidebarDesktop({ pathname }: { pathname: string }) {
  return (
    <aside className="hidden lg:block">
      <div className="fixed top-6 z-20 w-[280px]">
        <div className="h-[calc(100dvh-3rem)] overflow-hidden rounded-2xl border border-black/10 bg-white/70 p-4 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.25)] backdrop-blur supports-backdrop-filter:bg-white/60">
          <Brand />
          <div className="mt-3 flex h-[calc(100%-3.25rem)] flex-col">
            <div className="overflow-y-auto pr-1">
              <Nav pathname={pathname} />
            </div>
            <div className="mt-3">
              <Cta />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function OwnerSidebarMobile({ pathname }: { pathname: string }) {
  return (
    <aside className="rounded-2xl border border-black/10 bg-white/70 p-4 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.25)] backdrop-blur supports-backdrop-filter:bg-white/60 lg:hidden">
      <Brand />
      <div className="mt-3 space-y-4">
        <Nav pathname={pathname} />
        <Cta />
      </div>
    </aside>
  );
}

