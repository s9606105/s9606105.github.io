"use client";

import { useEffect, useState } from "react";
import CopyButton from "./CopyButton";

function toDate(raw: string): Date | null {
  const trimmed = raw.trim();
  if (!/^-?\d+$/.test(trimmed)) return null;
  const num = Number(trimmed);
  // 10 digits ~ seconds, more than that ~ milliseconds
  const ms = trimmed.replace("-", "").length <= 10 ? num * 1000 : num;
  const date = new Date(ms);
  return Number.isNaN(date.getTime()) ? null : date;
}

export default function TimestampTool() {
  const [now, setNow] = useState(() => Math.floor(Date.now() / 1000));
  const [input, setInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [datetimeLocal, setDatetimeLocal] = useState("");

  useEffect(() => {
    const id = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const parsed = toDate(input);

  function useNow() {
    setInput(String(now));
  }

  function fromPicker() {
    if (!datetimeLocal) return;
    const date = new Date(datetimeLocal);
    if (Number.isNaN(date.getTime())) return;
    setInput(String(Math.floor(date.getTime() / 1000)));
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-sm text-muted">now:</span>
        <span className="font-mono text-sm text-accent">{now}</span>
        <button
          onClick={useNow}
          className="rounded-md border border-border px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          use now
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <label className="font-mono text-xs text-muted">timestamp (seconds or ms)</label>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full rounded-md border border-border bg-background/40 px-3 py-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </div>

      {parsed ? (
        <div className="flex flex-col gap-2 rounded-md border border-border bg-background/40 p-4 font-mono text-sm">
          <Row label="ISO 8601" value={parsed.toISOString()} />
          <Row label="Local" value={parsed.toString()} />
          <Row label="UTC" value={parsed.toUTCString()} />
        </div>
      ) : (
        <p className="font-mono text-xs text-accent-warn">
          Enter a valid integer timestamp.
        </p>
      )}

      <div className="flex flex-wrap items-end gap-3 border-t border-border pt-5">
        <label className="flex flex-col gap-2 font-mono text-xs text-muted">
          pick a date/time
          <input
            type="datetime-local"
            value={datetimeLocal}
            onChange={(e) => setDatetimeLocal(e.target.value)}
            className="rounded-md border border-border bg-background/40 px-3 py-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <button
          onClick={fromPicker}
          className="rounded-md border border-border px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          → to timestamp
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted">{label}</span>
      <span className="flex items-center gap-2 text-accent-2">
        {value}
        <CopyButton value={value} label="" />
      </span>
    </div>
  );
}
