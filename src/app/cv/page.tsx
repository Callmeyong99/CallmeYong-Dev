import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EXPERIENCE_ENTRIES } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { PrintButton } from "@/components/ui/PrintButton";

export const metadata: Metadata = {
  title: `CV — ${PROFILE.name} | ${PROFILE.brand}`,
  description: `Curriculum Vitae for ${PROFILE.name} (${PROFILE.role}, ${PROFILE.location}).`,
};

export default function CvPage() {
  return (
    <div className="min-h-screen bg-bg px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-sm font-medium text-fg hover:bg-surface"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </Link>
          <PrintButton />
        </div>

        {/* Printable CV Sheet */}
        <main className="rounded-2xl border border-border bg-surface-elevated p-8 shadow-sm print:border-none print:bg-white print:p-0 print:shadow-none sm:p-10">
          <header className="border-b border-border pb-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {PROFILE.brand}
            </p>
            <h1 className="mt-1 font-heading text-3xl font-bold text-fg">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-base font-medium text-fg/85">
              {PROFILE.role} • {PROFILE.location}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted">
              <span>{PROFILE.email}</span>
              <span>{PROFILE.githubUrl}</span>
              <span>{PROFILE.availability}</span>
            </div>
          </header>

          <section className="mt-6 space-y-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-muted">
              Profile
            </h2>
            {PROFILE.aboutSummary.map((line, i) => (
              <p key={i} className="text-sm leading-relaxed text-fg/90">
                {line}
              </p>
            ))}
          </section>

          <section className="mt-6 space-y-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-muted">
              Technical Skills
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="rounded-xl border border-border p-3">
                  <h3 className="font-heading text-sm font-semibold text-fg">
                    {cat.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {cat.skills.join(" • ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 space-y-4">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-muted">
              Selected Projects
            </h2>
            <div className="space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-fg">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {project.status === "in-progress" ? "In Progress" : "Built"}
                    </span>
                  </div>
                  <p className="text-sm text-fg/85">{project.summary}</p>
                  <p className="font-mono text-xs text-muted">
                    Stack: {project.technologies.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {EXPERIENCE_ENTRIES.length > 0 && (
            <section className="mt-6 space-y-4">
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-muted">
                Experience
              </h2>
              <div className="space-y-4">
                {EXPERIENCE_ENTRIES.map((entry) => (
                  <div key={entry.id} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading text-base font-bold text-fg">
                        {entry.role} — {entry.organization}
                      </h3>
                      <span className="font-mono text-xs text-muted">
                        {entry.period}
                      </span>
                    </div>
                    <p className="text-sm text-fg/85">{entry.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
