"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView, type Variants } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCategorySection } from "./SkillCategorySection";
import { SKILL_CATEGORIES } from "./skillsData";
import { fadeUp, scaleUp, stagger } from "@/lib/animations";
import { cn } from "@/lib/utils";

const ALL_TAB = "all";

const panelVariant: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export function Skills() {
  const [active, setActive] = useState<string>(ALL_TAB);
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const tabs = [
    { id: ALL_TAB, label: "All" },
    ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  ];

  const visibleCategories =
    active === ALL_TAB
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === active);

  const totalSkills = SKILL_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <Section id="skills">
      <SectionHeading label="Skills & Tools" />

      <div ref={ref}>
        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.1 }}
          className="mt-4 text-sm text-neutral-500 dark:text-neutral-400"
        >
          {totalSkills} skills across {SKILL_CATEGORIES.length} categories.
        </motion.p>

        {/* Filter tabs */}
        <motion.div
          variants={stagger(0.04, 0.2)}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
        >
          {tabs.map(({ id, label }) => {
            const isActive = active === id;
            const count    = id === ALL_TAB
              ? totalSkills
              : (SKILL_CATEGORIES.find((c) => c.id === id)?.items.length ?? 0);

            return (
              <motion.button
                key={id}
                variants={scaleUp}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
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
                    layoutId="skills-filter-pill"
                    className="absolute inset-0 rounded-full bg-brand-500"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
                <span className={cn(
                  "relative z-10 flex h-4 min-w-4 items-center justify-center rounded-full px-1",
                  "text-[10px] font-bold tabular-nums",
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400"
                )}>
                  {count}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Category panels */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={panelVariant}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            className="mt-10 flex flex-col gap-12"
          >
            {visibleCategories.map((category, i) => (
              <SkillCategorySection key={category.id} category={category} sectionIndex={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
