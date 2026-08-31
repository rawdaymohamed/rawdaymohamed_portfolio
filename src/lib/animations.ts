import type { Variants } from "motion/react";

export const revealViewport = {
  once: true,
  amount: 0.18,
} as const;

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, type: "spring", stiffness: 120, damping: 16 },
  },
};

export const cardHover = {
  y: -6,
  scale: 1.03,
  transition: { duration: 0.25, ease: "easeOut" },
} as const;

export const cardTap = {
  scale: 0.98,
} as const;

export const buttonHover = {
  y: -3,
  scale: 1.02,
  transition: { duration: 0.2, ease: "easeOut" },
} as const;

export const buttonTap = {
  scale: 0.97,
} as const;
