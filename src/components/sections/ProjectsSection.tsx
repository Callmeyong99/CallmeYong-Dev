import { CheckCircle2, Clock, FolderGit2, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { BentoCard } from "@/components/bento/BentoCard";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="03 / Quest Board"
        title="Featured Projects"
        description="Selected systems and applications focused on clean architecture, security, and practical workflows."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project) => {
          const isInProgress = project.status === "in-progress";

          return (
            <BentoCard
              key={project.id}
              className="flex flex-col justify-between gap-6"
              tone={isInProgress ? "surface" : "default"}
            >
              <div className="space-y-4">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-[9px] uppercase tracking-wider text-muted">
                    {project.code}
                  </span>
                  {isInProgress ? (
                    <Badge tone="coral" mono>
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      In Progress
                    </Badge>
                  ) : (
                    <Badge tone="green" mono>
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Built
                    </Badge>
                  )}
                </div>

                {/* Title & Summary */}
                <div className="space-y-2">
                  <h3 className="font-heading text-xl font-bold leading-snug text-fg">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                </div>

                {/* Technical Highlights */}
                <div className="space-y-2 pt-1">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-fg/70">
                    Highlights
                  </span>
                  <ul className="space-y-1.5 text-sm text-fg/90">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-fg/60"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack Footer */}
              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} tone="neutral" mono>
                      {tech}
                    </Badge>
                  ))}
                </div>

                {(project.repoUrl || project.liveUrl) && (
                  <div className="flex flex-wrap gap-3 pt-1">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-fg underline-offset-4 hover:underline"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Repository
                      </a>
                    ) : null}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-fg underline-offset-4 hover:underline"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                )}
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}
