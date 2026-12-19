"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER, VIEWPORT_ONCE } from "./tokens";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 36,
  duration = MOTION_DURATION.reveal,
  className,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  mountImmediate?: boolean;
}

/**
 * Masked slide-up headline line reveal. Used for hero & major section titles.
 */
export function MaskedLine({
  children,
  delay = 0,
  duration = MOTION_DURATION.hero,
  className,
  mountImmediate = false,
}: MaskedLineProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className ?? ""}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className={`block ${className ?? ""}`}
        initial={{ y: "108%", opacity: 0, filter: "blur(6px)" }}
        animate={
          mountImmediate ? { y: "0%", opacity: 1, filter: "blur(0px)" } : undefined
        }
        whileInView={
          mountImmediate ? undefined : { y: "0%", opacity: 1, filter: "blur(0px)" }
        }
        viewport={mountImmediate ? undefined : VIEWPORT_ONCE}
        transition={{ duration, delay, ease: MOTION_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGroup({
  children,
  className,
  stagger = MOTION_STAGGER,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 34, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
