"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { TIMELINE_DATA, TYPE_META, type TimelineItem } from "./experienceData";
import { FiExternalLink } from "react-icons/fi";

const container: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const itemVariant: Variants = {
  hidden:  { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function TimelineCard({ item, isLast }: { item: TimelineItem; isLast: boolean }) {
  const meta = TYPE_META[item.type];
  const Icon = meta.Icon;

  return (
    <div className={cn("relative flex gap-5", !isLast && "pb-10")}>
      {/* Dot */}
      <div className="relative z-10 shrink-0">
        <div className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full",
          "border-2 border-white dark:border-neutral-950",
          "ring-2 shadow-sm",
          meta.bg,
          meta.ring,
        )}>
          <Icon size={15} className={meta.color} aria-hidden="true" />
        </div>
      </div>

      {/* Card */}
      <div className={cn(
        "flex-1 rounded-2xl border border-neutral-200 bg-white p-5",
        "shadow-sm transition-shadow hover:shadow-md",
        "dark:border-neutral-800 dark:bg-neutral-900/60"
      )}>
        {/* Top row */}
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
          <span className={cn(
            "rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest",
            meta.bg, meta.color,
          )}>
            {meta.label}
          </span>
          <span className="text-[11px] font-medium text-neutral-400">
            {item.period}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-2 font-display text-base font-semibold text-neutral-900 dark:text-neutral-100">
          {item.title}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-brand-500 dark:text-brand-400">
          {item.org}
          {item.detail && (
            <span className="ml-2 text-neutral-400 font-normal">· {item.detail}</span>
          )}
        </p>

        {/* Description */}
        <p className="mt-2.5 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          {item.description}
        </p>

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5" role="list">
            {item.tags.map((tag: string) => (
              <li key={tag} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {/* Verify link */}
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-600 dark:hover:text-brand-400"
          >
            <FiExternalLink size={12} aria-hidden="true" />
            Verify Certificate
          </a>
        )}
      </div>
    </div>
  );
}

export function ExperienceTimeline() {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative"
      >
        {/* Vertical spine */}
        <div
          aria-hidden="true"
          className="absolute top-2 left-[17px] bottom-0 w-px bg-neutral-200 dark:bg-neutral-800"
        />

        {[...TIMELINE_DATA].reverse().map((item: TimelineItem, i: number) => (
          <motion.div key={item.id} variants={itemVariant}>
            <TimelineCard item={item} isLast={i === TIMELINE_DATA.length - 1} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
