import { cn } from "@/lib/utils";

export function PixelCornerAccent({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 5 5"
      aria-hidden="true"
      className={cn("pixelated text-fg/20", className)}
    >
      <rect x="0" y="0" width="1" height="1" fill="currentColor" />
      <rect x="1" y="0" width="1" height="1" fill="currentColor" />
      <rect x="0" y="1" width="1" height="1" fill="currentColor" />
      <rect x="2" y="2" width="1" height="1" fill="#A8DCA5" />
    </svg>
  );
}

export function PixelSpark({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 5 5"
      aria-hidden="true"
      className={cn("pixelated", className)}
    >
      <rect x="2" y="0" width="1" height="1" fill="#F2B7A5" />
      <rect x="2" y="4" width="1" height="1" fill="#F2B7A5" />
      <rect x="0" y="2" width="1" height="1" fill="#F2B7A5" />
      <rect x="4" y="2" width="1" height="1" fill="#F2B7A5" />
      <rect x="2" y="2" width="1" height="1" fill="#252525" />
    </svg>
  );
}
