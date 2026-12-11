import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    id: "yfms",
    code: "QUEST-01",
    title: "YFMS — Church Membership Management System",
    summary:
      "A structured membership and operations platform built with role-based permissions, attendance tracking, and financial record management.",
    status: "completed",
    technologies: ["React", "TypeScript", "Firebase", "Cloud Firestore"],
    highlights: [
      "Role-based access control",
      "Attendance management",
      "Financial management",
      "Firestore security rules",
      "Firebase Emulator testing",
    ],
  },
  {
    id: "gatherdeal",
    code: "QUEST-02",
    title: "Gatherdeal — Business Operations Platform",
    summary:
      "Modular business operations platform integrating POS, Billing, CRM, and Inventory systems to support daily merchant operations.",
    status: "completed",
    technologies: ["Go", "Ent ORM", "React", "Arco Design", "PostgreSQL"],
    highlights: [
      "Integrated POS, Billing, CRM, and Inventory modules",
      "Backend RESTful APIs and frontend merchant features",
      "Support for both online and offline workflows",
    ],
    liveUrl: "https://gatherdeal.ai/",
  },
  {
    id: "business-ops",
    code: "QUEST-03",
    title: "Business Operations Management",
    summary:
      "Streamlined operational system connecting relational data tables, automated triggers, and external APIs to support day-to-day workflows.",
    status: "completed",
    technologies: ["Lark Base", "API Integration", "Workflow Automation"],
    highlights: [
      "Business workflow design",
      "Relational data management",
      "Operational automation",
    ],
  },
  {
    id: "fullstack-app",
    code: "QUEST-04",
    title: "Full-Stack Application",
    summary:
      "An upcoming full-stack web application currently in active development, pairing a modern Next.js frontend with a Node.js and MySQL backend.",
    status: "in-progress",
    technologies: ["Next.js", "TypeScript", "Node.js", "MySQL"],
    highlights: [
      "End-to-end TypeScript architecture",
      "Relational schema design with MySQL",
      "RESTful API & server-rendered UI",
    ],
  },
];
