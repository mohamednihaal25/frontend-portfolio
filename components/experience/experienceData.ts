import {
  FiBookOpen,
  FiBriefcase,
  FiAward,
  FiCode,
} from "react-icons/fi";
import type { ElementType } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

export type TimelineType =
  | "education"
  | "internship"
  | "training"
  | "certification";

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  org: string;
  description: string;
  type: TimelineType;
  detail?: string;
  tags?: string[];
  link?: string;
}

export interface InternshipItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  bullets: string[];
  tags: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;

  // Thumbnail path from the public folder
  image?: string;

  // Credential verification link
  verifyUrl?: string;

  // Used only when an image is unavailable
  gradient?: string;

  // Optional support for old Credly badge data
  credlyId?: string;
}

// ── Icon and colour map ───────────────────────────────────────────────────────

export const TYPE_META: Record<
  TimelineType,
  {
    Icon: ElementType;
    color: string;
    bg: string;
    ring: string;
    label: string;
  }
> = {
  education: {
    Icon: FiBookOpen,
    color: "text-brand-500",
    bg: "bg-brand-50 dark:bg-brand-950/40",
    ring: "ring-brand-400 dark:ring-brand-600",
    label: "Education",
  },

  internship: {
    Icon: FiBriefcase,
    color: "text-violet-500",
    bg: "bg-violet-50 dark:bg-violet-950/40",
    ring: "ring-violet-400 dark:ring-violet-600",
    label: "Internship",
  },

  training: {
    Icon: FiCode,
    color: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/40",
    ring: "ring-amber-400 dark:ring-amber-600",
    label: "Training",
  },

  certification: {
    Icon: FiAward,
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
    ring: "ring-emerald-400 dark:ring-emerald-600",
    label: "Certificate",
  },
};

// ── Timeline data ─────────────────────────────────────────────────────────────

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "bsc",
    period: "2020 — 2024",
    title: "B.Sc. Computer Science",
    org: "The New College",
    description:
      "Built a strong foundation in algorithms, data structures, web engineering, and object-oriented programming.",
    type: "education",
    detail: "CGPA: 7.4",
    tags: ["Algorithms", "OOP", "Web Engineering", "Java"],
  },

  {
    id: "mca",
    period: "2024 — 2026",
    title: "Master of Computer Applications (MCA)",
    org: "MEASI Institute of Information Technology",
    description:
      "Advanced studies in software engineering, full-stack development, and modern application architecture.",
    type: "education",
    detail: "CGPA: 7.9",
    tags: ["Software Engineering", "Full Stack", "Database Systems"],
  },

  {
    id: "uiux",
    period: "June 2025",
    title: "UI/UX Design Training",
    org: "Futuro-Focus",
    description:
      "Completed hands-on training in UX/UI principles, wireframing, prototyping, and responsive interface design using Figma.",
    type: "training",
    tags: ["Figma", "Wireframing", "Prototyping", "Responsive Design"],
  },

  {
    id: "qspiders",
    period: "Dec 2025 — Feb 2026",
    title: "Software Development Trainee",
    org: "QSpiders",
    description:
      "Intensive training-cum-internship covering JavaScript, Web Technologies, and Core Java through real project builds and programming challenges.",
    type: "internship",
    tags: ["JavaScript", "Core Java", "Web Technologies"],
  },

  {
    id: "ibm",
    period: "June 2026",
    title: "AI Fundamentals: Foundations for Understanding AI",
    org: "IBM SkillsBuild",
    description:
      "Completed an IBM-certified course covering artificial intelligence fundamentals, core AI concepts, and practical applications.",
    type: "certification",
    link: "https://www.credly.com/badges/ebc6b738-7f74-40a8-80d0-0eed80eea9e7/public_url",
  },
];

// ── Internship and training cards ─────────────────────────────────────────────

export const INTERNSHIP_DATA: InternshipItem[] = [
  {
    id: "qspiders-detail",
    role: "Software Development Trainee",
    company: "QSpiders",
    period: "Dec 2025 — Feb 2026",
    type: "Training cum Internship",
    description:
      "An intensive industry-immersion programme focused on full-stack fundamentals, problem solving, and real-world project development.",
    bullets: [
      "Gained hands-on experience in JavaScript and modern Web Technologies",
      "Built multiple mini-projects to reinforce application development concepts",
      "Strengthened Core Java skills through structured programming challenges",
      "Improved problem-solving speed and code quality through daily exercises",
    ],
    tags: [
      "JavaScript",
      "Core Java",
      "Web Technologies",
      "Problem Solving",
    ],
  },

  {
    id: "futuro-detail",
    role: "UI/UX Design Trainee",
    company: "Futuro-Focus",
    period: "June 2025",
    type: "Design Training",
    description:
      "Focused design programme covering the end-to-end process of creating user-centred digital interfaces, directly applicable to frontend engineering.",
    bullets: [
      "Studied UX principles including user research, information architecture, and accessibility",
      "Created wireframes and prototypes for web applications using Figma",
      "Practised responsive interface design for desktop and mobile viewports",
      "Learned to translate design specifications directly into frontend code",
    ],
    tags: [
      "Figma",
      "UX Principles",
      "Wireframing",
      "Prototyping",
      "Responsive Design",
    ],
  },
];

// ── Certificate cards ─────────────────────────────────────────────────────────

export const CERTIFICATE_DATA: CertificateItem[] = [
  {
    id: "ai-fundamentals",
    title: "AI Fundamentals: Foundations for Understanding AI",
    issuer: "IBM SkillsBuild",
    date: "23 Jun 2026",
    image: "/certificates/ai-fundamentals.png",
    verifyUrl: "https://www.credly.com/go/LgqjY0nf",
    gradient: "linear-gradient(135deg, #1e3a8a, #2563eb)",
  },

  {
    id: "azure-essentials",
    title: "Microsoft Azure Essentials Professional Certificate",
    issuer: "Microsoft & LinkedIn Learning",
    date: "2026",
    image: "/certificates/azure-essentials.png",
    verifyUrl: "https://lnkd.in/gfkTq58y",
    gradient: "linear-gradient(135deg, #075985, #0ea5e9)",
  },
];