"use client";

import type { ReactNode } from "react";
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
  return (
    <div className="flex min-h-full flex-col">
      <HomeTopNav />
      <div className="flex-1">{children}</div>
      <HomeFooter year={year} />
      <HomeMobileChatFab />
    </div>
  );
}
