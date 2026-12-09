"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import type { SkillItem } from "./skillsData";

interface SkillCardProps {
  skill: SkillItem;
  index: number;
}

const cardVariant: Variants = {
  hidden:  { opacity: 0, y: 20, scale: 0.96 },
  visible: { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

// Label based on proficiency range
function getProficiencyLabel(n: number): string {
  if (n >= 90) return "Expert";
  if (n >= 80) return "Advanced";
  if (n >= 65) return "Proficient";
  return "Familiar";
}

function getProficiencyRingColor(n: number): string {
  if (n >= 90) return "text-emerald-500";
  if (n >= 80) return "text-brand-500";
  if (n >= 65) return "text-amber-500";
  return "text-neutral-400";
}

export function SkillCard({ skill, index }: SkillCardProps) {
  const ref  = useRef<HTMLLIElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const isInView    = useInView(ref,    { once: true, margin: "-40px" });
  const isBarInView = useInView(barRef, { once: true, margin: "-20px" });

  const Icon  = skill.icon;
  const label = getProficiencyLabel(skill.proficiency);
  const ringColor = getProficiencyRingColor(skill.proficiency);

  return (
    <motion.li
      ref={ref}
      variants={cardVariant}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={index}
      className={cn(
        "group relative flex flex-col gap-3 rounded-2xl p-4",
        "border border-neutral-200 bg-white",
        "shadow-sm transition-all duration-250",
        "hover:-translate-y-1 hover:border-brand-300 hover:shadow-md hover:shadow-brand-500/10",
        "dark:border-neutral-800 dark:bg-neutral-900/60",
        "dark:hover:border-brand-700 dark:hover:shadow-brand-500/10"
      )}
      role="listitem"
    >
      {/* Top row — icon + proficiency label */}
      <div className="flex items-start justify-between">
        {/* Icon container */}
        <div className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl",
          "border border-neutral-100 bg-neutral-50",
          "transition-colors duration-200",
          "group-hover:border-brand-100 group-hover:bg-brand-50",
          "dark:border-neutral-800 dark:bg-neutral-800/60",
          "dark:group-hover:border-brand-900 dark:group-hover:bg-brand-950/30",
        )}>
          <Icon
            size={20}
            className={cn(skill.iconColor, "transition-transform duration-200 group-hover:scale-110")}
            aria-hidden="true"
          />
        </div>

        {/* Proficiency badge */}
        <span className={cn(
          "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
          "bg-neutral-100 dark:bg-neutral-800",
          ringColor,
        )}>
          {label}
        </span>
      </div>

      {/* Skill name */}
      <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
        {skill.name}
      </p>

      {/* Progress bar */}
      <div ref={barRef} className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
            <motion.div
              initial={{ width: 0 }}
              animate={isBarInView ? { width: `${skill.proficiency}%` } : { width: 0 }}
              transition={{ duration: 1, delay: index * 0.04, ease: "easeOut" }}
              className={cn(
                "h-full rounded-full",
                skill.proficiency >= 90 ? "bg-linear-to-r from-emerald-400 to-emerald-500" :
                skill.proficiency >= 80 ? "bg-linear-to-r from-brand-400 to-brand-500"    :
                skill.proficiency >= 65 ? "bg-linear-to-r from-amber-400 to-amber-500"    :
                                          "bg-linear-to-r from-neutral-300 to-neutral-400"
              )}
              aria-label={`${skill.name} proficiency: ${skill.proficiency}%`}
            />
          </div>
          <span className="ml-2.5 text-[10px] font-semibold tabular-nums text-neutral-400">
            {skill.proficiency}%
          </span>
        </div>
      </div>
    </motion.li>
  );
}
