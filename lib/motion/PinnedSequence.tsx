"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "./tokens";
import { cn } from "@/lib/utils";

export interface PinnedStepItem {
  id: string;
  number: string;
  title: string;
  description: string;
  meta?: string;
  icon?: ReactNode;
}

interface PinnedSequenceProps {
  eyebrow?: string;
  heading: string;
  steps: PinnedStepItem[];
  footnote?: string;
  mediaSlot?: ReactNode;
  className?: string;
}

/**
 * Sticky scroll-spy sequence:
 * Left side pins with heading, step index, and animated vertical progress line;
 * Right side tracks scroll position cleanly with crossfade/slide transitions.
 * Gracefully degrades to a crisp linear list on mobile and reduced-motion.
 */
export function PinnedSequence({
  eyebrow,
  heading,
  steps,
  footnote,
  mediaSlot,
  className,
}: PinnedSequenceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    triggerRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          }
        },
        {
          rootMargin: "-38% 0px -46% 0px",
          threshold: 0.1,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [steps.length]);

  const progress =
    steps.length > 1 ? activeIndex / (steps.length - 1) : 1;

  return (
    <div className={cn("relative", className)}>
      {/* Desktop Sticky Scroll Story */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Left Rail */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          {eyebrow && (
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-4">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-[clamp(2.1rem,3.4vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0B1730] mb-10">
            {heading}
          </h2>

          <div className="relative pl-6">
            {/* Vertical rail track */}
            <div className="absolute left-0 top-1 bottom-1 w-px bg-[#E2E6EC]" aria-hidden="true" />
            <motion.div
              aria-hidden="true"
              className="absolute left-0 top-1 w-[2px] -ml-[0.5px] bg-[#2F6BDB] origin-top"
              animate={{ scaleY: prefersReduced ? 1 : Math.max(0.08, progress) }}
              transition={{ duration: 0.55, ease: MOTION_EASE }}
              style={{ height: "calc(100% - 8px)" }}
            />

            <ol className="space-y-5">
              {steps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        triggerRefs.current[idx]?.scrollIntoView({
                          behavior: prefersReduced ? "auto" : "smooth",
                          block: "center",
                        });
                      }}
                      className={cn(
                        "group flex items-baseline gap-4 text-left w-full transition-colors duration-300 cursor-pointer",
                        isActive ? "text-[#0B1730]" : "text-[#4A5668]/70 hover:text-[#0B1730]"
                      )}
                    >
                      <span
                        className={cn(
                          "font-display text-xs tracking-[0.1em] tabular-nums transition-colors",
                          isActive ? "text-[#2F6BDB]" : "text-[#4A5668]/60"
                        )}
                      >
                        {step.number}
                      </span>
                      <span className="font-display text-xl font-medium tracking-[-0.02em]">
                        {step.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {footnote && (
            <p className="mt-10 text-sm text-[#4A5668] max-w-sm leading-relaxed">
              {footnote}
            </p>
          )}
        </div>

        {/* Right Scroll Track + Sticky Preview Panel */}
        <div className="lg:col-span-7 relative">
          <div className="lg:sticky lg:top-28 mb-8 z-10">
            <div className="glass-panel-strong rounded-[28px] p-10 min-h-[290px] flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#DCE8FF]/55 blur-3xl"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={steps[activeIndex]?.id}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, y: 22, scale: 0.98, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: -16, scale: 0.985, filter: "blur(3px)" }
                  }
                  transition={{ duration: 0.48, ease: MOTION_EASE }}
                  className="relative z-10"
                >
                  <div className="flex items-center justify-between gap-4 mb-8">
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#2F6BDB]">
                      Step {steps[activeIndex]?.number}
                      <span className="text-[#4A5668]/40">/</span>
                      <span className="text-[#4A5668]">{String(steps.length).padStart(2, "0")}</span>
                    </span>
                    {steps[activeIndex]?.icon && (
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF1F5] text-[#0B1730] border border-[#E2E6EC]">
                        {steps[activeIndex]?.icon}
                      </div>
                    )}
                  </div>
                  <h3 className="font-display text-4xl font-medium tracking-[-0.03em] text-[#0B1730] mb-4">
                    {steps[activeIndex]?.title}
                  </h3>
                  <p className="text-lg text-[#4A5668] leading-relaxed max-w-xl">
                    {steps[activeIndex]?.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="relative z-10 mt-10 pt-6 border-t border-[#E2E6EC] flex items-center gap-3">
                {steps.map((s, idx) => (
                  <div
                    key={s.id}
                    className={cn(
                      "h-1 rounded-full transition-all duration-500",
                      idx <= activeIndex ? "bg-[#2F6BDB] flex-[2]" : "bg-[#E2E6EC] flex-1"
                    )}
                  />
                ))}
              </div>
            </div>

            {mediaSlot && <div className="mt-6">{mediaSlot}</div>}
          </div>

          {/* Invisible scroll-driving spacer anchors matching each step */}
          <div className="pointer-events-none select-none -mt-[260px]" aria-hidden="true">
            {steps.map((step, idx) => (
              <div
                key={step.id}
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                className="h-[260px]"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Layout */}
      <div className="lg:hidden">
        {eyebrow && (
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-3">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-[clamp(2rem,6vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0B1730] mb-8">
          {heading}
        </h2>
        <div className="space-y-4">
          {steps.map((step) => (
            <div
              key={step.id}
              className="card-surface rounded-[24px] p-6"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#2F6BDB] tabular-nums">
                  {step.number}
                </span>
                {step.icon && (
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF1F5] text-[#0B1730] border border-[#E2E6EC]">
                    {step.icon}
                  </div>
                )}
              </div>
              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0B1730] mb-2">
                {step.title}
              </h3>
              <p className="text-[15.5px] text-[#4A5668] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
        {footnote && (
          <p className="mt-6 text-sm text-[#4A5668] leading-relaxed">
            {footnote}
          </p>
        )}
      </div>
    </div>
  );
}
