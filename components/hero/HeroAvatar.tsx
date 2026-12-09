"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
} from "react-icons/si";

// ── Floating chip helper ─────────────────────────────────────────────────────
interface ChipProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

function FloatingChip({ children, className, delay = 0 }: ChipProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={cn(
        "absolute flex items-center gap-2 rounded-xl",
        "border border-white/60 bg-white/90 px-3 py-2 shadow-lg shadow-black/5",
        "backdrop-blur-md dark:border-white/10 dark:bg-neutral-900/90",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

// ── Main avatar ──────────────────────────────────────────────────────────────
export function HeroAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, x: 40 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex items-center justify-center"
    >
      {/* ── Outer glow ring ── */}
      <div className="absolute h-[320px] w-[320px] rounded-full bg-brand-500/10 blur-3xl dark:bg-brand-500/15" />

      {/* ── Rotating gradient border ── */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute h-[290px] w-[290px] rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 60%, oklch(55% 0.22 260) 80%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Static ring border ── */}
      <div className="absolute h-[285px] w-[285px] rounded-full border border-neutral-200/60 dark:border-neutral-700/60" />

      {/* ── Avatar circle ── */}
      <div
        className={cn(
          "relative z-10 flex h-[268px] w-[268px] items-center justify-center overflow-hidden rounded-full",
          "bg-gradient-to-br from-neutral-100 to-neutral-200",
          "dark:from-neutral-800 dark:to-neutral-900"
        )}
      >
        {<Image
  src="/images/profile.jpg"
  alt="Mohamed Nihaal F"
  fill
  sizes="268px"
  priority
  className="object-cover object-top scale-[1.2] transform"
 />}
        <div className="flex flex-col items-center gap-2 select-none">
          <span className="font-display text-5xl font-bold tracking-tight text-neutral-300 dark:text-neutral-600">
            YN
          </span>
          <span className="text-xs text-neutral-400 dark:text-neutral-600">
            your photo here
          </span>
        </div>
      </div>

      {/* ── Floating chip — tech stack (top-right) ── */}
      <FloatingChip
        delay={0.7}
        className="-right-14 top-4 md:-right-35 md:top-6"
      >
        <div className="flex items-center gap-1.5">
          <SiReact size={13} className="text-sky-500" aria-hidden="true" />
          <SiNextdotjs size={13} className="text-neutral-800 dark:text-neutral-200" aria-hidden="true" />
          <SiTypescript size={13} className="text-blue-600" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
        React • Next • TS
        </span>
      </FloatingChip>

      {/* ── Floating chip — experience (bottom-left) ── */}
      <FloatingChip
        delay={0.85}
        className="-bottom-4 -left-60 md:-bottom-2 md:-left-20"
      >
        <span className="text-base" aria-hidden="true">⚡</span>
        <div className="flex flex-col leading-none">
          <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
            MCA Graduate
          </span>
          <span className="text-[10px] text-neutral-400">
            Software Developer
          </span>
        </div>
      </FloatingChip>

      {/* ── Floating chip — projects shipped (bottom-right) ── */}
      <FloatingChip
        delay={1.0}
        className="-bottom-6 right-0 md:-bottom-4 md:-right-6"
      >
        <span className="text-base" aria-hidden="true">🚀</span>
        <div className="flex flex-col leading-none">
          <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
            3+ Projects
          </span>
          <span className="text-[10px] text-neutral-400">
            
          </span>
        </div>
      </FloatingChip>
    </motion.div>
  );
}
