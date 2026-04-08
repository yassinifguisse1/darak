"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { HomeFooter } from "./home-footer";
import { HomeMobileChatFab } from "./home-mobile-chat-fab";
import { HomeTopNav } from "./home-top-nav";

export function SiteChrome({
  children,
  year,
}: {
  children: ReactNode;
  year: number;
}) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up";
  const isDashboardPage =
    pathname === "/owner" ||
    pathname.startsWith("/owner/") ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/");

  return (
    <div className="flex min-h-full flex-col">
      {isAuthPage || isDashboardPage ? null : <HomeTopNav />}
      <div className="flex-1">{children}</div>
      {isAuthPage || isDashboardPage ? null : <HomeFooter year={year} />}
      {isAuthPage || isDashboardPage ? null : <HomeMobileChatFab />}
    </div>
  );
}
