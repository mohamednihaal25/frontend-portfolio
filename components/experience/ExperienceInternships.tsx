"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { FiBriefcase, FiCode, FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { INTERNSHIP_DATA, type InternshipItem } from "./experienceData";

const container: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const cardVariant: Variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const bulletContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};

const bulletVariant: Variants = {
  hidden:  { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const TYPE_ICON: Record<string, React.ElementType> = {
  "Training cum Internship": FiBriefcase,
  "Design Training":         FiCode,
};

const TYPE_STYLE: Record<string, { color: string; bg: string }> = {
  "Training cum Internship": {
    color: "text-violet-600 dark:text-violet-400",
    bg:    "bg-violet-50 dark:bg-violet-950/40",
  },
  "Design Training": {
    color: "text-amber-600 dark:text-amber-400",
    bg:    "bg-amber-50 dark:bg-amber-950/40",
  },
};

function InternshipCard({ item }: { item: InternshipItem }) {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon     = TYPE_ICON[item.type] ?? FiBriefcase;
  const style    = TYPE_STYLE[item.type] ?? { color: "text-brand-500", bg: "bg-brand-50 dark:bg-brand-950/40" };

  return (
    <motion.div
      ref={ref}
      variants={cardVariant}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={cn(
        "flex flex-col gap-5 rounded-2xl border p-6 transition-shadow hover:shadow-md",
        "bg-white border-neutral-200 shadow-sm",
        "dark:bg-neutral-900/60 dark:border-neutral-800"
      )}
    >
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", style.bg)}>
          <Icon size={20} className={style.color} aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest", style.bg, style.color)}>
              {item.type}
            </span>
            <span className="text-[11px] text-neutral-400">{item.period}</span>
          </div>
          <h4 className="mt-1.5 font-display text-lg font-bold text-neutral-900 dark:text-neutral-100">
            {item.role}
          </h4>
          <p className="text-sm font-semibold text-brand-500 dark:text-brand-400">{item.company}</p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        {item.description}
      </p>

      {/* Bullets */}
      <motion.ul
        variants={bulletContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="flex flex-col gap-2.5"
        role="list"
      >
        {item.bullets.map((bullet: string, i: number) => (
          <motion.li key={i} variants={bulletVariant} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-950/60">
              <FiCheck size={10} className="text-brand-600 dark:text-brand-400" aria-hidden="true" />
            </span>
            <span className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{bullet}</span>
          </motion.li>
        ))}
      </motion.ul>

      {/* Tags */}
      <ul className="flex flex-wrap gap-2 border-t border-neutral-100 pt-4 dark:border-neutral-800" role="list">
        {item.tags.map((tag: string) => (
          <li key={tag} className={cn(
            "rounded-full px-3 py-1 text-[11px] font-medium",
            "bg-neutral-100 text-neutral-600",
            "dark:bg-neutral-800 dark:text-neutral-400"
          )}>
            {tag}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function ExperienceInternships() {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="grid gap-6 lg:grid-cols-2"
    >
      {INTERNSHIP_DATA.map((item: InternshipItem) => (
        <InternshipCard key={item.id} item={item} />
      ))}
    </motion.div>
  );
}
