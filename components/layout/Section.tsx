"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  id:         string;
  className?: string;
  children:   React.ReactNode;
  alt?:       boolean;
}

export function Section({ id, className, children, alt = false }: SectionProps) {
  const ref      = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn("section-padding relative bg-transparent", className)}
    >
      <div className="container-max">{children}</div>
    </motion.section>
  );
}
