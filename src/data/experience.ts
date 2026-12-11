import type { ExperienceEntry } from "@/types/portfolio";

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "rmaict-2026",
    role: "Software Developer",
    organization: "Rmaict Sdn Bhd",
    period: "May 2026 — Present",
    location: "Malaysia",
    summary:
      "Customizing Odoo ERP and HRMS modules while building full-stack features and containerized services for internal HR operations.",
    highlights: [
      "Studied and customized Odoo ERP as part of preparation for an internal ERP project.",
      "Integrated and customized HRMS modules within Odoo to support the company's in-house HR management system.",
      "Developed RESTful APIs, backend logic, and frontend features for the HRMS application.",
      "Containerized applications using Docker for consistent development and deployment.",
    ],
    stack: ["Odoo ERP", "Python", "REST API", "Docker"],
  },
  {
    id: "enlliance-2025",
    role: "Full Stack Developer",
    organization: "Enlliance Management Sdn Bhd",
    period: "May 2025 — Dec 2025",
    location: "Malaysia",
    summary:
      "Delivered full-stack SaaS features with Go, Ent ORM, PostgreSQL, and React while collaborating closely with clients on requirements and backend design.",
    highlights: [
      "Collaborated closely with clients to gather requirements and contributed to backend design decisions within the development team.",
      "Built backend services using Go with Ent ORM and designed RESTful APIs.",
      "Developed frontend features using React, Arco Design, and Tailwind CSS.",
      "Integrated PostgreSQL for data storage, collaborating with senior engineers on schema design and data management.",
      "Containerized applications using Docker for consistent development and deployment.",
    ],
    stack: ["Go", "Ent ORM", "React", "Arco Design", "Tailwind CSS", "PostgreSQL", "Docker"],
  },
  {
    id: "rmaict-2024",
    role: "Software Developer",
    organization: "Rmaict Sdn Bhd",
    period: "Mar 2024 — Apr 2025",
    location: "Malaysia",
    summary:
      "Built enterprise workflow automation and backend integrations, and supported banking system data migrations.",
    highlights: [
      "Implemented enterprise workflow automation using AgilePoint.",
      "Developed backend logic using JavaScript and C# with SQL database integration.",
      "Assisted in bank system migration including data mapping, migration file handling, and validation.",
    ],
    stack: ["AgilePoint", "C#", "JavaScript", "SQL"],
  },
  {
    id: "datasonic-2023",
    role: "Software Developer (Intern)",
    organization: "Datasonic Smart Solution Sdn. Bhd.",
    period: "Jun 2023 — Dec 2023",
    location: "Malaysia",
    summary:
      "Improved .NET Web API reliability with unit testing and integrated observability tooling.",
    highlights: [
      "Enhanced existing .NET Web API and introduced NUnit testing to improve code quality and test coverage.",
      "Researched and integrated the LGTM observability stack to improve monitoring and tracing.",
    ],
    stack: [".NET Web API", "C#", "NUnit", "Grafana / LGTM"],
  },
];
