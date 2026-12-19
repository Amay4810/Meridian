"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, Search, X, ArrowUpRight } from "lucide-react";
import { MeridianWordmark } from "@/components/brand/MeridianWordmark";
import { MOTION_EASE } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
}

interface SiteHeaderProps {
  navItems: NavItem[];
  onOpenSearch: () => void;
}

export function SiteHeader({ navItems, onOpenSearch }: SiteHeaderProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (mobileOpen || y < 120) {
        setHidden(false);
      } else if (y > lastY + 10) {
        setHidden(true);
      } else if (y < lastY - 8) {
        setHidden(false);
      }
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0",
          scrolled || mobileOpen
            ? "glass-panel border-x-0 border-t-0 border-b border-[#E2E6EC]/90"
            : "bg-transparent border-b border-transparent"
        )}
      >
        {/* Ultra-thin scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#2F6BDB] origin-left pointer-events-none"
          style={{ scaleX: prefersReduced ? 0 : scaleX, opacity: scrolled ? 0.85 : 0 }}
        />

        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-2 xl:gap-3 2xl:gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Meridian Global Resources Home"
            className="shrink-0 rounded-md py-1 transition-opacity hover:opacity-80"
          >
            <MeridianWordmark />
          </Link>

          {/* Desktop Primary Navigation (1280px+ with compact xl spacing so right CTA never clips) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex min-w-0 items-center justify-center gap-0.5 2xl:gap-1.5"
          >
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-2 2xl:px-3 py-1.5 text-[12px] 2xl:text-[13px] font-medium transition-colors duration-200",
                    active
                      ? "text-[#0B1730]"
                      : "text-[#4A5668] hover:text-[#0B1730]"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-x-2 -bottom-[1px] h-[1.5px] rounded-full bg-[#2F6BDB]"
                      transition={{ duration: 0.35, ease: MOTION_EASE }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Quick search (Ctrl+K)"
              title="Quick search (Ctrl+K / ⌘K)"
              className={cn(
                "inline-flex h-9 w-9 2xl:w-auto items-center justify-center gap-2 rounded-full border border-[#E2E6EC] bg-white/75 2xl:px-3 text-xs font-medium text-[#4A5668] transition-all hover:border-[#C5CFDD] hover:text-[#0B1730] cursor-pointer"
              )}
            >
              <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
              <span className="hidden 2xl:inline text-[#4A5668]">Search</span>
              <kbd className="hidden 2xl:inline rounded bg-[#EEF1F5] px-1.5 py-0.5 font-sans text-[10px] font-medium text-[#4A5668]">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/contact"
              prefetch
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0B1730] px-3.5 2xl:px-4 py-2 text-[12px] 2xl:text-[12.5px] font-medium text-white transition-all duration-300 hover:bg-[#17284A] hover:shadow-[0_10px_28px_-10px_rgba(47,107,219,0.55)]"
            >
              Commercial Enquiries
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-full border border-[#E2E6EC] bg-white/80 text-[#0B1730] transition-colors hover:bg-[#EEF1F5] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4.5 w-4.5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fluid Full-Screen Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-[#F8F7F4]/97 backdrop-blur-2xl pt-[92px] pb-8 px-6 overflow-y-auto xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col flex-1 justify-between max-w-2xl w-full mx-auto">
              <ul className="divide-y divide-[#E2E6EC]">
                {navItems.map((item, idx) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: prefersReduced ? 0 : 0.04 + idx * 0.035,
                        duration: 0.42,
                        ease: MOTION_EASE,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between py-4 font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] transition-colors",
                          active ? "text-[#2F6BDB]" : "text-[#0B1730] hover:text-[#2F6BDB]"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-5 w-5 text-[#A9B4C2]" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="pt-8 space-y-4">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-[#0B1730] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#17284A]"
                >
                  Commercial Enquiries
                </Link>
                <p className="text-center text-xs text-[#4A5668]">
                  Meridian Global Resources L.L.C-FZ · Dubai, United Arab Emirates
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
