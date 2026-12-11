import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_ENTRIES } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { BentoCard } from "@/components/bento/BentoCard";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-y border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="04 / Timeline"
          title="Experience"
          description="Career milestones and engineering background."
        />

        {EXPERIENCE_ENTRIES.length > 0 ? (
          <ol className="relative space-y-6 border-l-2 border-border pl-6 sm:pl-8">
            {EXPERIENCE_ENTRIES.map((entry) => (
              <li key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-sm border-2 border-fg bg-pixel-green sm:-left-[39px]"
                />
                <BentoCard>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-fg">
                        {entry.role}
                      </h3>
                      <p className="text-sm font-medium text-fg/80">
                        {entry.organization}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {entry.period}
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {entry.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {entry.summary}
                  </p>

                  {entry.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-fg/90">
                      {entry.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-fg/60"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.stack && entry.stack.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-4">
                      {entry.stack.map((tech) => (
                        <Badge key={tech} tone="neutral" mono>
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}
                </BentoCard>
              </li>
            ))}
          </ol>
        ) : (
          <div className="relative border-l-2 border-border pl-6 sm:pl-8">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-sm border-2 border-fg bg-pixel-green sm:-left-[39px]"
              />
              <BentoCard className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="green" mono>
                      Current Status
                    </Badge>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {PROFILE.location}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-fg">
                    {PROFILE.availability}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted">
                    Building full-stack web applications and operational tools while seeking remote Full-Stack Developer opportunities with international engineering teams.
                  </p>
                </div>

                <div className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 font-mono text-xs text-fg">
                  <Briefcase className="h-4 w-4 text-fg" aria-hidden="true" />
                  <span>Full-Stack Developer</span>
                </div>
              </BentoCard>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
