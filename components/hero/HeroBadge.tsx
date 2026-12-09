"use client";

import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import { cn } from "@/lib/utils";

// ── Available for Work badge ─────────────────────────────────────────────────
export function AvailableBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full",
        "border border-emerald-200 bg-emerald-50 px-3.5 py-1.5",
        "dark:border-emerald-800/60 dark:bg-emerald-950/40"
      )}
      aria-label="Currently available for work"
    >
      {/* Pulsing dot */}
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      <span className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
        Open to opportunities
      </span>
    </motion.div>
  );
}

// ── Location badge ───────────────────────────────────────────────────────────
interface LocationBadgeProps {
  location: string;
}

export function LocationBadge({ location }: LocationBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full",
        "border border-neutral-200 bg-white/80 px-3.5 py-1.5",
        "dark:border-neutral-700/60 dark:bg-neutral-900/60"
      )}
    >
      <FiMapPin
        size={11}
        className="text-neutral-400 dark:text-neutral-500"
        aria-hidden="true"
      />
      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
        {location}
      </span>
    </motion.div>
  );
}
