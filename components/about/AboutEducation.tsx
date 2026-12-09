"use client";

import { useRef, useEffect, useCallback } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { cn } from "@/lib/utils";
import "./MagicBento.css";

// ── Types ─────────────────────────────────────────────────────────
interface EducationEntry {
  badge:      string;
  period:     string;
  degree:     string;
  school:     string;
  score:      string;
  scoreLabel: string;
  color:      string;
  bg:         string;
  ring:       string;
  dotBorder:  string;
}

// ── Data ──────────────────────────────────────────────────────────
const UNIVERSITY: EducationEntry[] = [
  {
    badge:      "MCA",
    period:     "2024 — 2026",
    degree:     "Master of Computer Applications",
    school:     "MEASI Institute of Information Technology",
    score:      "7.9 / 10",
    scoreLabel: "CGPA",
    color:      "text-blue-400",
    bg:         "bg-blue-950/50",
    ring:       "ring-blue-600",
    dotBorder:  "border-blue-500",
  },
  {
    badge:      "UG",
    period:     "2021 — 2024",
    degree:     "Bachelor of Science in Computer Science",
    school:     "The New College",
    score:      "7.4 / 10",
    scoreLabel: "CGPA",
    color:      "text-blue-400",
    bg:         "bg-blue-950/50",
    ring:       "ring-blue-700",
    dotBorder:  "border-blue-600",
  },
];

const SCHOOL: EducationEntry[] = [
  {
    badge:      "HSC",
    period:     "2019 — 2021",
    degree:     "Higher Secondary Education",
    school:     "St. Mary Goretty Hr. Sec. School",
    score:      "89%",
    scoreLabel: "Percentage",
    color:      "text-amber-400",
    bg:         "bg-amber-950/50",
    ring:       "ring-amber-600",
    dotBorder:  "border-amber-500",
  },
  {
    badge:      "SSLC",
    period:     "2018 — 2019",
    degree:     "Secondary School Leaving Certificate",
    school:     "Amala Matric Hr. Sec. School",
    score:      "91%",
    scoreLabel: "Percentage",
    color:      "text-emerald-400",
    bg:         "bg-emerald-950/50",
    ring:       "ring-emerald-600",
    dotBorder:  "border-emerald-500",
  },
];

// ── MagicBento particle card hook ─────────────────────────────────
const GLOW_COLOR = "99, 102, 241";

function useMagicCard(glowColor = GLOW_COLOR) {
  const cardRef = useRef<HTMLDivElement>(null);
  const particles = useRef<HTMLDivElement[]>([]);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);
  const hovered  = useRef(false);

  const clearParticles = useCallback(() => {
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    particles.current.forEach((p) => p.remove());
    particles.current = [];
  }, []);

  const spawnParticles = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();

    Array.from({ length: 10 }).forEach((_, i) => {
      const tid = setTimeout(() => {
        if (!hovered.current || !cardRef.current) return;
        const p = document.createElement("div");
        p.className = "mb-particle";
        p.style.cssText = `
          left: ${Math.random() * width}px;
          top:  ${Math.random() * height}px;
          background: rgba(${glowColor}, 0.9);
          box-shadow: 0 0 5px rgba(${glowColor}, 0.5);
          opacity: 0;
          transform: scale(0);
          transition: opacity 0.3s, transform 0.3s;
        `;
        el.appendChild(p);
        particles.current.push(p);
        requestAnimationFrame(() => {
          p.style.opacity = "0.8";
          p.style.transform = "scale(1)";
        });
        const dx = (Math.random() - 0.5) * 80;
        const dy = (Math.random() - 0.5) * 80;
        p.animate(
          [
            { transform: "scale(1) translate(0,0)", opacity: 0.8 },
            { transform: `scale(0) translate(${dx}px,${dy}px)`, opacity: 0 },
          ],
          { duration: 1800 + Math.random() * 800, easing: "ease-out", fill: "forwards" }
        );
      }, i * 80);
      timeouts.current.push(tid);
    });
  }, [glowColor]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      el.style.setProperty("--glow-x", `${x}%`);
      el.style.setProperty("--glow-y", `${y}%`);
      el.style.setProperty("--glow-intensity", "1");
      el.style.setProperty("--glow-color", glowColor);
    };

    const onEnter = () => { hovered.current = true; spawnParticles(); };
    const onLeave = () => {
      hovered.current = false;
      el.style.setProperty("--glow-intensity", "0");
      clearParticles();
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      clearParticles();
    };
  }, [spawnParticles, clearParticles, glowColor]);

  return cardRef;
}

