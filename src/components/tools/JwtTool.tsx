"use client";

import { useState } from "react";
import { ShieldAlert } from "lucide-react";

function base64UrlDecode(segment: string): string {
  const padded = segment
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(segment.length + ((4 - (segment.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function prettyJson(raw: string): string {
  return JSON.stringify(JSON.parse(raw), null, 2);
}

export default function JwtTool() {
  const [token, setToken] = useState("");

  const parts = token.trim().split(".");
  let header: string | null = null;
  let payload: string | null = null;
  let error: string | null = null;

  if (token.trim()) {
    if (parts.length !== 3) {
      error = "A JWT should have 3 dot-separated parts (header.payload.signature).";
    } else {
      try {
        header = prettyJson(base64UrlDecode(parts[0]));
        payload = prettyJson(base64UrlDecode(parts[1]));
      } catch {
        error = "Couldn't decode this token — check it's a valid JWT.";
      }
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <textarea
        value={token}
        onChange={(e) => setToken(e.target.value)}
        rows={4}
        spellCheck={false}
        placeholder="Paste a JWT (eyJ...)"
        className="w-full rounded-md border border-border bg-background/40 p-3 font-mono text-xs text-foreground focus:border-accent focus:outline-none"
      />

      <p className="flex items-start gap-2 rounded-md border border-accent-warn/40 bg-accent-warn/10 px-3 py-2 font-mono text-xs text-accent-warn">
        <ShieldAlert size={14} className="mt-0.5 shrink-0" />
        Decode only — the signature is never verified. Never treat
        what&apos;s shown here as trusted or authenticated.
      </p>

      {error && (
        <p className="rounded-md border border-accent-warn/40 bg-accent-warn/10 px-3 py-2 font-mono text-xs text-accent-warn">
          {error}
        </p>
      )}

      {header && payload && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-muted">
              header
            </p>
            <pre className="max-h-64 overflow-auto rounded-md border border-border bg-background/40 p-3 font-mono text-xs text-accent-2">
              {header}
            </pre>
          </div>
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-muted">
              payload
            </p>
            <pre className="max-h-64 overflow-auto rounded-md border border-border bg-background/40 p-3 font-mono text-xs text-accent-2">
              {payload}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
