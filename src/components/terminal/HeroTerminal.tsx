"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface TerminalEntry {
  command: string;
  output: string;
  accent?: boolean;
}

const ENTRIES: TerminalEntry[] = [
  { command: "whoami", output: PROFILE.name },
  { command: "role", output: PROFILE.role },
  { command: "location", output: PROFILE.location },
  { command: "status", output: PROFILE.availability, accent: true },
];

export function HeroTerminal() {
  const prefersReducedMotion = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];

    ENTRIES.forEach((_, idx) => {
      const timer = setTimeout(() => {
        setVisibleLines(idx + 1);
      }, 380 + idx * 420);
      timers.push(timer);
    });

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [prefersReducedMotion]);

  const displayedCount = prefersReducedMotion ? ENTRIES.length : visibleLines;

  return (
    <div
      className="overflow-hidden rounded-2xl border border-fg/80 bg-[#1E1E1C] text-[#F7F5EF] shadow-[6px_6px_0px_0px_rgba(37,37,37,0.14)]"
      role="region"
      aria-label="BYK.Dev interactive terminal profile"
    >
      {/* Retro OS Window Title Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#2A2A27] px-4 py-2.5">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-retro-coral" />
          <span className="h-3 w-3 rounded-full bg-[#E9D8A6]" />
          <span className="h-3 w-3 rounded-full bg-pixel-green" />
        </div>
        <span className="font-mono text-[11px] tracking-wide text-[#B7B3A8]">
          BYK.DEV OS [Version 1.0]
        </span>
        <span className="font-pixel text-[8px] text-pixel-green">READY</span>
      </div>

      {/* Terminal Body */}
      <div className="space-y-3 p-5 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
        <div className="space-y-0.5 text-[#A7A39A]">
          <p>&gt; booting system...</p>
          <p>&gt; loading developer profile...</p>
        </div>

        <div className="space-y-2.5 pt-1">
          {ENTRIES.slice(0, displayedCount).map((entry) => (
            <div key={entry.command} className="space-y-0.5">
              <p className="text-[#B7B3A8]">
                <span className="text-pixel-green">visitor@bykdev</span>
                <span className="text-[#77746D]">:~$</span>{" "}
                <span className="text-[#F7F5EF]">{entry.command}</span>
              </p>
              <p
                className={
                  entry.accent
                    ? "pl-2 font-medium text-pixel-green"
                    : "pl-2 text-[#F7F5EF]"
                }
              >
                {entry.output}
              </p>
            </div>
          ))}
        </div>

        {/* Active Prompt with Blinking Cursor */}
        <div className="flex items-center gap-1 pt-1 text-[#B7B3A8]">
          <span className="text-pixel-green">visitor@bykdev</span>
          <span className="text-[#77746D]">:~$</span>
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-4 w-2 bg-pixel-green motion-safe:animate-pulse"
          />
        </div>
      </div>
    </div>
  );
}
