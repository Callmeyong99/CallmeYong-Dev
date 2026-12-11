import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "neutral" | "green" | "coral" | "dark";

const toneStyles: Record<BadgeTone, string> = {
  neutral: "bg-surface text-fg border-border",
  green: "bg-pixel-green/35 text-fg border-pixel-green",
  coral: "bg-retro-coral/35 text-fg border-retro-coral",
  dark: "bg-fg text-bg border-fg",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  mono?: boolean;
  className?: string;
}

export function Badge({
  children,
  tone = "neutral",
  mono = false,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium leading-none",
        mono && "font-mono",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
