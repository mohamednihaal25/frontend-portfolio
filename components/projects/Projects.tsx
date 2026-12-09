"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView, type Variants } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilter } from "./ProjectFilter";
import { ProjectModal } from "./ProjectModal";
import { PROJECTS_DATA, FILTER_OPTIONS, type ProjectData } from "./projectsData";
import { fadeUp, scaleUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const gridVariant: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function Projects() {
  const [activeFilter, setActiveFilter]   = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectData | null>(null);
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeFilter === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p: ProjectData) => p.filterTags.includes(activeFilter));

  const counts: Record<string, number> = {
    All: PROJECTS_DATA.length,
    ...Object.fromEntries(
      FILTER_OPTIONS.filter((o: string) => o !== "All").map((opt: string) => [
        opt,
        PROJECTS_DATA.filter((p: ProjectData) => p.filterTags.includes(opt)).length,
      ])
    ),
  };

  return (
    <>
      <Section id="projects" alt>
        <SectionHeading label="Projects" />

        <div ref={ref}>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mt-4 text-sm text-neutral-500 dark:text-neutral-400"
          >
            {PROJECTS_DATA.length} projects — click{" "}
            <span className="font-semibold text-neutral-700 dark:text-neutral-300">
              Case Study
            </span>{" "}
            on any card for a full breakdown.
          </motion.p>

          {/* Filter */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.15 }}
          >
            <ProjectFilter
              active={activeFilter}
              onChange={setActiveFilter}
              counts={counts}
            />
          </motion.div>

          {/* Cards */}
          <AnimatePresence mode="wait">
            <motion.ul
              key={activeFilter}
              variants={gridVariant}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
              className={cn(
                "mt-10 grid gap-6",
                filtered.length === 1
                  ? "sm:grid-cols-1 lg:max-w-md"
                  : filtered.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3"
              )}
              role="list"
            >
              {filtered.map((project: ProjectData, i: number) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onCaseStudy={setActiveProject}
                />
              ))}
            </motion.ul>
          </AnimatePresence>

          {filtered.length === 0 && (
            <motion.div
              variants={scaleUp}
              initial="hidden"
              animate="visible"
              className="mt-16 flex flex-col items-center gap-2 text-center"
            >
              <span className="text-4xl" aria-hidden="true">🔍</span>
              <p className="text-sm font-medium text-neutral-500">
                No projects match this filter yet.
              </p>
            </motion.div>
          )}
        </div>
      </Section>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
