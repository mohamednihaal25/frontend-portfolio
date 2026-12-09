"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label:      string;
  className?: string;
}

const container: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const lineReveal: Variants = {
  hidden:  { y: "110%", opacity: 0 },
  visible: {
    y:       "0%",
    opacity: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const barReveal: Variants = {
  hidden:  { scaleX: 0, opacity: 0 },
  visible: {
    scaleX:  1,
    opacity: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: 0.15 },
  },
};

export function SectionHeading({ label, className }: SectionHeadingProps) {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={cn("flex flex-col gap-3", className)}
    >
      {/* Eyebrow tag */}
      <div className="overflow-hidden">
        <motion.p
          variants={lineReveal}
          className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500"
        >
          {label}
        </motion.p>
      </div>

      {/* Heading with clip reveal */}
      <div className="overflow-hidden">
        <motion.h2
          variants={lineReveal}
          className="font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 md:text-4xl"
        >
          {label}
        </motion.h2>
      </div>

      {/* Animated accent bar */}
      <motion.span
        variants={barReveal}
        style={{ originX: 0 }}
        className="h-[3px] w-12 rounded-full bg-brand-500"
        aria-hidden="true"
      />
    </motion.div>
  );
}
