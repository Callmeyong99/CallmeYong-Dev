import type { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "UI & Interactive Systems",
    accent: "green",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Arco Design"],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "APIs & Business Logic",
    accent: "coral",
    skills: ["Go", "C# / ASP.NET Core", "Node.js", "Python", "Ent ORM", "REST API"],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Storage & Data Modeling",
    accent: "green",
    skills: ["PostgreSQL", "MySQL", "Firebase", "Firestore"],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Workflow & Observability",
    accent: "neutral",
    skills: ["Git", "Docker", "Grafana", "Lark", "Agile"],
  },
];
