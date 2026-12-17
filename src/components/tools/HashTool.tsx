"use client";

import { useEffect, useState } from "react";
import CopyButton from "./CopyButton";
import { hasSubtleCrypto } from "@/lib/browser-capability";

const ALGORITHMS = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;
type Algorithm = (typeof ALGORITHMS)[number];

function bufferToHex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export default function HashTool() {
  const [input, setInput] = useState("Ting");
  const [algorithm, setAlgorithm] = useState<Algorithm>("SHA-256");
  const [digest, setDigest] = useState("");
  // crypto.subtle 在非安全內容（用 IP 走純 HTTP）下是 undefined。
  // 雜湊沒有像 UUID 那樣的替代路徑，所以這裡只能明講原因，不能假裝沒事。
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const id = setTimeout(async () => {
      if (!hasSubtleCrypto()) {
        if (!cancelled) {
          setAvailable(false);
          setDigest("");
        }
        return;
      }
      if (!cancelled) setAvailable(true);
      if (!input) {
        setDigest("");
        return;
      }
      const bytes = new TextEncoder().encode(input);
      const hash = await crypto.subtle.digest(algorithm, bytes);
      if (!cancelled) setDigest(bufferToHex(hash));
    }, 150);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [input, algorithm]);

  return (
    <div className="flex flex-col gap-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={4}
        spellCheck={false}
        className="w-full rounded-md border border-border bg-background/40 p-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
      />

      <div className="flex flex-wrap gap-2">
        {ALGORITHMS.map((alg) => (
          <button
            key={alg}
            onClick={() => setAlgorithm(alg)}
            className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-colors ${
              algorithm === alg
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-muted hover:text-foreground"
            }`}
          >
            {alg}
          </button>
        ))}
      </div>

      {!available && (
        <div className="rounded-md border border-accent-warn/40 bg-accent-warn/5 p-3 font-mono text-xs leading-relaxed text-accent-warn">
          <p className="mb-1.5 font-semibold">Web Crypto unavailable on this connection</p>
          <p className="text-muted">
            Browsers expose <code>crypto.subtle</code> only in a secure context —
            HTTPS, or localhost. This page is being served over plain HTTP from a
            non-local address, so the API simply isn&apos;t there. Every other tool
            here still works; hashing is the one that genuinely cannot be
            polyfilled without shipping a crypto implementation, which would be a
            worse trade than waiting for a certificate.
          </p>
        </div>
      )}

      {digest && (
        <div className="flex flex-col gap-2">
          <p className="break-all rounded-md border border-border bg-background/40 p-3 font-mono text-sm text-accent-2">
            {digest}
          </p>
          <div>
            <CopyButton value={digest} />
          </div>
        </div>
      )}

      <p className="font-mono text-xs text-muted">
        Computed locally via the browser&apos;s Web Crypto API — nothing is sent
        anywhere. MD5 isn&apos;t offered on purpose; it&apos;s broken for anything
        security-sensitive.
      </p>
    </div>
  );
}
