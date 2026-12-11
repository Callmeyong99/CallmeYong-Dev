import type { NavItem, ProfileData } from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE: ProfileData = {
  brand: "BYK.Dev",
  name: "Kong Bang Yong",
  role: "Full-Stack Developer",
  location: "Malaysia",
  availability: "Open to remote opportunities",
  tagline: "Building digital experiences, one pixel at a time.",
  heroDescription:
    "I build digital experiences and practical software solutions, from frontend interfaces to backend systems.",
  aboutSummary: [
    "I am a Software Engineer based in Malaysia with nearly 2 years of experience building backend and frontend services for SaaS, ERP/HRMS, and workflow automation platforms.",
    "Experienced in developing RESTful APIs with Go and C#/.NET, integrating React frontends, and containerizing services with Docker — focused on reliable systems and practical business outcomes.",
  ],
  cvHref: "/Kong-Bang-Yong-CV.pdf",
  email: "bangyongkong@gmail.com",
  githubUrl: "https://github.com/Callmeyong99",
  githubRepoUrl: "https://github.com/Callmeyong99/CallmeYong-Dev",
  linkedinUrl: "https://www.linkedin.com/in/kongbangyong",
  socials: [
    {
      label: "Email",
      href: "mailto:bangyongkong@gmail.com",
      handle: "bangyongkong@gmail.com",
      kind: "email",
    },
    {
      label: "GitHub",
      href: "https://github.com/Callmeyong99",
      handle: "github.com/Callmeyong99",
      kind: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kongbangyong",
      handle: "linkedin.com/in/kongbangyong",
      kind: "linkedin",
    },
    {
      label: "Download CV",
      href: "/Kong-Bang-Yong-CV.pdf",
      handle: "Kong Bang Yong - CV.pdf",
      kind: "cv",
    },
  ],
};
