"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface OrbConfig {
  size:      string;   // tailwind size class e.g. "h-96 w-96"
  position:  string;   // tailwind position classes
  color:     string;   // tailwind bg color
  duration:  number;
  delayY?:   number;
  moveX:     number[];
  moveY:     number[];
}

const DEFAULT_ORBS: OrbConfig[] = [
  {
    size:     "h-96 w-96",
    position: "-top-20 -left-20",
    color:    "bg-brand-400/15 dark:bg-brand-500/10",
    duration: 14,
    moveX:    [0, 30, -10, 0],
    moveY:    [0, -20, 10, 0],
  },
  {
    size:     "h-80 w-80",
    position: "top-1/3 -right-20",
    color:    "bg-violet-400/12 dark:bg-violet-500/8",
    duration: 18,
    moveX:    [0, -25, 10, 0],
    moveY:    [0, 20, -15, 0],
  },
  {
    size:     "h-64 w-64",
    position: "-bottom-10 left-1/3",
    color:    "bg-brand-300/10 dark:bg-brand-400/8",
    duration: 12,
    moveX:    [0, 15, -5, 0],
    moveY:    [0, -12, 8, 0],
  },
  {
    size:     "h-48 w-48",
    position: "top-2/3 left-1/4",
    color:    "bg-amber-300/8 dark:bg-amber-400/5",
    duration: 22,
    moveX:    [0, -10, 20, 0],
    moveY:    [0, 15, -8, 0],
  },
];

interface FloatingBackgroundProps {
  orbs?:      OrbConfig[];
  className?: string;
  grid?:      boolean;  // show subtle dot grid
}

export function FloatingBackground({
  orbs      = DEFAULT_ORBS,
  className,
  grid      = true,
}: FloatingBackgroundProps) {
  const shouldReduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {/* Dot grid */}
      {grid && (
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      )}

      {/* Orbs */}
      {!shouldReduce &&
        orbs.map((orb, i) => (
          <motion.div
            key={i}
            animate={{
              x:    orb.moveX,
              y:    orb.moveY,
            }}
            transition={{
              duration:   orb.duration,
              repeat:     Infinity,
              repeatType: "mirror",
              ease:       "easeInOut",
              delay:      i * 1.5,
            }}
            className={cn(
              "absolute rounded-full blur-3xl will-change-transform",
              orb.size,
              orb.position,
              orb.color
            )}
          />
        ))}

      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, transparent 60%, rgba(0,0,0,0.02) 100%)",
        }}
      />
    </div>
  );
}
