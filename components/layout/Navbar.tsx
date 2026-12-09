"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "./MobileMenu";
import { NAV_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

interface NavbarProps {
  activeSection: string;
  scrolled:      boolean;
}

export function Navbar({ activeSection, scrolled }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div
        className={cn(
          "mx-auto transition-all duration-300",
          scrolled
            ? [
                "mt-3 max-w-5xl rounded-2xl",
                "border border-white/10",
                "bg-[#0d0f14]/80 backdrop-blur-xl",
                "shadow-lg shadow-black/30",
              ]
            : [
                "max-w-full rounded-none",
                "border-b border-white/8",
                "bg-[#0d0f14]/60 backdrop-blur-md",
              ]
        )}
      >
        <nav
          className={cn(
            "flex items-center justify-between",
            scrolled ? "px-6 py-3" : "px-6 py-4 md:px-12 lg:px-24"
          )}
          aria-label="Primary navigation"
        >
          {/* Logo */}
          <Link href="/" aria-label="Back to top" className="group flex items-center gap-2.5 select-none">
            <span className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg",
              "bg-brand-500 text-sm font-bold text-white",
              "transition-transform group-hover:scale-110"
            )}>
              MN
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-neutral-100">
              Mohamed Nihaal
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex" role="list">
            {NAV_LINKS.map(({ label, href }) => {
              const sectionId = href.replace("#", "");
              const isActive  = activeSection === sectionId;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                      isActive ? "text-white" : "text-neutral-400 hover:text-neutral-100"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-lg bg-white/10"
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Actions — no ThemeToggle */}
          <div className="flex items-center gap-2">
            <Button
              asChild
              size="sm"
              className="hidden md:inline-flex rounded-lg bg-brand-500 text-white text-sm font-semibold hover:bg-brand-600 shadow-sm shadow-brand-500/25"
            >
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                Resume ↗
              </a>
            </Button>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex md:hidden h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/15 transition-colors hover:border-brand-500"
            >
              <motion.span animate={mobileOpen ? { rotate: 45,  y: 7  } : { rotate: 0, y: 0 }} transition={{ duration: 0.22 }} className="block h-px w-4 bg-neutral-300" />
              <motion.span animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.18 }} className="block h-px w-4 bg-neutral-300" />
              <motion.span animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.22 }} className="block h-px w-4 bg-neutral-300" />
            </button>
          </div>
        </nav>
      </div>

      <MobileMenu isOpen={mobileOpen} activeSection={activeSection} onClose={() => setMobileOpen(false)} />
    </>
  );
}
