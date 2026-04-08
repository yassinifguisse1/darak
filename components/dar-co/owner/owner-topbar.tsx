"use client";

import Link from "next/link";
import { MaterialIcon } from "@/components/dar-co/material-icon";

export function OwnerTopbar() {
  return (
    <div className="flex flex-col gap-3 border-b border-black/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-on-surface-variant">
          Propriétaire
        </p>
        
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/owner/submit-property/basic-info"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-extrabold text-on-primary shadow-[0_10px_30px_-22px_rgba(0,51,49,0.55)] transition-all hover:bg-primary/90"
        >
          <span className="inline-flex" aria-hidden>
            <MaterialIcon name="add_home" />
          </span>
          Déposer un bien
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-extrabold text-on-surface transition-all hover:bg-surface-container"
        >
          <span className="inline-flex" aria-hidden>
            <MaterialIcon name="open_in_new" />
          </span>
          Site public
        </Link>
      </div>
    </div>
  );
}

