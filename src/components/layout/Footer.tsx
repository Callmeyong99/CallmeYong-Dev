import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="font-mono text-xs text-muted">
          © {PROFILE.brand} — Built with curiosity and code.
        </p>
        <p className="text-xs text-muted">
          {PROFILE.tagline}
        </p>
      </div>
    </footer>
  );
}
