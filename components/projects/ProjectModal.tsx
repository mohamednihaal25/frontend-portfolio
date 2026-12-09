"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { FiX, FiGithub, FiExternalLink, FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";
import type { ProjectData } from "./projectsData";

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

const backdropVariants: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1 },
};

const drawerVariants: Variants = {
  hidden:  { opacity: 0, x: "100%" },
  visible: {
    opacity: 1,
    x: "0%",
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    x: "100%",
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

const listVariants: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const itemVariants: Variants = {
  hidden:  { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="modal-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            key="modal-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "fixed right-0 top-0 bottom-0 z-50",
              "w-full max-w-lg overflow-y-auto",
              "bg-white dark:bg-neutral-950",
              "shadow-2xl"
            )}
          >
            {/* Banner — same thumbnail as card */}
            <div
              className="relative h-56 w-full shrink-0 overflow-hidden"
              style={{ background: project.gradient }}
              aria-hidden="true"
            >
              {/* Actual screenshot if available */}
              {project.image && (
  <Image
    src={project.image}
    alt={`${project.title} screenshot`}
                  fill
                  className="object-cover object-top"
                />
              )}

              {/* Grid overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close case study"
                className={cn(
                  "absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full",
                  "bg-black/40 text-white backdrop-blur-sm",
                  "transition-colors hover:bg-black/60"
                )}
              >
                <FiX size={18} />
              </button>

              {/* Emoji — only when no thumbnail */}
              {!project.thumbnail && (
                <div className="absolute bottom-4 left-6 text-5xl select-none">
                  {project.iconEmoji}
                </div>
              )}

              <div className="absolute right-4 bottom-4">
                <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                  {project.year}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-7 p-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  {project.tagline}
                </p>
              </div>

              <hr className="border-neutral-200 dark:border-neutral-800" />

              {/* Overview */}
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  Overview
                </p>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {project.description}
                </p>
              </div>

              {/* Features */}
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  Key Features
                </p>
                <motion.ul
                  variants={listVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col gap-2.5"
                  role="list"
                >
                  {project.features.map((feat: string, i: number) => (
                    <motion.li
                      key={i}
                      variants={itemVariants}
                      className="flex items-start gap-2.5"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-950/60">
                        <FiCheck size={10} className="text-brand-600 dark:text-brand-400" aria-hidden="true" />
                      </span>
                      <span className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {feat}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Tech Stack */}
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  Tech Stack
                </p>
                <ul className="flex flex-wrap gap-2" role="list">
                  {project.tags.map((tag: string) => (
                    <li
                      key={tag}
                      className={cn(
                        "rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1",
                        "text-xs font-medium text-neutral-700",
                        "dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                      )}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 pt-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-5 py-2.5",
                      "border border-neutral-200 bg-white text-sm font-semibold text-neutral-700",
                      "transition-all hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-sm",
                      "dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                    )}
                  >
                    <FiGithub size={15} aria-hidden="true" />
                    View Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-5 py-2.5",
                      "bg-brand-500 text-sm font-semibold text-white",
                      "transition-all hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-md hover:shadow-brand-500/25"
                    )}
                  >
                    <FiExternalLink size={15} aria-hidden="true" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
