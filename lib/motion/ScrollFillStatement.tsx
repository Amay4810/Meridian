"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

interface ScrollFillStatementProps {
  text: string;
  className?: string;
}

/**
 * Large editorial statement whose words darken smoothly from light grey
 * to midnight navy (#0B1730) as the visitor scrolls through it.
 */
export function ScrollFillStatement({ text, className }: ScrollFillStatementProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const words = containerRef.current?.querySelectorAll("[data-word]");
      if (!words || words.length === 0) return;

      gsap.fromTo(
        words,
        { opacity: 0.2, y: 5, color: "#8E9BAE" },
        {
          opacity: 1,
          y: 0,
          color: "#0B1730",
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 84%",
            end: "bottom 50%",
            scrub: 0.65,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          data-word=""
          style={prefersReduced ? { opacity: 1 } : undefined}
          className="inline-block mr-[0.26em] text-[#0B1730]"
        >
          {word}
        </span>
      ))}
    </p>
  );
}
