"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, Package, Search, X } from "lucide-react";
import { MOTION_EASE } from "@/lib/motion/tokens";

export interface SearchCommodityItem {
  id: string;
  name: string;
  categoryTitle: string;
  categorySlug: string;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pages: Array<{ label: string; href: string }>;
  commodities: SearchCommodityItem[];
}

export function CommandPalette({
  open,
  onOpenChange,
  pages,
  commodities,
}: CommandPaletteProps) {
  const router = useRouter();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const navigate = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2, ease: MOTION_EASE }}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#0B1730]/20 backdrop-blur-sm px-4 pt-[12vh]"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="w-full max-w-xl overflow-hidden rounded-[24px] border border-[#E2E6EC] bg-white shadow-[0_32px_90px_-30px_rgba(11,23,48,0.28)]"
            onClick={(e) => e.stopPropagation()}
          >
            <Command
              label="Search pages and commodities"
              filter={(value, search) => {
                const q = search.trim().toLowerCase();
                if (!q) return 1;
                return value.toLowerCase().includes(q) ? 1 : 0;
              }}
            >
              <div className="flex items-center gap-3 border-b border-[#E2E6EC] px-4 py-3.5">
                <Search className="h-4 w-4 text-[#4A5668] shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <Command.Input
                  autoFocus
                  placeholder="Search pages or commodities…"
                  className="w-full bg-transparent text-[15px] text-[#0B1730] placeholder:text-[#4A5668]/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close search"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#4A5668] hover:bg-[#EEF1F5] hover:text-[#0B1730] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <Command.List className="max-h-[380px] overflow-y-auto p-2" data-lenis-prevent>
                <Command.Empty className="py-10 text-center text-sm text-[#4A5668]">
                  No matching pages or commodities found.
                </Command.Empty>

                <Command.Group
                  heading="Pages"
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-[#3C5068]"
                >
                  {pages.map((page) => (
                    <Command.Item
                      key={page.href}
                      value={`page ${page.label}`}
                      onSelect={() => navigate(page.href)}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-[#0B1730] transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <FileText className="h-4 w-4 text-[#4A5668]" strokeWidth={1.6} aria-hidden="true" />
                        <span>{page.label}</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#A9B4C2]" strokeWidth={1.7} aria-hidden="true" />
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Separator className="my-2 h-px bg-[#E2E6EC]" />

                <Command.Group
                  heading="Commodities"
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-[#3C5068]"
                >
                  {commodities.map((item) => (
                    <Command.Item
                      key={item.id}
                      value={`${item.name} ${item.categoryTitle}`}
                      onSelect={() =>
                        navigate(
                          `/contact?commodity=${encodeURIComponent(item.name)}&type=Purchase`
                        )
                      }
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-[#0B1730] transition-colors"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Package className="h-4 w-4 text-[#2F6BDB] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="shrink-0 text-[11px] text-[#4A5668]">
                        Enquire
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>

              <div className="flex items-center justify-between border-t border-[#E2E6EC] bg-[#F8F7F4] px-4 py-2.5 text-[11px] text-[#4A5668]">
                <span>Select a commodity to open a pre-filled commercial enquiry</span>
                <span className="hidden sm:inline">Esc to close</span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
