// ── Mohamed Nihaal's real projects from resume ────────────────────────────────

export interface ProjectData {
  id:          string;
  title:       string;
  year:        string;
  tagline:     string;
  description: string;
  features:    string[];
  tags:        string[];
  filterTags:  string[];
  githubUrl?:  string;
  liveUrl?:    string;
  gradient:    string;   // CSS gradient string for placeholder
  accentFrom:  string;   // tailwind text color for accent
  iconEmoji:   string;
  thumbnail?: string;
  image: string;
}

export const PROJECTS_DATA: ProjectData[] = [
  {
    id:       "spendwise",
    title:    "SpendWise",
    year:     "2026",
    tagline:  "Personal finance management for tracking expenses, budgets, and spending habits.",
    description:
      "A personal finance management platform that helps users track expenses, manage budgets, monitor spending habits, and take better control of their finances.",
    features: [
      "Track personal expenses in one place",
      "Create and manage budgets",
      "Monitor spending habits with visual insights",
      "Review financial activity to make informed decisions",
      "Responsive interface for managing finances across devices",
    ],
    tags:       ["Next.js", "React", "TypeScript", "Supabase", "Zustand", "Recharts", "Tailwind CSS"],
    filterTags: ["Next.js", "TypeScript", "Full Stack"],
    githubUrl:  "https://github.com/mohamednihaal25/spendwise",
    liveUrl:    "https://spendwise-phi.vercel.app",
    gradient:   "linear-gradient(135deg, #134e4a 0%, #0d9488 50%, #2dd4bf 100%)",
    accentFrom: "text-teal-400",
    iconEmoji:  "💰",
    thumbnail:  "/projects/spendwise.png",
    image:      "/projects/spendwise.png",
  },
  {
    id:       "alumni-web-portal",
    title:    "Alumni Web Portal",
    year:     "2026",
    tagline:  "Full-stack alumni management system with role-based access and OTP auth.",
    description:
      "A comprehensive full-stack Alumni Portal built with Java, JSP, Servlets, JDBC, and Oracle Database. The platform enables alumni to register, manage profiles, and participate in events — while administrators and staff have dedicated dashboards for directory and access management.",
    features: [
      "Role-based access control for Admin, Staff, and Alumni users",
      "Secure OTP-based email authentication and session management",
      "Alumni registration, profile management, and member directory",
      "Event management module with CRUD operations",
      "Responsive UI built with HTML5, CSS3, and vanilla JavaScript",
      "Oracle Database integration via JDBC for all data operations",
    ],
    tags:       ["Java", "JSP", "Servlets", "JDBC", "Oracle SQL", "HTML5", "CSS3", "JavaScript"],
    filterTags: ["Full Stack", "Java"],
    githubUrl:  "https://github.com/mohamednihaal25/AlumniWebPortal",
    gradient:   "linear-gradient(135deg, #1e3a5f 0%, #0f5499 50%, #1a7abf 100%)",
    accentFrom: "text-blue-400",
    iconEmoji:  "🎓",
    image: "/projects/alumni.png",
  },
  {
    id:       "fit-for-fight",
    title:    "Fit For Fight",
    year:     "2026",
    tagline:  "Responsive gym web app with Supabase auth and PostgreSQL backend.",
    description:
      "A responsive fitness web application built with React.js and TypeScript. Users can manage workout data, track progress, and handle their accounts — all backed by Supabase authentication and a PostgreSQL database. The UI is fully responsive across desktop and mobile.",
    features: [
      "Supabase authentication with secure user account management",
      "PostgreSQL database for workout data and application content",
      "Fully responsive layout optimised for desktop and mobile",
      "TypeScript throughout for type safety and maintainability",
      "Intuitive UX with clean component architecture in React.js",
      "Real-time data sync via Supabase client SDK",
    ],
    tags:       ["React.js", "TypeScript", "JavaScript", "Supabase", "PostgreSQL", "HTML5", "CSS3"],
    filterTags: ["React.js", "TypeScript", "Full Stack"],
    githubUrl:  "https://github.com/mohamednihaal25/Fit-For-Fight",
    gradient:   "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #e94560 100%)",
    accentFrom: "text-rose-400",
    iconEmoji:  "🥊",
    image: "/projects/fit-for-fight.png",
  },
];

// All unique filter options derived from data
export const FILTER_OPTIONS = [
  "All",
  ...Array.from(new Set(PROJECTS_DATA.flatMap((p) => p.filterTags))),
];
