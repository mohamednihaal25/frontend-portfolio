"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { ABOUT_CONTENT } from "@/constants";
import { cn } from "@/lib/utils";

const STATS = [
  { value: "3+",  label: "Projects Built"   },
  { value: "MCA", label: "Graduate"         },
  { value: "2+",  label: "Certifications"   },
  { value: "∞",   label: "Passion for Code" },
];

const container: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.9, y: 16 },
  visible: { opacity: 1, scale: 1,   y: 0,  transition: { duration: 0.5, ease: "easeOut" } },
};

export function AboutSummary() {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-2 lg:items-start">

      
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="flex flex-col gap-5"
      >
        {ABOUT_CONTENT.paragraphs.map((paragraph, i) => (
          <motion.p
            key={i}
            variants={fadeUp}
            className="text-base leading-relaxed text-white"
          >
            {paragraph}
          </motion.p>
        ))}
      </motion.div>

      {/* Right — stat cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-2 gap-4"
      >
        {STATS.map(({ value, label }) => (
          <motion.div
            key={label}
            variants={scaleIn}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={cn(
              "flex flex-col gap-1 rounded-2xl border p-5 transition-[border-color,box-shadow] duration-300",
              "bg-white border-neutral-200 shadow-sm hover:shadow-md hover:border-brand-200",
              "dark:bg-neutral-900/60 dark:border-neutral-800 dark:hover:border-brand-700"
            )}
          >
            <span className="font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
              {value}
            </span>
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {label}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
