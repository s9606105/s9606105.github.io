"use client";

import { useMemo, useState } from "react";

type Segment = { text: string; isMatch: boolean };

function buildSegments(pattern: string, flags: string, text: string) {
  if (!pattern) return { segments: [{ text, isMatch: false }] as Segment[], matches: [], error: null };

  try {
    const re = new RegExp(pattern, flags.includes("g") ? flags : `${flags}g`);
    const matches: RegExpExecArray[] = [];
    let m: RegExpExecArray | null;
    let guard = 0;
    while ((m = re.exec(text)) !== null && guard < 1000) {
      matches.push(m);
      if (m[0].length === 0) re.lastIndex++;
      guard++;
    }

    const segments: Segment[] = [];
    let cursor = 0;
    for (const match of matches) {
      if (match.index > cursor) {
        segments.push({ text: text.slice(cursor, match.index), isMatch: false });
      }
      segments.push({ text: match[0], isMatch: true });
      cursor = match.index + match[0].length;
    }
    if (cursor < text.length) segments.push({ text: text.slice(cursor), isMatch: false });

    return { segments, matches, error: null };
  } catch (e) {
    return { segments: [{ text, isMatch: false }] as Segment[], matches: [], error: (e as Error).message };
  }
}

export default function RegexTool() {
  const [pattern, setPattern] = useState("\\b\\w+@\\w+\\.\\w+\\b");
  const [flagState, setFlagState] = useState({ i: false, m: false, s: false });
  const [text, setText] = useState("Contact: ting@example.com or backup@work.dev");

  const flags = Object.entries(flagState)
    .filter(([, on]) => on)
    .map(([f]) => f)
    .join("");

  const { segments, matches, error } = useMemo(
    () => buildSegments(pattern, flags, text),
    [pattern, flags, text]
  );

  return (
    <div className="flex flex-col gap-4">
      <input
        value={pattern}
        onChange={(e) => setPattern(e.target.value)}
        spellCheck={false}
        className="w-full rounded-md border border-border bg-background/40 px-3 py-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        placeholder="pattern, e.g. \\d+"
      />

      <div className="flex gap-4 font-mono text-xs text-muted">
        {(["i", "m", "s"] as const).map((f) => (
          <label key={f} className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={flagState[f]}
              onChange={(e) => setFlagState((prev) => ({ ...prev, [f]: e.target.checked }))}
            />
            {f}
          </label>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        spellCheck={false}
        className="w-full rounded-md border border-border bg-background/40 p-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
      />

      {error ? (
        <p className="rounded-md border border-accent-warn/40 bg-accent-warn/10 px-3 py-2 font-mono text-xs text-accent-warn">
          {error}
        </p>
      ) : (
        <>
          <div className="whitespace-pre-wrap rounded-md border border-border bg-background/40 p-3 font-mono text-sm leading-relaxed">
            {segments.map((seg, i) =>
              seg.isMatch ? (
                <mark key={i} className="rounded bg-accent/25 text-accent">
                  {seg.text}
                </mark>
              ) : (
                <span key={i} className="text-foreground">
                  {seg.text}
                </span>
              )
            )}
          </div>
          <p className="font-mono text-xs text-muted">
            {matches.length} match{matches.length === 1 ? "" : "es"}
          </p>
        </>
      )}
    </div>
  );
}
