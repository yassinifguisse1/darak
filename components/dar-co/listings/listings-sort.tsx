"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

export function ListingsSort() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const sort = params.get("sort") ?? "nouveautes";

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-bold text-secondary">Trier par:</span>
      <select
        className="cursor-pointer border-none bg-transparent p-0 font-bold text-primary focus:ring-0 disabled:opacity-60"
        value={sort}
        disabled={pending}
        onChange={(e) => {
          const next = new URLSearchParams(params.toString());
          next.set("sort", e.target.value);
          next.delete("page");
          startTransition(() => router.push(`${pathname}?${next.toString()}`));
        }}
      >
        <option value="nouveautes">Nouveautés</option>
        <option value="prix-asc">Prix (Croissant)</option>
        <option value="prix-desc">Prix (Décroissant)</option>
        <option value="surface-desc">Surface (m²)</option>
      </select>
    </div>
  );
}

