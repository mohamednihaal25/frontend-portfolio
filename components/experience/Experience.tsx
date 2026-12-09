"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { FiBriefcase, FiBookOpen, FiAward, FiZap } from "react-icons/fi";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceInternships }  from "./ExperienceInternships";
import { ExperienceCertificates } from "./ExperienceCertificates";
import { AboutEducation }         from "@/components/about/AboutEducation";
import { AboutStrengths }         from "@/components/about/AboutStrengths";
import { cn } from "@/lib/utils";

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.05 } },
};

interface SubHeadingProps {
  icon:     React.ElementType;
  label:    string;
  color:    string;
  bg:       string;
}

function SubHeading({ icon: Icon, label, color, bg }: SubHeadingProps) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", bg)}>
        <Icon size={17} className={color} aria-hidden="true" />
      </div>
      <h3 className={cn("font-display text-xl font-bold", color)}>{label}</h3>
      <div className="flex-1 border-t border-neutral-800" aria-hidden="true" />
    </div>
  );
}

export function Experience() {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Section id="experience">
      <SectionHeading label="Experience & Journey" />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        className="mt-4 text-sm text-neutral-500"
      >
        My training, education, credentials and strengths.
      </motion.p>

      <motion.div
        ref={ref}
        variants={stagger}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mt-12 flex flex-col gap-20"
      >
        {/* 1. Internship & Training */}
        <motion.div variants={fadeUp}>
          <SubHeading
            icon={FiBriefcase}
            label="Internship & Training"
            color="text-violet-400"
            bg="bg-violet-950/40"
          />
          <ExperienceInternships />
        </motion.div>

        <div className="-mt-8 h-px w-full bg-neutral-800" aria-hidden="true" />

        {/* 2. Education */}
        <motion.div variants={fadeUp} className="-mt-8">
          <SubHeading
            icon={FiBookOpen}
            label="Education"
            color="text-brand-400"
            bg="bg-brand-950/40"
          />
          <AboutEducation />
        </motion.div>

        <div className="-mt-8 h-px w-full bg-neutral-800" aria-hidden="true" />

        {/* 3. Certifications */}
        <motion.div variants={fadeUp} className="-mt-8">
          <SubHeading
            icon={FiAward}
            label="Certifications"
            color="text-emerald-400"
            bg="bg-emerald-950/40"
          />
          <ExperienceCertificates />
        </motion.div>

        <div className="-mt-8 h-px w-full bg-neutral-800" aria-hidden="true" />

        {/* 4. Strengths */}
        <motion.div variants={fadeUp} className="-mt-8">
          <SubHeading
            icon={FiZap}
            label="Strengths"
            color="text-amber-400"
            bg="bg-amber-950/40"
          />
          <AboutStrengths />
        </motion.div>
      </motion.div>
    </Section>
  );
}
