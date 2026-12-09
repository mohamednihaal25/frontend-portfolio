"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children:  React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?:    number;
  once?:     boolean;
  margin?: `${number}px` | `${number}%`;
}

const defaultVariants: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

export function AnimatedSection({
  children,
  className,
  variants = defaultVariants,
  delay = 0,
  once  = true,
  margin = "-80px",
}: AnimatedSectionProps) {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin });

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
