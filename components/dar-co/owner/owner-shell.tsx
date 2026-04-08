"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { OwnerSidebarDesktop, OwnerSidebarMobile } from "./owner-sidebar";
import { OwnerTopbar } from "./owner-topbar";

export function OwnerShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="h-dvh bg-background text-on-surface">
      <div className="mx-auto h-dvh w-full px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-[280px_1fr] lg:items-start">
          <OwnerSidebarDesktop pathname={pathname} />
          <OwnerSidebarMobile pathname={pathname} />

          <main className="min-w-0 lg:overflow-hidden">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white/70 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.25)] backdrop-blur supports-backdrop-filter:bg-white/60">
              <OwnerTopbar />

              <div className="flex-1 overflow-y-auto p-5 sm:p-7">{children}</div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

