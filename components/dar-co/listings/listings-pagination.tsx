"use client";

import { useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MaterialIcon } from "../material-icon";

export function ListingsPagination({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const pages = useMemo(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const set = new Set<number>([1, 2, page - 1, page, page + 1, totalPages - 1, totalPages]);
    return [...set].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  }, [page, totalPages]);

  const go = (nextPage: number) => {
    const next = new URLSearchParams(params.toString());
    if (nextPage <= 1) next.delete("page");
    else next.set("page", String(nextPage));
    startTransition(() => router.push(`${pathname}?${next.toString()}`));
  };

  const buttonBase =
    "flex h-12 w-12 items-center justify-center rounded-full transition-colors disabled:opacity-50";

  return (
    <nav className="mt-16 flex items-center justify-center gap-4" aria-label="Pagination">
      <button
        type="button"
        className={`${buttonBase} bg-surface-container-high text-primary hover:bg-primary hover:text-white`}
        onClick={() => go(page - 1)}
        disabled={pending || page <= 1}
        aria-label="Page précédente"
      >
        <MaterialIcon name="chevron_left" />
      </button>

      <div className="flex items-center gap-2">
        {pages.map((p, idx) => {
          const prev = pages[idx - 1];
          const gap = prev && p - prev > 1;
          return (
            <div key={p} className="flex items-center gap-2">
              {gap ? (
                <span className="flex h-12 w-12 items-center justify-center text-outline">
                  …
                </span>
              ) : null}
              <button
                type="button"
                className={`${buttonBase} font-bold ${
                  p === page
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-high text-on-surface hover:bg-surface-container-highest"
                }`}
                onClick={() => go(p)}
                disabled={pending}
                aria-current={p === page ? "page" : undefined}
              >
                {p}
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className={`${buttonBase} bg-surface-container-high text-primary hover:bg-primary hover:text-white`}
        onClick={() => go(page + 1)}
        disabled={pending || page >= totalPages}
        aria-label="Page suivante"
      >
        <MaterialIcon name="chevron_right" />
      </button>
    </nav>
  );
}

