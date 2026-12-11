"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  tone?: "default" | "surface" | "green" | "coral";
}

const toneClasses: Record<NonNullable<BentoCardProps["tone"]>, string> = {
  default: "bg-surface-elevated border-border",
  surface: "bg-surface border-border",
  green: "bg-pixel-green/20 border-pixel-green/70",
  coral: "bg-retro-coral/20 border-retro-coral/70",
};

export function BentoCard({
  children,
  className,
  interactive = true,
  tone = "default",
}: BentoCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={
        interactive && !prefersReducedMotion
          ? { y: -3, transition: { duration: 0.18, ease: "easeOut" } }
          : undefined
      }
      className={cn(
        "rounded-2xl border p-6 shadow-[0_2px_10px_rgba(37,37,37,0.03)] transition-colors duration-200",
        interactive && "hover:border-fg/30 hover:shadow-[0_6px_20px_rgba(37,37,37,0.06)]",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
