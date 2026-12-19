"use client";

import { useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Provides smooth Lenis scrolling synchronized with GSAP's ticker & ScrollTrigger.
 * Automatically disabled when prefers-reduced-motion: reduce is active or on coarse touch pointers.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = mq.matches;
    setReducedMotion(isReduced);

    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    if (isReduced) {
      return () => {
        mq.removeEventListener("change", onChange);
      };
    }

    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) {
      // Preserve native touch inertia on mobile/tablets while keeping ScrollTrigger synced
      return () => {
        mq.removeEventListener("change", onChange);
      };
    }

    const lenis = new Lenis({
      duration: 1.2,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      mq.removeEventListener("change", onChange);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      {children}
    </MotionConfig>
  );
}
