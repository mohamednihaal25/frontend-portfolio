import type { Variants } from "framer-motion";

// ─── Easing presets ───────────────────────────────────────────────────────────
export const EASE_OUT_EXPO  = [0.16, 1, 0.3, 1]    as [number, number, number, number];
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1]    as [number, number, number, number];
export const EASE_IN_OUT    = [0.76, 0, 0.24, 1]   as [number, number, number, number];
export const EASE_SPRING    = { type: "spring" as const, stiffness: 300, damping: 28 };

// ─── Fade variants ────────────────────────────────────────────────────────────
export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const fadeDown: Variants = {
  hidden:  { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export const fadeLeft: Variants = {
  hidden:  { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const fadeRight: Variants = {
  hidden:  { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// ─── Scale variants ───────────────────────────────────────────────────────────
export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: "easeOut" } },
};

export const scaleUp: Variants = {
  hidden:  { opacity: 0, scale: 0.92, y: 20 },
  visible: { opacity: 1, scale: 1,    y: 0,  transition: { duration: 0.6, ease: "easeOut" } },
};

// ─── Text reveal (word by word with clip) ─────────────────────────────────────
export const wordContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0 } },
};

export const wordReveal: Variants = {
  hidden:  { y: "110%", opacity: 0, skewY: 3 },
  visible: {
    y: "0%",
    opacity: 1,
    skewY: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

// ─── Stagger containers ───────────────────────────────────────────────────────
export const stagger = (staggerChildren = 0.1, delayChildren = 0.05): Variants => ({
  hidden:  {},
  visible: { transition: { staggerChildren, delayChildren } },
});

export const staggerFast  = stagger(0.06, 0.05);
export const staggerSlow  = stagger(0.15, 0.1);

// ─── Page curtain reveal ──────────────────────────────────────────────────────
export const curtainVariants: Variants = {
  initial: { scaleY: 1, originY: 0 },
  animate: {
    scaleY: 0,
    transition: { duration: 0.9, ease: "easeInOut", delay: 0.1 },
  },
};

// ─── Hover presets (use in whileHover) ───────────────────────────────────────
export const hoverScale  = { scale: 1.05, transition: { duration: 0.2 } };
export const hoverLift   = { y: -4,       transition: { duration: 0.2 } };
export const hoverGlow   = { scale: 1.03, transition: { duration: 0.2 } };

// ─── Floating orb animation ───────────────────────────────────────────────────
export function floatKeyframes(y = 24, x = 0, duration = 8) {
  return {
    animate: {
      y:    [0, -y,  0],
      x:    [0, x,   0],
      transition: {
        duration,
        repeat:     Infinity,
        repeatType: "mirror" as const,
        ease:       "easeInOut",
      },
    },
  };
}

// ─── Scroll progress line ─────────────────────────────────────────────────────
export const progressBar = {
  initial: { scaleX: 0, originX: 0 },
};
