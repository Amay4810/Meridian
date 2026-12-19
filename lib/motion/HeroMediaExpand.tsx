"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

interface HeroMediaExpandProps {
  header: ReactNode;
  media: ReactNode;
  className?: string;
}

/**
 * Apple-style scrubbed hero:
 * Headline gently scales & fades as the rounded inset media card expands toward full-bleed.
 */
export function HeroMediaExpand({ header, media, className }: HeroMediaExpandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaInnerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      if (headerRef.current) {
        gsap.to(headerRef.current, {
          scale: 0.94,
          y: -44,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "54% top",
            scrub: 0.7,
          },
        });
      }

      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { scale: 0.89, y: 28, borderRadius: "36px" },
          {
            scale: 1,
            y: 0,
            borderRadius: "20px",
            ease: "none",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 95%",
              end: "top 22%",
              scrub: 0.75,
            },
          }
        );
      }

      if (mediaInnerRef.current) {
        gsap.fromTo(
          mediaInnerRef.current,
          { scale: 1.09 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.85,
            },
          }
        );
      }
    });

    mm.add("(max-width: 767px)", () => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { scale: 0.94, borderRadius: "28px" },
          {
            scale: 1,
            borderRadius: "20px",
            ease: "none",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 92%",
              end: "top 35%",
              scrub: 0.7,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [prefersReduced]);

  return (
    <section ref={sectionRef} className={className}>
      <div ref={headerRef} className="will-change-transform">
        {header}
      </div>
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 mt-8 md:mt-10">
        <div
          ref={frameRef}
          className="relative overflow-hidden rounded-[24px] md:rounded-[32px] border border-[#E2E6EC] bg-[#EEF1F5] shadow-[0_28px_80px_-34px_rgba(11,23,48,0.2)] will-change-transform"
        >
          <div ref={mediaInnerRef} className="w-full h-full will-change-transform">
            {media}
          </div>
        </div>
      </div>
    </section>
  );
}
