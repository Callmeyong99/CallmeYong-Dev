import { Download, Globe2, MapPin, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BentoCard } from "@/components/bento/BentoCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PixelCornerAccent } from "@/components/pixel/PixelDecorations";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="01 / About Me"
        title="Turning ideas into practical software"
        description="Full-stack engineering with a clean, structured approach from database schema to user interface."
      />

      <div className="grid gap-5 md:grid-cols-12">
        {/* Main Bio Card */}
        <BentoCard className="relative flex flex-col justify-between md:col-span-7">
          <PixelCornerAccent className="absolute right-5 top-5" />
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-fg">
              <Sparkles className="h-3.5 w-3.5 text-fg" aria-hidden="true" />
              Developer Profile
            </div>
            {PROFILE.aboutSummary.map((paragraph, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-fg/90 sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
            <Button href={PROFILE.cvHref} external download="Kong Bang Yong - CV.pdf" variant="primary" size="md">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </Button>
            <Button href="#contact" variant="secondary" size="md">
              Get in touch
            </Button>
          </div>
        </BentoCard>

        {/* Right Bento Stack */}
        <div className="grid gap-5 md:col-span-5">
          <BentoCard tone="green" className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-wider text-fg/70">
                Remote Availability
              </span>
              <h3 className="font-heading text-lg font-bold text-fg">
                {PROFILE.availability}
              </h3>
              <p className="text-sm text-fg/80">
                Ready to collaborate asynchronously across time zones with international teams.
              </p>
            </div>
            <div className="rounded-xl border border-fg/20 bg-bg/80 p-2.5">
              <Globe2 className="h-5 w-5 text-fg" aria-hidden="true" />
            </div>
          </BentoCard>

          <BentoCard tone="surface" className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-wider text-muted">
                Based In
              </span>
              <h3 className="font-heading text-lg font-bold text-fg">
                {PROFILE.location}
              </h3>
              <p className="text-sm text-muted">
                UTC+8 timezone — strong overlap with APAC and convenient handoffs for EMEA &amp; global remote teams.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-elevated p-2.5">
              <MapPin className="h-5 w-5 text-fg" aria-hidden="true" />
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
