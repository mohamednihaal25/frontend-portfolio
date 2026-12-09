"use client";

import { useScroll, motion, useSpring, useTransform } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Smooth spring-based progress
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping:   30,
    restDelta: 0.001,
  });

  // Colour shifts from brand → violet as you scroll
  const background = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "oklch(55% 0.22 260)",
      "oklch(55% 0.22 290)",
      "oklch(60% 0.20 310)",
    ]
  );

  return (
    <motion.div
      style={{ scaleX, background, originX: 0 }}
      className="fixed top-0 left-0 right-0 z-[100] h-[2px]"
      aria-hidden="true"
    />
  );
}
