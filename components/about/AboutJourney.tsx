"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { FiBriefcase, FiCode } from "react-icons/fi";
import { cn } from "@/lib/utils";

type JourneyType = "work" | "freelance";

interface JourneyItem {
  period:      string;
  title:       string;
  company:     string;
  description: string;
  type:        JourneyType;
  tags:        string[];
}

const JOURNEY: JourneyItem[] = [
  {
    period:      "2024 — Present",
    title:       "Senior Frontend Engineer",
    company:     "Company Name",
    description:
      "Leading frontend architecture for a SaaS platform. Established a component design system, improved Core Web Vitals by 40%, and mentored a team of four engineers.",
    type:        "work",
    tags:        ["Next.js", "TypeScript", "Design Systems"],
  },
  {
    period:      "2022 — 2024",
    title:       "Frontend Engineer",
    company:     "Another Company",
    description:
      "Shipped multiple product features across web and mobile web. Collaborated closely with designers and backend engineers to deliver pixel-perfect, accessible UIs.",
    type:        "work",
    tags:        ["React", "Tailwind CSS", "REST APIs"],
  },
  {
    period:      "2021 — 2022",
    title:       "Freelance Developer",
    company:     "Self-employed",
    description:
      "Delivered end-to-end web projects for clients across e-commerce, SaaS, and media. Managed requirements, design, and deployment independently.",
    type:        "freelance",
    tags:        ["React", "Node.js", "Figma"],
  },
  {
    period:      "2019 — 2021",
    title:       "Junior Web Developer",
    company:     "Startup Name",
    description:
      "Started my professional journey building internal tools and customer-facing dashboards. Gained deep experience in responsive design and cross-browser compatibility.",
    type:        "work",
    tags:        ["JavaScript", "CSS", "HTML"],
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cardVariant: Variants = {
  hidden:  { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const ICON_MAP: Record<JourneyType, React.ElementType> = {
  work:       FiBriefcase,
  freelance:  FiCode,
};

export function AboutJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <p className="mb-6 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
        Journey
      </p>

      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative flex flex-col gap-0"
      >
        {/* Vertical line */}
        <div
          aria-hidden="true"
          className="absolute top-2 left-[17px] bottom-2 w-px bg-neutral-200 dark:bg-neutral-800"
        />

        {JOURNEY.map((item, index) => {
          const Icon = ICON_MAP[item.type];
          const isLast = index === JOURNEY.length - 1;

          return (
            <motion.div
              key={index}
              variants={cardVariant}
              className={cn("relative flex gap-5", !isLast && "pb-8")}
            >
              {/* Dot + icon */}
              <div className="relative z-10 flex-shrink-0">
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full",
                    "border-2 border-white bg-white shadow-sm",
                    "dark:border-neutral-900 dark:bg-neutral-900",
                    item.type === "work"
                      ? "ring-2 ring-brand-400 dark:ring-brand-600"
                      : "ring-2 ring-violet-400 dark:ring-violet-600"
                  )}
                >
                  <Icon
                    size={15}
                    className={
                      item.type === "work"
                        ? "text-brand-500"
                        : "text-violet-500"
                    }
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Card */}
              <div
                className={cn(
                  "flex-1 rounded-2xl border border-neutral-200 bg-white p-5",
                  "shadow-sm transition-shadow hover:shadow-md",
                  "dark:border-neutral-800 dark:bg-neutral-900/60"
                )}
              >
                {/* Period */}
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                  {item.period}
                </p>

                {/* Title + company */}
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-brand-500 dark:text-brand-400">
                  {item.company}
                </p>

                {/* Description */}
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {item.description}
                </p>

                {/* Tags */}
                <ul className="mt-3 flex flex-wrap gap-1.5" role="list">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                        "bg-neutral-100 text-neutral-600",
                        "dark:bg-neutral-800 dark:text-neutral-400"
                      )}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
