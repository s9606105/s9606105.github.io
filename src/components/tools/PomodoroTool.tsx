"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

type Mode = "focus" | "short" | "long";

const LABELS: Record<Mode, string> = {
  focus: "Focus",
  short: "Short break",
  long: "Long break",
};

const DEFAULT_MINUTES: Record<Mode, number> = {
  focus: 25,
  short: 5,
  long: 15,
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function playBeep(ctxRef: React.MutableRefObject<AudioContext | null>) {
  try {
    const ctx = ctxRef.current ?? new AudioContext();
    ctxRef.current = ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 880;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    // audio unavailable; fail silently
  }
}

export default function PomodoroTool() {
  const [minutes, setMinutes] = useState(DEFAULT_MINUTES);
  const [mode, setMode] = useState<Mode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_MINUTES.focus * 60);
  const [running, setRunning] = useState(false);
  const [completedToday, setCompletedToday] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const id = setTimeout(() => {
      const stored = localStorage.getItem(`pomodoro:${todayKey()}`);
      setCompletedToday(stored ? Number(stored) : 0);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (secondsLeft !== 0 || !running) return;
    const id = setTimeout(() => {
      setRunning(false);
      playBeep(audioCtxRef);

      if (mode === "focus") {
        const next = completedToday + 1;
        setCompletedToday(next);
        localStorage.setItem(`pomodoro:${todayKey()}`, String(next));
        switchMode(next % 4 === 0 ? "long" : "short");
      } else {
        switchMode("focus");
      }
    }, 0);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, running]);

  function switchMode(next: Mode) {
    setMode(next);
    setSecondsLeft(minutes[next] * 60);
  }

  function updateDuration(m: Mode, value: number) {
    const clamped = Math.max(1, Math.min(120, value || 1));
    setMinutes((prev) => ({ ...prev, [m]: clamped }));
    if (mode === m && !running) setSecondsLeft(clamped * 60);
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(LABELS) as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => {
              setRunning(false);
              switchMode(m);
            }}
            className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-colors ${
              mode === m
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-muted hover:text-foreground"
            }`}
          >
            {LABELS[m]}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 py-6">
        <span className="font-display text-6xl font-semibold tabular-nums text-glow">
          {mm}:{ss}
        </span>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setRunning((r) => !r)}
            className="flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-background transition-transform hover:scale-[1.03]"
          >
            {running ? <Pause size={16} /> : <Play size={16} />}
            {running ? "pause" : "start"}
          </button>
          <button
            onClick={() => {
              setRunning(false);
              switchMode(mode);
            }}
            className="flex items-center gap-2 rounded-md border border-border px-4 py-2.5 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <RotateCcw size={15} />
            reset
          </button>
        </div>
        <p className="font-mono text-xs text-muted">
          {completedToday} focus session{completedToday === 1 ? "" : "s"} completed today
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {(Object.keys(LABELS) as Mode[]).map((m) => (
          <label key={m} className="flex flex-col gap-1 font-mono text-xs text-muted">
            {LABELS[m]} (min)
            <input
              type="number"
              min={1}
              max={120}
              value={minutes[m]}
              onChange={(e) => updateDuration(m, Number(e.target.value))}
              className="rounded-md border border-border bg-background/40 px-3 py-2 text-foreground focus:border-accent focus:outline-none"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
