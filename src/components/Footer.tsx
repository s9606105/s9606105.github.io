import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-6 font-mono text-xs text-muted">
        <div className="flex items-center gap-2">
          <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
          <span>systems: operational</span>
        </div>
        {/* A static export has no per-visitor server clock, and a client-side
            clock only ever showed "--:--:--" until hydration finished, so the
            clock was dropped rather than shown half-working. The year is the
            year of the build, which is what a static page can honestly say. */}
        <span>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </span>
      </div>
    </footer>
  );
}
