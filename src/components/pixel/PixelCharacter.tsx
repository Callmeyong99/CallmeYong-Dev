"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PixelCharacterProps {
  className?: string;
  size?: number;
  label?: string;
}

/**
 * Original 16x16 pixel-art developer mascot for BYK.Dev.
 * Crisp-edge SVG grid using the portfolio palette.
 */
export function PixelCharacter({
  className,
  size = 112,
  label = "BYK.Dev pixel developer mascot",
}: PixelCharacterProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn("relative inline-flex flex-col items-center select-none", className)}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              y: [0, -4, 0],
            }
      }
      transition={
        prefersReducedMotion
          ? undefined
          : {
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        role="img"
        aria-label={label}
        className="pixelated drop-shadow-[0_4px_0_rgba(37,37,37,0.1)]"
      >
        {/* Hair */}
        <rect x="4" y="1" width="8" height="1" fill="#252525" />
        <rect x="3" y="2" width="10" height="2" fill="#252525" />
        <rect x="3" y="4" width="2" height="2" fill="#252525" />
        <rect x="11" y="4" width="2" height="2" fill="#252525" />

        {/* Face */}
        <rect x="5" y="4" width="6" height="5" fill="#F5D0B5" />
        <rect x="4" y="6" width="1" height="2" fill="#F5D0B5" />
        <rect x="11" y="6" width="1" height="2" fill="#F5D0B5" />

        {/* Retro Glasses */}
        <rect x="4" y="5" width="3" height="2" fill="#252525" />
        <rect x="9" y="5" width="3" height="2" fill="#252525" />
        <rect x="7" y="5" width="2" height="1" fill="#252525" />
        <rect x="5" y="5" width="1" height="1" fill="#A8DCA5" />
        <rect x="10" y="5" width="1" height="1" fill="#A8DCA5" />

        {/* Subtle Smile */}
        <rect x="7" y="8" width="2" height="1" fill="#C98A70" />

        {/* Hoodie (Pixel Green + Dark Collar) */}
        <rect x="4" y="9" width="8" height="1" fill="#252525" />
        <rect x="3" y="10" width="10" height="4" fill="#A8DCA5" />
        <rect x="3" y="10" width="1" height="4" fill="#252525" />
        <rect x="12" y="10" width="1" height="4" fill="#252525" />

        {/* Hoodie Strings & Pocket */}
        <rect x="6" y="10" width="1" height="2" fill="#F7F5EF" />
        <rect x="9" y="10" width="1" height="2" fill="#F7F5EF" />
        <rect x="5" y="12" width="6" height="2" fill="#8CC589" />

        {/* Hands holding mini pixel laptop */}
        <rect x="2" y="12" width="1" height="2" fill="#F5D0B5" />
        <rect x="13" y="12" width="1" height="2" fill="#F5D0B5" />
        <rect x="5" y="11" width="6" height="3" fill="#252525" />
        <rect x="6" y="12" width="4" height="1" fill="#F2B7A5" />

        {/* Boots */}
        <rect x="5" y="14" width="2" height="2" fill="#252525" />
        <rect x="9" y="14" width="2" height="2" fill="#252525" />
      </svg>

      {/* Pixel ground shadow */}
      <div
        aria-hidden="true"
        className="mt-1.5 h-1.5 w-14 rounded-full bg-fg/15"
      />
    </motion.div>
  );
}
