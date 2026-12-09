"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import {
  FiZap,
  FiEye,
  FiCode,
  FiUsers,
  FiTrendingUp,
  FiShield,
} from "react-icons/fi";
import { cn } from "@/lib/utils";

interface Strength {
  Icon:        React.ElementType;
  label:       string;
  description: string;
  color:       string;
  bg:          string;
}

const STRENGTHS: Strength[] = [
  {
    Icon:        FiZap,
    label:       "Performance",
    description: "Obsessed with Core Web Vitals and runtime speed.",
    color:       "text-amber-500",
    bg:          "bg-amber-50 dark:bg-amber-950/30",
  },
  {
    Icon:        FiEye,
    label:       "Design Eye",
    description: "Bridging the gap between design and engineering.",
    color:       "text-violet-500",
    bg:          "bg-violet-50 dark:bg-violet-950/30",
  },
  {
    Icon:        FiCode,
    label:       "Clean Code",
    description: "Readable, scalable, and well-documented systems.",
    color:       "text-brand-500",
    bg:          "bg-brand-50 dark:bg-brand-950/30",
  },
  {
    Icon:        FiShield,
    label:       "Accessibility",
    description: "WCAG-compliant UIs that work for everyone.",
    color:       "text-emerald-500",
    bg:          "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    Icon:        FiUsers,
    label:       "Collaboration",
    description: "Thrives in cross-functional, async-first teams.",
    color:       "text-sky-500",
    bg:          "bg-sky-50 dark:bg-sky-950/30",
  },
  {
    Icon:        FiTrendingUp,
    label:       "Problem Solving",
    description: "Breaks complex problems into elegant solutions.",
    color:       "text-rose-500",
    bg:          "bg-rose-50 dark:bg-rose-950/30",
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const cardVariant: Variants = {
  hidden:  { opacity: 0, scale: 0.92, y: 16 },
  visible: { opacity: 1, scale: 1,    y: 0,  transition: { duration: 0.45, ease: "easeOut" } },
};

export function AboutStrengths() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
        Strengths
      </p>

      <motion.ul
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-2 gap-3"
        role="list"
      >
        {STRENGTHS.map(({ Icon, label, description, color, bg }) => (
          <motion.li
            key={label}
            variants={cardVariant}
            className={cn(
              "group flex flex-col gap-2 rounded-2xl border border-neutral-200 bg-white p-4",
              "shadow-sm transition-all duration-200",
              "hover:-translate-y-0.5 hover:shadow-md",
              "dark:border-neutral-800 dark:bg-neutral-900/60"
            )}
          >
            {/* Icon */}
            <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", bg)}>
              <Icon size={15} className={color} aria-hidden="true" />
            </div>

            {/* Label */}
            <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
              {label}
            </p>

            {/* Description */}
            <p className="text-[11px] leading-relaxed text-neutral-400 dark:text-neutral-500">
              {description}
            </p>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
