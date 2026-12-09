"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

// ── Word-level reveal with clip mask ─────────────────────────────────────────
const wordContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0 } },
};

const wordReveal: Variants = {
  hidden:  { y: "105%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

interface TextRevealProps {
  text:       string;
  as?:        "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  delay?:     number;
  once?:      boolean;
}

export function TextReveal({
  text,
  as: Tag = "p",
  className,
  delay = 0,
  once  = true,
}: TextRevealProps) {
  const ref      = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<HTMLElement>, { once, margin: "-60px" });
  const words    = text.split(" ");

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      variants={wordContainer}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{ transitionDelay: `${delay}s` }}
      aria-label={text}
    >
      <Tag className={cn("inline", className)} aria-hidden="true">
        {words.map((word, i) => (
          /* Clip container per word */
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <motion.span
              variants={wordReveal}
              className="inline-block"
            >
              {word}
              {i < words.length - 1 && "\u00A0"}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}

// ── Line-level reveal ─────────────────────────────────────────────────────────
const lineVariant: Variants = {
  hidden:  { y: "100%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

interface LineRevealProps {
  children:   React.ReactNode;
  className?: string;
  delay?:     number;
  once?:      boolean;
}

export function LineReveal({ children, className, delay = 0, once = true }: LineRevealProps) {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-40px" });

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        variants={lineVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
