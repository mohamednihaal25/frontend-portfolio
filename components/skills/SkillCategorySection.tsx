"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { SkillCard } from "./SkillCard";
import type { SkillCategoryData } from "./skillsData";

interface SkillCategorySectionProps {
  category: SkillCategoryData;
  sectionIndex: number;
}

const sectionVariant: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const gridVariant: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

export function SkillCategorySection({ category, sectionIndex }: SkillCategorySectionProps) {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const Icon     = category.Icon;

  return (
    <motion.div
      ref={ref}
      variants={sectionVariant}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{ transitionDelay: `${sectionIndex * 0.05}s` }}
    >
      {/* Category header */}
      <div className="mb-5 flex items-center gap-3">
        <div className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg",
          category.bg,
        )}>
          <Icon size={15} className={category.color} aria-hidden="true" />
        </div>
        <h3 className={cn("font-display text-sm font-bold uppercase tracking-widest", category.color)}>
          {category.label}
        </h3>
        <div className="flex-1 border-t border-neutral-200 dark:border-neutral-800" aria-hidden="true" />
        <span className="text-xs text-neutral-400">
          {category.items.length} {category.items.length === 1 ? "skill" : "skills"}
        </span>
      </div>

      {/* Cards grid */}
      <motion.ul
        variants={gridVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4"
        role="list"
        aria-label={`${category.label} skills`}
      >
        {category.items.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </motion.ul>
    </motion.div>
  );
}
