import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiMongodb,
  SiPostgresql,
  SiSupabase,
  SiGit,
  SiGithub,
  SiFigma,
  SiVercel,
} from "react-icons/si";
import {
  FiMonitor,
  FiServer,
  FiCode,
  FiGlobe,
  FiDatabase,
  FiLayers,
  FiEye,
  FiEdit3,
} from "react-icons/fi";

// ── Extended skill type (local to skills section) ─────────────────────────────
export interface SkillItem {
  name:        string;
  icon:        IconType;
  iconColor:   string;
  proficiency: number; // 0–100
}

export interface SkillCategoryData {
  id:    string;
  label: string;
  Icon:  IconType;
  color: string;
  bg:    string;
  items: SkillItem[];
}

// ── Mohamed Nihaal's skills (from resume) ─────────────────────────────────────
export const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    id:    "frontend",
    label: "Frontend",
    Icon:  FiLayers,
    color: "text-sky-600 dark:text-sky-400",
    bg:    "bg-sky-50 dark:bg-sky-950/40",
    items: [
      { name: "React.js",          icon: SiReact,       iconColor: "text-sky-500",    proficiency: 90 },
      { name: "Next.js",           icon: SiNextdotjs,   iconColor: "text-neutral-800 dark:text-neutral-200", proficiency: 85 },
      { name: "HTML5",             icon: SiHtml5,       iconColor: "text-orange-500", proficiency: 95 },
      { name: "CSS3",              icon: SiCss,         iconColor: "text-blue-500",   proficiency: 90 },
      { name: "Tailwind CSS",      icon: SiTailwindcss, iconColor: "text-cyan-500",   proficiency: 85 },
      { name: "Bootstrap",         icon: SiBootstrap,   iconColor: "text-purple-600", proficiency: 80 },
      { name: "Responsive Design", icon: FiMonitor,     iconColor: "text-emerald-500",proficiency: 88 },
    ],
  },
  {
    id:    "languages",
    label: "Languages",
    Icon:  FiCode,
    color: "text-yellow-600 dark:text-yellow-400",
    bg:    "bg-yellow-50 dark:bg-yellow-950/40",
    items: [
      { name: "JavaScript (ES6+)", icon: SiJavascript, iconColor: "text-yellow-500", proficiency: 90 },
      { name: "TypeScript",        icon: SiTypescript, iconColor: "text-blue-600",   proficiency: 75 },
      { name: "Java",              icon: FiCode,       iconColor: "text-red-500",    proficiency: 68 },
    ],
  },
  {
    id:    "backend",
    label: "Backend",
    Icon:  FiServer,
    color: "text-green-600 dark:text-green-400",
    bg:    "bg-green-50 dark:bg-green-950/40",
    items: [
      { name: "REST APIs",     icon: FiGlobe,     iconColor: "text-brand-500",  proficiency: 78 },
      { name: "Java Servlets", icon: FiServer,    iconColor: "text-orange-600", proficiency: 62 },
      { name: "JSP",           icon: FiCode,      iconColor: "text-amber-600",  proficiency: 60 },
    ],
  },
  {
    id:    "database",
    label: "Database",
    Icon:  FiDatabase,
    color: "text-rose-600 dark:text-rose-400",
    bg:    "bg-rose-50 dark:bg-rose-950/40",
    items: [
      { name: "Oracle SQL",  icon: FiDatabase,   iconColor: "text-red-600",     proficiency: 70 },
      { name: "MongoDB",     icon: SiMongodb,    iconColor: "text-green-500",   proficiency: 65 },
      { name: "Supabase", icon: SiSupabase, iconColor: "text-emerald-500", proficiency: 78 },
      
    ],
  },
  {
    id:    "tools",
    label: "Tools",
    Icon:  FiGlobe,
    color: "text-orange-600 dark:text-orange-400",
    bg:    "bg-orange-50 dark:bg-orange-950/40",
    items: [
      { name: "Git",              icon: SiGit,    iconColor: "text-orange-600",  proficiency: 80 },
      { name: "GitHub",           icon: SiGithub, iconColor: "text-neutral-800 dark:text-neutral-200", proficiency: 80 },
      
    ],
  },
  {
    id:    "deployment",
    label: "Deployment",
    Icon:  FiServer,
    color: "text-violet-600 dark:text-violet-400",
    bg:    "bg-violet-50 dark:bg-violet-950/40",
    items: [
      { name: "Vercel",        icon: SiVercel,   iconColor: "text-neutral-800 dark:text-neutral-200", proficiency: 78 },
      { name: "GitHub Pages",  icon: SiGithub,   iconColor: "text-neutral-800 dark:text-neutral-200", proficiency: 72 },
      
    ],
  },
  {
    id:    "design",
    label: "Design",
    Icon:  FiEye,
    color: "text-pink-600 dark:text-pink-400",
    bg:    "bg-pink-50 dark:bg-pink-950/40",
    items: [
      { name: "Figma",             icon: SiFigma,   iconColor: "text-pink-500",    proficiency: 75 },
      { name: "Responsive Design", icon: FiMonitor, iconColor: "text-emerald-500", proficiency: 88 },
    ],
  },
];
