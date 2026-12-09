"use client";

import { motion } from "framer-motion";
import { FILTER_OPTIONS } from "./projectsData";
import { cn } from "@/lib/utils";

interface ProjectFilterProps {
  active:   string;
  onChange: (tag: string) => void;
  counts:   Record<string, number>;
}

export function ProjectFilter({ active, onChange, counts }: ProjectFilterProps) {
  return (
    <div
      className="mt-8 flex flex-wrap gap-2"
      role="group"
      aria-label="Filter projects by category"
    >
      {FILTER_OPTIONS.map((option: string) => {
        const isActive = active === option;
        const count    = counts[option] ?? 0;

        return (
          <button
            key={option}
            onClick={() => onChange(option)}
            aria-pressed={isActive}
            className={cn(
              "relative flex items-center gap-1.5 rounded-full px-4 py-1.5",
              "text-sm font-medium transition-colors duration-200",
              isActive
                ? "text-white"
                : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="project-filter-pill"
                className="absolute inset-0 rounded-full bg-brand-500"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{option}</span>
            <span className={cn(
              "relative z-10 flex h-4 min-w-4 items-center justify-center rounded-full px-1",
              "text-[10px] font-bold tabular-nums",
              isActive
                ? "bg-white/20 text-white"
                : "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400"
            )}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
