"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { HeroAvatar }                 from "./HeroAvatar";
import { HeroSocials }                from "./HeroSocials";
import { AvailableBadge, LocationBadge } from "./HeroBadge";
import { HERO_CONTENT, ABOUT_CONTENT } from "@/constants";
import { cn } from "@/lib/utils";

const HEADLINE_PARTS = {
  before: "Building ",
  accent: "modern web",
  after:  " experiences.",
};

const wordContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const wordItem: Variants = {
  hidden:  { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const location = ABOUT_CONTENT.facts.find((f) => f.label === "Location")?.value ?? "";

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-screen overflow-hidden bg-transparent"
    >
      <div className="container-max relative z-10 flex min-h-screen flex-col justify-center px-6 py-28 md:px-12 lg:px-24">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}
          <div className="flex flex-col gap-7">
            <div className="flex flex-wrap items-center gap-2">
              <AvailableBadge />
              <LocationBadge location={location} />
            </div>

            <motion.h1
              variants={wordContainer}
              initial="hidden"
              animate="visible"
              className="font-display text-[2.75rem] font-bold leading-[1.08] tracking-tight text-neutral-50 sm:text-5xl md:text-6xl lg:text-[3.75rem] xl:text-[4.25rem]"
              aria-label={HERO_CONTENT.headline}
            >
              {HEADLINE_PARTS.before.trim().split(" ").map((word, i) => (
                <motion.span key={`b-${i}`} variants={wordItem} className="mr-[0.22em] inline-block" aria-hidden="true">
                  {word}
                </motion.span>
              ))}
              <motion.span
                variants={wordItem}
                aria-hidden="true"
                className="mr-[0.22em] inline-block bg-linear-to-r from-brand-500 via-violet-500 to-brand-400 bg-clip-text text-transparent"
              >
                {HEADLINE_PARTS.accent}
              </motion.span>
              {HEADLINE_PARTS.after.trim().split(" ").map((word, i) => (
                <motion.span key={`a-${i}`} variants={wordItem} className="mr-[0.22em] inline-block last:mr-0" aria-hidden="true">
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.58, ease: "easeOut" }}
              className="max-w-lg text-lg leading-relaxed text-neutral-400"
            >
              {HERO_CONTENT.subheadline}
            </motion.p>

            <HeroSocials />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.88, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                href="#projects"
                className={cn(
                  "group inline-flex items-center gap-2 rounded-xl px-6 py-3",
                  "bg-brand-500 text-sm font-semibold text-white",
                  "shadow-lg shadow-brand-500/25 transition-all duration-200",
                  "hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-brand-500/40"
                )}
              >
                View Projects
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-6 py-3",
                  "border border-white/20 bg-white/10 backdrop-blur-sm",
                  "text-sm font-semibold text-neutral-200",
                  "transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400 hover:text-white"
                )}
              >
                Download Resume ↗
              </a>
            </motion.div>
          </div>

          {/* Right */}
          <div className="hidden lg:flex lg:justify-center lg:pr-8">
            <HeroAvatar />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          aria-hidden="true"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] font-medium uppercase tracking-widest text-neutral-600">scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-px rounded-full bg-linear-to-b from-neutral-600 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
