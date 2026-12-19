"use client";

import { useState, type ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { CommandPalette, type SearchCommodityItem } from "./CommandPalette";

interface GlobalChromeProps {
  navItems: Array<{ label: string; href: string }>;
  commodities: SearchCommodityItem[];
  children: ReactNode;
}

export function GlobalChrome({
  navItems,
  commodities,
  children,
}: GlobalChromeProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <SiteHeader navItems={navItems} onOpenSearch={() => setSearchOpen(true)} />
      <CommandPalette
        open={searchOpen}
        onOpenChange={setSearchOpen}
        pages={navItems}
        commodities={commodities}
      />
      {children}
    </>
  );
}
