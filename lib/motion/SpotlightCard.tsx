"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_SPRING } from "./tokens";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
}

/**
 * Elevated light-theme card with subtle cursor-following pale-blue spotlight
 * and gentle 3D tilt (fine pointer + motion-enabled devices only).
 */
export function SpotlightCard({
  children,
  className,
  enableTilt = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const prefersReduced = useReducedMotion();

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: xPct, y: yPct, active: true });

    if (enableTilt) {
      const rotateY = ((xPct - 50) / 50) * 3.2;
      const rotateX = -((yPct - 50) / 50) * 2.6;
      setTilt({ rotateX, rotateY });
    }
  };

  const onLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    if (enableTilt) setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={prefersReduced ? undefined : { y: -5 }}
      animate={
        prefersReduced || !enableTilt
          ? undefined
          : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
      }
      transition={MOTION_SPRING.gentle}
      style={enableTilt ? { transformPerspective: 1000 } : undefined}
      className={cn(
        "relative overflow-hidden card-surface rounded-[28px] transition-shadow duration-500",
        "hover:shadow-[0_28px_68px_-26px_rgba(11,23,48,0.18)] hover:border-[#C5D2E4]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${spot.x}% ${spot.y}%, rgba(220, 232, 255, 0.72), rgba(47, 107, 219, 0.07) 40%, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
