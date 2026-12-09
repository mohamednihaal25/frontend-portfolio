"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SOCIAL_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  activeSection: string;
  onClose: () => void;
}

// Stagger variants
const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

import type { Variants } from "framer-motion";

const drawerVariants: Variants = {
  hidden: { opacity: 0, y: -12, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.98,
    transition: { duration: 0.22, ease: "easeOut" },
  },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export function MobileMenu({ isOpen, activeSection, onClose }: MobileMenuProps) {
  // Lock body scroll while menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="mobile-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
          />

          {/* Drawer panel */}
          <motion.div
            key="mobile-drawer"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "fixed top-18 left-3 right-3 z-50 md:hidden",
              "rounded-2xl border border-white/20 dark:border-white/10",
              "bg-white/90 dark:bg-neutral-950/90 backdrop-blur-2xl",
              "shadow-2xl shadow-black/10"
            )}
          >
            <div className="flex flex-col gap-6 p-6">
              {/* Nav links */}
              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="visible"
                role="list"
                className="flex flex-col gap-1"
              >
                {NAV_LINKS.map(({ label, href }) => {
                  const sectionId = href.replace("#", "");
                  const isActive = activeSection === sectionId;
                  return (
                    <motion.li key={href} variants={itemVariants}>
                      <Link
                        href={href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3",
                          "text-sm font-medium transition-colors duration-150",
                          isActive
                            ? "bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400"
                            : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800/60"
                        )}
                      >
                        {label}
                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-brand-500"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>

              {/* Divider */}
              <hr className="border-neutral-200 dark:border-neutral-800" />

              {/* Resume CTA */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.28 }}
              >
                <Button
                  asChild
                  className={cn(
                    "w-full rounded-xl bg-brand-500 text-white font-semibold",
                    "hover:bg-brand-600 transition-colors shadow-sm shadow-brand-500/30"
                  )}
                >
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    aria-label="Download resume (opens PDF)"
                  >
                    Download Resume ↗
                  </a>
                </Button>
              </motion.div>

              {/* Social links */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.34 }}
                className="flex items-center justify-center gap-5"
              >
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    onClick={onClose}
                    className="text-neutral-400 transition-colors hover:text-brand-500 dark:text-neutral-500"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
