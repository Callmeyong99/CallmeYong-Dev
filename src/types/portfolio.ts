export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  kind: "email" | "github" | "linkedin" | "cv";
}

export interface ProfileData {
  brand: string;
  name: string;
  role: string;
  location: string;
  availability: string;
  tagline: string;
  heroDescription: string;
  aboutSummary: string[];
  cvHref: string;
  email: string;
  githubUrl: string;
  githubRepoUrl: string;
  linkedinUrl: string;
  socials: SocialLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "green" | "coral" | "neutral";
  skills: string[];
}

export type ProjectStatus = "completed" | "in-progress";

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  technologies: string[];
  highlights: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack?: string[];
}
