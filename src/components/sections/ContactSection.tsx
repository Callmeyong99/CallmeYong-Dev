import Link from "next/link";
import { ArrowUpRight, Download, Mail, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SocialLink } from "@/types/portfolio";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const iconMap: Record<SocialLink["kind"], React.ComponentType<{ className?: string }>> = {
  email: Mail,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  cv: Download,
};

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="05 / Connect"
        title="Let's Work Together"
        description="Interested in collaborating or hiring for a remote Full-Stack Developer role? Reach out through any channel below."
      />

      {/* Terminal-inspired Contact Panel */}
      <div className="overflow-hidden rounded-2xl border border-fg/80 bg-[#1E1E1C] text-[#F7F5EF] shadow-[6px_6px_0px_0px_rgba(37,37,37,0.14)]">
        {/* Window Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#2A2A27] px-5 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[#B7B3A8]">
            <Terminal className="h-4 w-4 text-pixel-green" aria-hidden="true" />
            <span>contact-panel.sh</span>
          </div>
          <span className="font-pixel text-[8px] text-pixel-green">ONLINE</span>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Terminal Prompt Message */}
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs text-pixel-green">
              visitor@bykdev:~$ ./send-message --to &quot;{PROFILE.name}&quot;
            </p>
            <h3 className="font-heading text-2xl font-bold text-[#F7F5EF]">
              Open for remote roles &amp; technical collaborations.
            </h3>
            <p className="text-sm leading-relaxed text-[#B7B3A8]">
              Based in {PROFILE.location} (UTC+8). Feel free to email me directly, explore my repositories on GitHub, or review my CV.
            </p>
          </div>

          {/* Action Channels Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {PROFILE.socials.map((item) => {
              const Icon = iconMap[item.kind];
              const isInternalRoute =
                item.href.startsWith("/") && !item.href.endsWith(".pdf");

              const cardContent = (
                <>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-pixel-green">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#77746D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pixel-green"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-3 space-y-0.5">
                    <p className="font-heading text-sm font-semibold text-[#F7F5EF]">
                      {item.label}
                    </p>
                    <p className="truncate font-mono text-xs text-[#A7A39A]">
                      {item.handle}
                    </p>
                  </div>
                </>
              );

              const cardClasses =
                "group flex flex-col justify-between rounded-xl border border-white/12 bg-[#262623] p-4 transition-colors hover:border-pixel-green/60 hover:bg-[#2C2C28]";

              if (isInternalRoute) {
                return (
                  <Link key={item.label} href={item.href} className={cardClasses}>
                    {cardContent}
                  </Link>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  download={item.kind === "cv" ? "Kong Bang Yong - CV.pdf" : undefined}
                  target={item.kind === "email" ? undefined : "_blank"}
                  rel={item.kind === "email" ? undefined : "noopener noreferrer"}
                  className={cardClasses}
                >
                  {cardContent}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
