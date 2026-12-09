import type { IconType } from "react-icons";

// ─── Navigation ─────────────────────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  Icon: IconType;
}

// ─── Projects ────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

// ─── Skills ──────────────────────────────────────────────────────────────────
export interface Skill {
  name: string;
  /** react-icons component */
  icon?: IconType;
}

export interface SkillGroup {
  category: string;
  items: Skill[];
}

// ─── About ───────────────────────────────────────────────────────────────────
export interface Fact {
  label: string;
  value: string;
}

// ─── Hero ────────────────────────────────────────────────────────────────────
export interface HeroContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
}

// ─── Contact ─────────────────────────────────────────────────────────────────
export interface ContactContent {
  intro: string;
  email: string;
  location: string;
}
