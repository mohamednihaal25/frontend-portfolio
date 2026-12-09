"use client";

import { motion, type Variants } from "framer-motion";
import { SOCIAL_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.7 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function HeroSocials() {
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="visible"
      className="flex items-center gap-3"
      role="list"
      aria-label="Social profiles"
    >
      {SOCIAL_LINKS.map(({ label, href, Icon }) => (
        <motion.li key={label} variants={item}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} profile`}
            className={cn(
              "group flex h-10 w-10 items-center justify-center rounded-xl",
              "border border-neutral-200 bg-white/70 backdrop-blur-sm",
              "text-neutral-500 transition-all duration-200",
              "hover:border-brand-400 hover:bg-brand-50 hover:text-brand-500 hover:shadow-sm hover:shadow-brand-500/10",
              "dark:border-neutral-700/80 dark:bg-neutral-900/60",
              "dark:hover:border-brand-600 dark:hover:bg-brand-950/40 dark:hover:text-brand-400"
            )}
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        </motion.li>
      ))}

      {/* Divider */}
      <li aria-hidden="true" className="mx-1 h-px w-8 bg-neutral-200 dark:bg-neutral-700" />

      {/* Subtle "find me on" label */}
      <li>
        <span className="text-xs text-neutral-400 dark:text-neutral-600">
          connect with me
        </span>
      </li>
    </motion.ul>
  );
}
