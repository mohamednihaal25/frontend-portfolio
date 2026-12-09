"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { FiGithub, FiExternalLink, FiBookOpen } from "react-icons/fi";
import { cn } from "@/lib/utils";
import type { ProjectData } from "./projectsData";
import { BorderGlow } from "./BorderGlow";

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  onCaseStudy: (project: ProjectData) => void;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function ProjectCard({ project, index, onCaseStudy }: ProjectCardProps) {
  return (
    <motion.li
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1 }}
      className="group list-none"
    >
      <BorderGlow
        backgroundColor="#0d0f14"
        borderRadius={16}
        glowColor="240 70 70"
        glowRadius={40}
        glowIntensity={1.0}
        coneSpread={25}
        fillOpacity={0.35}
        colors={["#6366f1", "#8b5cf6", "#3b82f6"]}
        className="h-full overflow-hidden"
      >
        {/* Project thumbnail */}
        <div className="relative h-48 w-full overflow-hidden rounded-t-2xl">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/25" />

          <div className="absolute right-4 top-4">
            <span className="rounded-full bg-black/40 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
              {project.year}
            </span>
          </div>

          <div className="absolute left-5 top-4 flex flex-wrap gap-1.5">
            {project.filterTags.map((tag: string) => (
              <span
                key={tag}
                className="rounded-full bg-black/35 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card body */}
        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className="font-display text-lg font-bold text-neutral-100">
            {project.title}
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-neutral-400">
            {project.tagline}
          </p>

          <ul className="mt-1 flex flex-wrap gap-1.5" role="list">
            {project.tags.slice(0, 5).map((tag: string) => (
              <li
                key={tag}
                className="rounded-full bg-neutral-800 px-2.5 py-0.5 text-[11px] font-medium text-neutral-400"
              >
                {tag}
              </li>
            ))}

            {project.tags.length > 5 && (
              <li className="rounded-full bg-neutral-800 px-2.5 py-0.5 text-[11px] font-medium text-neutral-500">
                +{project.tags.length - 5} more
              </li>
            )}
          </ul>

          <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-4">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg",
                  "border border-white/10 bg-white/5 text-neutral-400",
                  "transition-all hover:border-brand-600 hover:text-brand-400"
                )}
              >
                <FiGithub size={16} aria-hidden="true" />
              </a>
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-neutral-700">
                <FiGithub size={16} aria-hidden="true" />
              </div>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg",
                  "border border-white/10 bg-white/5 text-neutral-400",
                  "transition-all hover:border-brand-600 hover:text-brand-400"
                )}
              >
                <FiExternalLink size={16} aria-hidden="true" />
              </a>
            )}

            <button
              onClick={() => onCaseStudy(project)}
              className={cn(
                "ml-auto flex items-center gap-1.5 rounded-lg px-4 py-2",
                "bg-white text-xs font-bold text-neutral-900",
                "transition-all hover:-translate-y-0.5 hover:bg-brand-500 hover:text-white",
                "hover:shadow-md hover:shadow-brand-500/20"
              )}
            >
              <FiBookOpen size={13} aria-hidden="true" />
              Case Study
            </button>
          </div>
        </div>
      </BorderGlow>
    </motion.li>
  );
}