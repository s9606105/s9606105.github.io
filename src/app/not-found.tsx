import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="card-surface w-full max-w-xl rounded-xl shadow-2xl shadow-black/40">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-accent-warn/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
          <span className="ml-3 font-mono text-xs text-muted">
            ting@architect: ~
          </span>
        </div>
        <div className="px-5 py-6 font-mono text-sm leading-relaxed sm:text-base">
          <p>
            <span className="text-accent">$</span>{" "}
            <span className="text-foreground">cd ./that-page</span>
          </p>
          <p className="mt-1 text-accent-warn">
            cd: no such file or directory
          </p>
          <p className="mt-4">
            <span className="text-accent">$</span>{" "}
            <span className="text-foreground">status --code</span>
          </p>
          <p className="mt-1 text-accent-2">
            404 — this route was never provisioned
          </p>
          <p className="mt-4">
            <span className="text-accent">$</span>{" "}
            <span className="caret-blink text-accent">▍</span>
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft size={14} />
            back home
          </Link>
        </div>
      </div>
    </main>
  );
}
