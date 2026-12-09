import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
} from "react-icons/fi";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPostgresql,
  SiGit,
  SiFigma,
} from "react-icons/si";
import type {
  NavLink,
  SocialLink,
  Project,
  SkillGroup,
  HeroContent,
  ContactContent,
} from "@/types";

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
  { label: "Experience", href: "#experience" },
];

// ─── Social ──────────────────────────────────────────────────────────────────
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/mohamednihaal25", Icon: FiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-nihaal-36517835b", Icon: FiLinkedin },
  
];

// ─── Hero ────────────────────────────────────────────────────────────────────
export const HERO_CONTENT: HeroContent = {
  eyebrow: "Frontend Engineer",
  headline: "Building interfaces people love to use.",
  subheadline:
    "Passionate about building reliable, scalable, and high-performance software that delivers real-world impact.",
};

// ─── About ───────────────────────────────────────────────────────────────────
export const ABOUT_CONTENT = {
  paragraphs: [
    "I'm a frontend developer who enjoys turning ideas into clean, modern, and user-friendly web experiences. I work with React.js, Next.js, JavaScript, and Tailwind CSS to build responsive websites that look great and work smoothly across devices.",
    "Beyond coding, I enjoy exploring new technologies, experimenting with creative ideas, and improving my skills by building real-world projects. I'm always curious to learn something new and find better ways to create meaningful digital experiences.",
  ],
  facts: [
    { label: "Location", value: "Dubai, UAE" },
    { label: "Experience", value: "X+ years" },
    { label: "Focus", value: "Frontend & UI Engineering" },
    { label: "Status", value: "Open to opportunities" },
  ],
};

// ─── Skills ──────────────────────────────────────────────────────────────────
export const SKILLS: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    category: "Backend & Data",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
  {
    category: "Tooling & Design",
    items: [
      { name: "Git", icon: SiGit },
      { name: "Figma", icon: SiFigma },
    ],
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────
export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "Project Alpha",
    description:
      "A short description of what this project does, the problem it solves, and the impact it had.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/yourusername/project-alpha",
    liveUrl: "https://project-alpha.vercel.app",
    featured: true,
  },
  {
    id: "project-2",
    title: "Project Beta",
    description:
      "A short description of what this project does, the problem it solves, and the impact it had.",
    tags: ["React", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/yourusername/project-beta",
  },
  {
    id: "project-3",
    title: "SpendWise",
    description:
      "A personal finance management platform that helps users track expenses, manage budgets, monitor spending habits, and take better control of their finances.",
    tags: ["Next.js", "React", "TypeScript", "Supabase", "Zustand", "Recharts", "Tailwind CSS"],
    thumbnail: "/projects/spendwise.png",
    githubUrl: "https://github.com/mohamednihaal25/spendwise",
    liveUrl: "https://spendwise-phi.vercel.app",
  },
];

// ─── Contact ─────────────────────────────────────────────────────────────────
export const CONTACT_CONTENT: ContactContent = {
  intro:
    "Have a project in mind or just want to say hello? Fill out the form and I'll get back to you within 48 hours.",
  email: "mohamednihaal25@gmail.com",
  location: "Dubai, UAE",
};
