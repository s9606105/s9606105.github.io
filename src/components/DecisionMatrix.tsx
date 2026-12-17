"use client";

import { useState } from "react";
import { decisionMatrix } from "@/lib/content";

export default function DecisionMatrix() {
  const [selected, setSelected] = useState(0);
  const criterion = decisionMatrix.criteria[selected];

  return (
    <div className="mt-6 rounded-lg border border-border bg-background/40 p-5">
      <p className="font-mono text-xs uppercase tracking-wide text-muted">
        {decisionMatrix.heading}
      </p>
      <p className="mt-1 text-xs text-muted">{decisionMatrix.subheading}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {decisionMatrix.criteria.map((c, i) => (
          <button
            key={c.name}
            onClick={() => setSelected(i)}
            className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-colors ${
              selected === i
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-muted hover:border-accent/50 hover:text-foreground"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-accent/30 bg-accent/5 p-4">
          <p className="font-mono text-xs font-semibold text-accent">EMBED</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            {criterion.embed}
          </p>
        </div>
        <div className="rounded-lg border border-accent-2/30 bg-accent-2/5 p-4">
          <p className="font-mono text-xs font-semibold text-accent-2">
            REFERENCE
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            {criterion.reference}
          </p>
        </div>
      </div>
    </div>
  );
}
