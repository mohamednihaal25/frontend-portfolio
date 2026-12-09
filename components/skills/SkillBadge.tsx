"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/types";
import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  skill: Skill;
  delay?: number;
}

export function SkillBadge({ skill, delay = 0 }: SkillBadgeProps) {
  const Icon = skill.icon;

  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay }}
      className={cn(
        "flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5",
        "text-sm font-medium text-neutral-700 transition-colors",
        "hover:border-brand-300 hover:text-brand-600",
        "dark:border-neutral-800 dark:bg-[#13161e] dark:text-neutral-300",
        "dark:hover:border-brand-700 dark:hover:text-brand-400"
      )}
    >
      {Icon && <Icon className="text-base" aria-hidden="true" />}
      {skill.name}
    </motion.li>
  );
}
