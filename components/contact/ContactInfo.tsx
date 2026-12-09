"use client";

import { motion, type Variants } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiTwitter,
} from "react-icons/fi";
import { cn } from "@/lib/utils";

const container: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

interface InfoCardProps {
  icon:     React.ElementType;
  label:    string;
  value:    string;
  href:     string;
  iconBg:   string;
  iconColor:string;
}

function InfoCard({ icon: Icon, label, value, href, iconBg, iconColor }: InfoCardProps) {
  return (
    <motion.a
      variants={fadeUp}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={cn(
        "group flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-4",
        "shadow-sm transition-all duration-200",
        "hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md hover:shadow-brand-500/10",
        "dark:border-neutral-800 dark:bg-neutral-900/60",
        "dark:hover:border-brand-700"
      )}
    >
      <div className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
        iconBg,
      )}>
        <Icon size={18} className={iconColor} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
          {label}
        </p>
        <p className="mt-0.5 truncate text-sm font-semibold text-neutral-800 transition-colors group-hover:text-brand-500 dark:text-neutral-200">
          {value}
        </p>
      </div>
    </motion.a>
  );
}

const SOCIAL_LINKS = [
  { label: "GitHub",   href: "https://github.com/mohamednihaal25",                         Icon: FiGithub   },
  { label: "LinkedIn", href: "https://linkedin.com/in/mohamed-nihaal-36517835b",            Icon: FiLinkedin },
  { label: "Twitter",  href: "https://twitter.com/",                                        Icon: FiTwitter  },
];

export function ContactInfo() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="flex flex-col gap-6"
    >
      {/* Heading copy */}
      <motion.div variants={fadeUp} className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Available for opportunities
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold leading-snug text-neutral-900 dark:text-neutral-100">
          Let&apos;s build something{" "}
          <span className="inline-block bg-linear-to-r from-brand-500 to-violet-500 bg-clip-text pb-1 text-transparent">
            great together
          </span>
        </h3>

        <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          I&apos;m actively looking for frontend developer roles. Whether it&apos;s
          a full-time position, internship, or a project — reach out and let&apos;s talk.
        </p>
      </motion.div>

      {/* Contact cards */}
      <div className="flex flex-col gap-3">
        <InfoCard
          icon={FiMail}
          label="Email"
          value="mohamednihaal25@gmail.com"
          href="mailto:mohamednihaal25@gmail.com"
          iconBg="bg-brand-50 dark:bg-brand-950/40"
          iconColor="text-brand-500"
        />
        <InfoCard
          icon={FiPhone}
          label="Phone"
          value="+971 55 809 6965"
          href="tel:+971558096965"
          iconBg="bg-emerald-50 dark:bg-emerald-950/40"
          iconColor="text-emerald-500"
        />
        <InfoCard
          icon={FiMapPin}
          label="Location"
          value="Dubai, UAE"
          href="https://maps.google.com/?q=Dubai, UAE"
          iconBg="bg-violet-50 dark:bg-violet-950/40"
          iconColor="text-violet-500"
        />
      </div>

      {/* Divider */}
      <motion.hr
        variants={fadeUp}
        className="border-neutral-200 dark:border-neutral-800"
      />

      {/* Social links */}
      <motion.div variants={fadeUp} className="flex flex-col gap-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
          Find me online
        </p>
        <div className="flex gap-3">
          {SOCIAL_LINKS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl",
                "border border-neutral-200 text-neutral-500",
                "transition-all duration-200 hover:-translate-y-0.5",
                "hover:border-brand-400 hover:bg-brand-50 hover:text-brand-500",
                "dark:border-neutral-700 dark:hover:border-brand-600 dark:hover:bg-brand-950/30 dark:hover:text-brand-400"
              )}
            >
              <Icon size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
      </motion.div>

      {/* Response time note */}
      <motion.div
        variants={fadeUp}
        className={cn(
          "rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3",
          "dark:border-neutral-800 dark:bg-neutral-900/40"
        )}
      >
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          ⚡ Typical response time:{" "}
          <span className="font-semibold text-neutral-700 dark:text-neutral-300">
            within 24 hours
          </span>
        </p>
      </motion.div>
    </motion.div>
  );
}
