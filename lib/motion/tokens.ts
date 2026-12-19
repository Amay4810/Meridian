/**
 * Meridian Motion System — centralized timing, easing, and spring tokens.
 * Physical, slow, calm, Apple-product-page inspired motion.
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.42,
  page: 0.38,
  reveal: 0.85,
  hero: 0.78,
  image: 1.1,
} as const;

export const MOTION_STAGGER = 0.08;

export const MOTION_SPRING = {
  gentle: { type: "spring" as const, stiffness: 120, damping: 20, mass: 1 },
  snappy: { type: "spring" as const, stiffness: 220, damping: 26, mass: 0.8 },
  magnetic: { type: "spring" as const, stiffness: 150, damping: 18, mass: 0.5 },
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
};
