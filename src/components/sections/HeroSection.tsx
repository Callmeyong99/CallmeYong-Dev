"use client";

import { ArrowRight, Mail, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { HeroTerminal } from "@/components/terminal/HeroTerminal";
import { PixelCharacter } from "@/components/pixel/PixelCharacter";
import { PixelSpark } from "@/components/pixel/PixelDecorations";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-pixel-grid"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            className="space-y-6 lg:col-span-6"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="green" mono>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-fg"
                />
                {PROFILE.availability}
              </Badge>
              <Badge tone="neutral" mono>
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {PROFILE.location}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2">
                <PixelSpark />
                <span className="font-pixel text-[10px] tracking-wider text-muted uppercase">
                  {PROFILE.brand} — {PROFILE.role}
                </span>
              </div>
              <h1 className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Hi, I&apos;m {PROFILE.name}.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {PROFILE.heroDescription}
              </p>
            </div>

            <p className="font-mono text-xs text-muted">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button href="#projects" variant="primary" size="lg">
                Explore My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#contact" variant="secondary" size="lg">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Retro Terminal + Pixel Mascot */}
          <motion.div
            className="relative lg:col-span-6"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <HeroTerminal />

            {/* Pixel Developer Mascot Badge */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-border bg-surface-elevated px-5 py-3.5 shadow-[0_2px_10px_rgba(37,37,37,0.03)]">
              <div className="space-y-1">
                <span className="font-pixel text-[9px] uppercase tracking-wider text-muted">
                  PLAYER_01
                </span>
                <p className="font-heading text-sm font-semibold text-fg">
                  {PROFILE.name}
                </p>
                <p className="font-mono text-xs text-muted">
                  {PROFILE.role} • {PROFILE.location}
                </p>
              </div>
              <PixelCharacter size={76} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