// ── Entry card with magic effects ─────────────────────────────────
function EntryCard({ entry }: { entry: EducationEntry }) {
  const cardRef = useMagicCard(GLOW_COLOR);

  return (
    <div
      ref={cardRef}
      className={cn(
        "mb-card mb-card--border-glow",
        "flex flex-col gap-3 rounded-2xl border border-white/8 bg-[#0d1020]/80 p-4",
      )}
    >
      {/* Period */}
      <p className={cn("text-[11px] font-bold uppercase tracking-widest", entry.color)}>
        {entry.period}
      </p>

      {/* Degree */}
      <h4 className="font-display text-sm font-bold leading-snug text-white">
        {entry.degree}
      </h4>

      {/* School */}
      <p className={cn("text-xs font-semibold", entry.color)}>
        {entry.school}
      </p>

      {/* Score pill */}
      <span className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1",
        entry.bg, entry.color, entry.ring
      )}>
        <FiAward size={11} aria-hidden="true" />
        {entry.scoreLabel}: {entry.score}
      </span>
    </div>
  );
}

// ── Timeline column ────────────────────────────────────────────────
const colVariants: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
};

const itemVariant: Variants = {
  hidden:  { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

interface ColumnProps {
  icon:    string;
  label:   string;
  entries: EducationEntry[];
  accent:  string;   // tailwind text colour for header
  headerBg: string;
}

function EducationColumn({ icon, label, entries, accent, headerBg }: ColumnProps) {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      className="flex flex-col gap-6 rounded-3xl border border-white/8 bg-[#0b0d19]/70 p-6"
    >
      {/* Column header */}
      <div className="flex items-center gap-3">
        <div className={cn(
          "flex h-11 w-11 items-center justify-center rounded-xl text-xl",
          headerBg
        )}>
          {icon}
        </div>
        <h3 className={cn("font-display text-lg font-bold", accent)}>{label}</h3>
      </div>

      {/* Timeline entries */}
      <motion.div
        variants={colVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative flex flex-col gap-0"
      >
        {/* Spine line */}
        <div
          aria-hidden="true"
          className="absolute top-6 left-[19px] bottom-6 w-0.5 rounded-full"
          style={{ background: "linear-gradient(to bottom, rgba(99,102,241,0.4), rgba(99,102,241,0.1))" }}
        />

        {entries.map((entry, i) => (
          <motion.div key={i} variants={itemVariant} className={cn("flex gap-5", i < entries.length - 1 && "pb-6")}>
            {/* Circle badge */}
            <div className="relative z-10 shrink-0">
              <div className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full",
                "border-2 bg-[#0b0d19] text-[10px] font-black",
                entry.color, entry.dotBorder
              )}>
                {entry.badge}
              </div>
            </div>

            {/* Magic card */}
            <div className="flex-1 min-w-0">
              <EntryCard entry={entry} />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// ── GlobalSpotlight ────────────────────────────────────────────────
function GlobalSpotlight({ sectionRef }: { sectionRef: React.RefObject<HTMLDivElement | null> }) {
  useEffect(() => {
    const spot = document.createElement("div");
    spot.className = "mb-spotlight";
    spot.style.background = `radial-gradient(circle,
      rgba(${GLOW_COLOR}, 0.14) 0%,
      rgba(${GLOW_COLOR}, 0.06) 20%,
      rgba(${GLOW_COLOR}, 0.02) 40%,
      transparent 70%)`;
    document.body.appendChild(spot);

    const onMove = (e: MouseEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top  && e.clientY <= rect.bottom;

      spot.style.left    = `${e.clientX}px`;
      spot.style.top     = `${e.clientY}px`;
      spot.style.opacity = inside ? "1" : "0";
      spot.style.transition = "opacity 0.3s ease";
    };

    document.addEventListener("mousemove", onMove);
    return () => {
      document.removeEventListener("mousemove", onMove);
      spot.remove();
    };
  }, [sectionRef]);

  return null;
}

// ── Main export ────────────────────────────────────────────────────
const sectionVariant: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function AboutEducation() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <>
      <GlobalSpotlight sectionRef={sectionRef} />

      <motion.div
        ref={sectionRef}
        variants={sectionVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mb-bento-section"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {/* College / University */}
          <EducationColumn
            icon="🎓"
            label="College / University"
            entries={UNIVERSITY}
            accent="text-blue-400"
            headerBg="bg-blue-950/60"
          />

          {/* School */}
          <EducationColumn
            icon="🏫"
            label="School"
            entries={SCHOOL}
            accent="text-violet-400"
            headerBg="bg-violet-950/60"
          />
        </div>
      </motion.div>
    </>
  );
}
