"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";

export default function JsonTool() {
  const [input, setInput] = useState('{\n  "hello": "world"\n}');
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function run(minify: boolean) {
    try {
      const parsed = JSON.parse(input);
      setOutput(minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2));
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
        rows={8}
        spellCheck={false}
        className="w-full rounded-md border border-border bg-background/40 p-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        placeholder="Paste JSON here"
      />

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => run(false)}
          className="rounded-md bg-accent px-4 py-2 font-mono text-xs font-medium text-background transition-transform hover:scale-[1.03]"
        >
          format
        </button>
        <button
          onClick={() => run(true)}
          className="rounded-md border border-border px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          minify
        </button>
        {output && <CopyButton value={output} />}
      </div>

      {error && (
        <p className="rounded-md border border-accent-warn/40 bg-accent-warn/10 px-3 py-2 font-mono text-xs text-accent-warn">
          {error}
        </p>
      )}

      {output && (
        <pre className="max-h-80 overflow-auto rounded-md border border-border bg-background/40 p-3 font-mono text-sm text-accent-2">
          {output}
        </pre>
      )}
    </div>
  );
}
