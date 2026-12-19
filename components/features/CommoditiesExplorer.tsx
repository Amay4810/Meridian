"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { CommodityCategory } from "@/content/schemas";
import { MOTION_EASE } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";

interface CommoditiesExplorerProps {
  categories: CommodityCategory[];
}

/**
 * Sticky frosted category tab bar with scroll-spy, smooth anchor scrolling,
 * live search filtering with animated layout transitions, and per-product
 * "Enquire" links that pre-fill the Contact wizard.
 */
export function CommoditiesExplorer({ categories }: CommoditiesExplorerProps) {
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(categories[0]?.slug ?? "fertilisers");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return categories;
    return categories
      .map((cat) => ({
        ...cat,
        products: cat.products.filter(
          (p) =>
            p.name.toLowerCase().includes(normalizedQuery) ||
            cat.title.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((cat) => cat.products.length > 0);
  }, [categories, normalizedQuery]);

  const totalMatches = filteredCategories.reduce(
    (sum, cat) => sum + cat.products.length,
    0
  );

  // Scroll-spy for sticky category tab bar
  useEffect(() => {
    if (normalizedQuery) return;
    const observers: IntersectionObserver[] = [];

    categories.forEach((cat) => {
      const el = document.getElementById(cat.slug);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(cat.slug);
            }
          }
        },
        { rootMargin: "-28% 0px -58% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [categories, normalizedQuery]);

  const scrollToSection = (slug: string) => {
    setActiveId(slug);
    const el = document.getElementById(slug);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 148;
    window.scrollTo({
      top,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <div className="space-y-12">
      {/* Sticky Glass Category Bar + Live Search */}
      <div className="sticky top-[72px] z-30 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 py-3 glass-panel border-x-0">
        <div className="mx-auto max-w-[1600px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div
            role="tablist"
            aria-label="Commodity categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0 no-scrollbar"
          >
            {categories.map((cat) => {
              const isActive = activeId === cat.slug && !normalizedQuery;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    if (normalizedQuery) setQuery("");
                    scrollToSection(cat.slug);
                  }}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors cursor-pointer",
                    isActive
                      ? "bg-[#0B1730] text-white"
                      : "text-[#4A5668] hover:bg-[#EEF1F5] hover:text-[#0B1730]"
                  )}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[320px] shrink-0">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5668]"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <label htmlFor="commodity-search" className="sr-only">
              Search commodities
            </label>
            <input
              id="commodity-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search commodities"
              className="w-full rounded-full border border-[#DCE3EE] bg-white py-2 pl-10 pr-9 text-sm text-[#0B1730] placeholder:text-[#4A5668]/75 transition-colors focus:border-[#2F6BDB] focus:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-full text-[#4A5668] hover:bg-[#EEF1F5] hover:text-[#0B1730] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {normalizedQuery && (
        <p className="text-sm text-[#4A5668]" role="status" aria-live="polite">
          Showing {totalMatches} {totalMatches === 1 ? "commodity" : "commodities"} matching{" "}
          <span className="font-medium text-[#0B1730]">&ldquo;{query.trim()}&rdquo;</span>
        </p>
      )}

      {/* Category Sections */}
      <AnimatePresence mode="popLayout">
        {filteredCategories.length === 0 ? (
          <motion.div
            key="empty"
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            className="rounded-[24px] border border-[#E2E6EC] bg-white p-12 text-center"
          >
            <p className="font-display text-xl font-medium text-[#0B1730] mb-2">
              No listed commodities match your search
            </p>
            <p className="text-sm text-[#4A5668] mb-6">
              Try a broader term or contact our team directly regarding your specification.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-full border border-[#E2E6EC] bg-[#EEF1F5] px-5 py-2 text-xs font-medium text-[#0B1730] hover:bg-[#E2E6EC] cursor-pointer"
            >
              Reset filter
            </button>
          </motion.div>
        ) : (
          <div className="space-y-16 md:space-y-24">
            {filteredCategories.map((cat, catIdx) => (
              <motion.section
                layout={!prefersReduced}
                key={cat.id}
                id={cat.slug}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="scroll-mt-40"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Category Header */}
                  <div className="lg:col-span-4 space-y-4">
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#2F6BDB] tabular-nums">
                      0{catIdx + 1}
                    </span>
                    <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0B1730]">
                      {cat.title}
                    </h2>
                    <p className="text-[15.5px] leading-relaxed text-[#4A5668]">
                      {cat.description}
                    </p>
                  </div>

                  {/* Clean Two-Column Hairline Product List */}
                  <div className="lg:col-span-8">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 border-t border-[#E2E6EC]">
                      <AnimatePresence mode="popLayout">
                        {cat.products.map((product) => (
                          <motion.li
                            layout={!prefersReduced}
                            key={product.id}
                            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.3, ease: MOTION_EASE }}
                            className="group relative border-b border-[#E2E6EC] py-5 flex items-center justify-between gap-4 transition-colors"
                          >
                            {/* Subtle hairline hover slide */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-[#2F6BDB] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                            />
                            <span className="text-[15.5px] sm:text-[16px] font-medium text-[#0B1730] transition-transform duration-300 group-hover:translate-x-1">
                              {product.name}
                            </span>
                            <Link
                              href={`/contact?commodity=${encodeURIComponent(
                                product.name
                              )}&type=Purchase`}
                              aria-label={`Enquire about ${product.name}`}
                              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E2E6EC] bg-white px-3 py-1.5 text-xs font-medium text-[#3C5068] transition-all duration-200 hover:border-[#0B1730] hover:bg-[#0B1730] hover:text-white"
                            >
                              Enquire
                              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                            </Link>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  </div>
                </div>
              </motion.section>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
