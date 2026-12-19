"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Subtle scrubbed parallax + scale-in (1.08 -> 1) inside a rounded overflow-hidden container.
 */
export function ParallaxImage({
  children,
  className,
  offset = 30,
}: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !wrapperRef.current || !innerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current,
        { y: -offset, scale: 1.1 },
        {
          y: offset,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.75,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [prefersReduced, offset]);

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "relative overflow-hidden rounded-[24px] md:rounded-[32px] border border-[#E2E6EC] bg-[#EEF1F5]",
        className
      )}
    >
      <div ref={innerRef} className="w-full h-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
