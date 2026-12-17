"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";

function toBase64(str: string) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary);
}

function fromBase64(str: string) {
  const binary = atob(str);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

type Action = {
  label: string;
  run: (input: string) => string;
};

const ACTIONS: Action[] = [
  { label: "base64 encode", run: toBase64 },
  { label: "base64 decode", run: fromBase64 },
  { label: "url encode", run: encodeURIComponent },
  { label: "url decode", run: decodeURIComponent },
];

export default function Base64Tool() {
  const [input, setInput] = useState("Hello, 世界!");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function run(action: Action) {
    try {
      setOutput(action.run(input));
      setError(null);
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={4}
        spellCheck={false}
        className="w-full rounded-md border border-border bg-background/40 p-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
      />

      <div className="flex flex-wrap gap-3">
        {ACTIONS.map((action) => (
          <button
            key={action.label}
            onClick={() => run(action)}
            className="rounded-md border border-border px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {action.label}
          </button>
        ))}
      </div>

      {error && (
        <p className="rounded-md border border-accent-warn/40 bg-accent-warn/10 px-3 py-2 font-mono text-xs text-accent-warn">
          {error}
        </p>
      )}

      {output && (
        <div className="flex flex-col gap-2">
          <textarea
            readOnly
            value={output}
            rows={4}
            className="w-full rounded-md border border-border bg-background/40 p-3 font-mono text-sm text-accent-2"
          />
          <div>
            <CopyButton value={output} />
          </div>
        </div>
      )}
    </div>
  );
}
