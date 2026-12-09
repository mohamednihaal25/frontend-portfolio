"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiHeart, FiArrowUp } from "react-icons/fi";
import { BackToTop } from "./BackToTop";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About",      href: "#about"      },
  { label: "Skills",     href: "#skills"     },
  { label: "Projects",   href: "#projects"   },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact"    },
];

const SOCIAL_LINKS = [
  { label: "GitHub",   href: "https://github.com/mohamednihaal25",              Icon: FiGithub   },
  { label: "LinkedIn", href: "https://linkedin.com/in/mohamed-nihaal-36517835b", Icon: FiLinkedin },
  { label: "Email",    href: "mailto:mohamednihaal25@gmail.com",                 Icon: FiMail     },
];

const container: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer
        className={cn(
          /* Distinct from sections above — solid very dark surface with
             a faint top gradient, no grid showing through              */
          "relative overflow-hidden",
          "bg-[#07090e]",
          "border-t border-white/8"
        )}
        role="contentinfo"
      >
        {/* Subtle top glow line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent"
        />

        {/* Very subtle radial behind content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(99,102,241,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 md:px-12 lg:px-24">

          {/* Main body */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="py-14"
          >
            {/* Top row */}
            <motion.div
              variants={fadeUp}
              className="mb-10 flex flex-col items-center gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left"
            >
              <Link href="/" className="group flex items-center gap-3">
                <span className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl",
                  "bg-brand-500 text-sm font-bold text-white shadow-lg shadow-brand-500/30",
                  "transition-transform group-hover:scale-110"
                )}>
                  MN
                </span>
                <div className="text-left">
                  <p className="font-display text-base font-bold text-neutral-100">Mohamed Nihaal F</p>
                  <p className="text-xs text-neutral-500">Software Developer · MCA Graduate</p>
                </div>
              </Link>

              <div className="flex items-center gap-2 rounded-full border border-emerald-800/50 bg-emerald-950/30 px-4 py-2">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs font-semibold text-emerald-400">Open to opportunities</span>
              </div>
            </motion.div>

            <div className="mb-10 h-px bg-white/6" aria-hidden="true" />

            {/* 3 columns */}
            <div className="flex flex-col gap-10 md:flex-row md:justify-between">

              {/* Navigation */}
              <motion.div variants={fadeUp} className="flex flex-col gap-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Navigation</p>
                <ul className="flex flex-col gap-3" role="list">
                  {NAV_LINKS.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="group flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-brand-400"
                      >
                        <span className="h-px w-3 bg-neutral-700 transition-all group-hover:w-5 group-hover:bg-brand-500" aria-hidden="true" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <div className="hidden h-auto w-px self-stretch bg-white/6 md:block" aria-hidden="true" />

              {/* Contact */}
              <motion.div variants={fadeUp} className="flex flex-col gap-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Get in Touch</p>
                <div className="flex flex-col gap-3">
                  <a href="mailto:mohamednihaal25@gmail.com" className="flex items-center gap-2.5 text-sm text-neutral-400 transition-colors hover:text-brand-400">
                    <FiMail size={14} className="text-brand-500" aria-hidden="true" />
                    mohamednihaal25@gmail.com
                  </a>
                  <a href="tel:+971558096965" className="flex items-center gap-2.5 text-sm text-neutral-400 transition-colors hover:text-brand-400">
                    <span className="text-sm" aria-hidden="true">📞</span>
                    +971 55 809 6965
                  </a>
                  <span className="flex items-center gap-2.5 text-sm text-neutral-400">
                    <span className="text-sm" aria-hidden="true">📍</span>
                      Dubai, UAE
                  </span>
                </div>
              </motion.div>

              <div className="hidden h-auto w-px self-stretch bg-white/6 md:block" aria-hidden="true" />

              {/* Connect */}
              <motion.div variants={fadeUp} className="flex flex-col gap-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Connect</p>
                <ul className="flex flex-col gap-3" role="list">
                  {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-3 text-sm text-neutral-400 transition-colors hover:text-brand-400"
                      >
                        <span className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-lg",
                          "border border-white/8 bg-white/4",
                          "transition-all group-hover:border-brand-700 group-hover:bg-brand-950/30"
                        )}>
                          <Icon size={14} aria-hidden="true" />
                        </span>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="h-px w-full bg-white/6" aria-hidden="true" />

          {/* Bottom bar */}
          <div className="flex flex-col items-center gap-4 py-6 sm:flex-row sm:justify-between">
            <p className="text-xs text-neutral-600">
              © {year}{" "}
              <span className="text-neutral-400 font-semibold">Mohamed Nihaal F</span>
              . All rights reserved.
            </p>
            <div className="flex items-center gap-4">
             
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Back to top"
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg",
                  "border border-white/10 bg-white/4 text-neutral-400",
                  "transition-all hover:border-brand-600 hover:bg-brand-950/40 hover:text-brand-400"
                )}
              >
                <FiArrowUp size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

        </div>
      </footer>

      <BackToTop />
    </>
  );
}
