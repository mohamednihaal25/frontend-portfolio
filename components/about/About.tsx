"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AboutSummary } from "./AboutSummary";
import { fadeUp, stagger } from "@/lib/animations";

export function About() {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Section id="about" alt>
      <SectionHeading label="About Me" />

      <motion.div
        ref={ref}
        variants={stagger(0.18, 0.1)}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mt-12 flex flex-col gap-16"
      >
        <motion.div variants={fadeUp}>
          <AboutSummary />
        </motion.div>
      </motion.div>
    </Section>
  );
}
