import { Database, Layers, Server, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { BentoCard } from "@/components/bento/BentoCard";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categoryIcons: Record<string, typeof Layers> = {
  frontend: Layers,
  backend: Server,
  database: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-y border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="02 / Skill Tree"
          title="Technical Stack & Tools"
          description="Core technologies I use to design, build, and ship full-stack applications."
          rightSlot={
            <span className="font-mono text-xs text-muted">
              4 branches • {SKILL_CATEGORIES.reduce((acc, c) => acc + c.skills.length, 0)} technologies
            </span>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = categoryIcons[category.id] ?? Layers;
            const badgeTone =
              category.accent === "green"
                ? "green"
                : category.accent === "coral"
                  ? "coral"
                  : "neutral";

            return (
              <BentoCard key={category.id} className="flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface">
                      <Icon className="h-5 w-5 text-fg" aria-hidden="true" />
                    </div>
                    <span className="font-pixel text-[8px] uppercase text-muted">
                      NODE
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-bold text-fg">
                      {category.title}
                    </h3>
                    <p className="text-xs text-muted">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <Badge tone={badgeTone} mono>
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </BentoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
