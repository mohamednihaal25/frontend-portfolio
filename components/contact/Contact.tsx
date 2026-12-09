"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactInfo } from "./ContactInfo";
import { ContactForm } from "./ContactForm";
import { fadeLeft, fadeRight } from "@/lib/animations";

export function Contact() {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Section id="contact" alt>
      <SectionHeading label="Get in Touch" />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        className="mt-4 text-sm text-neutral-500 dark:text-neutral-400"
      >
        Open to frontend roles, internships, and freelance projects.
      </motion.p>

      <div ref={ref} className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
        {/* Left slides in from left */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.1 }}
        >
          <ContactInfo />
        </motion.div>

        {/* Right slides in from right */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.25 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </Section>
  );
}
