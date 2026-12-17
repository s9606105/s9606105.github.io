"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import NetworkCanvas from "./NetworkCanvas";
import { profile, stats } from "@/lib/content";

function useBootSequence(lines: readonly string[], speed = 26, lineDelay = 320) {
  const [renderedLines, setRenderedLines] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (currentIndex >= lines.length) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      const id = setTimeout(() => {
        setRenderedLines([...lines]);
        setCurrentIndex(lines.length);
      }, 0);
      return () => clearTimeout(id);
    }

    const target = lines[currentIndex];
    let charIndex = 0;

    const interval = setInterval(() => {
      charIndex++;
      setCurrentText(target.slice(0, charIndex));
      if (charIndex >= target.length) {
        clearInterval(interval);
        setTimeout(() => {
          setRenderedLines((prev) => [...prev, target]);
          setCurrentText("");
          setCurrentIndex((i) => i + 1);
        }, lineDelay);
      }
    }, speed);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const done = currentIndex >= lines.length;
  return { renderedLines, currentText, currentIndex, done };
}

export default function Hero() {
  const { renderedLines, currentText, currentIndex, done } = useBootSequence(
    profile.bootLines
  );

  const lineStyle = (index: number) => (index % 2 === 0 ? "command" : "output");

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <NetworkCanvas />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/20 via-background/70 to-background" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
        <div>
          <p className="font-mono text-sm text-accent-2">system online</p>
          <h1 className="font-display mt-3 text-5xl font-semibold tracking-tight text-glow sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted sm:text-xl">
            {profile.role} — <span className="text-foreground">{profile.tagline}</span>
          </p>
        </div>

        <div className="card-surface w-full max-w-2xl rounded-xl shadow-2xl shadow-black/40">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-accent-warn/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
            <span className="ml-3 font-mono text-xs text-muted">
              ting@architect: ~
            </span>
          </div>
          <div className="min-h-[168px] px-5 py-4 font-mono text-sm leading-relaxed sm:text-base">
            {renderedLines.map((line, i) => (
              <div key={i}>
                {lineStyle(i) === "command" ? (
                  <span>
                    <span className="text-accent">$</span>{" "}
                    <span className="text-foreground">{line}</span>
                  </span>
                ) : (
                  <span className="text-accent-2">{line}</span>
                )}
              </div>
            ))}

            {!done && (
              <div>
                {lineStyle(currentIndex) === "command" ? (
                  <span>
                    <span className="text-accent">$</span>{" "}
                    <span className="text-foreground">{currentText}</span>
                  </span>
                ) : (
                  <span className="text-accent-2">{currentText}</span>
                )}
                <span className="caret-blink text-accent">▍</span>
              </div>
            )}
            {done && <span className="caret-blink text-accent">▍</span>}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-10 gap-y-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-semibold text-foreground">
                {stat.value}
              </p>
              <p className="font-mono text-xs text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-background transition-transform hover:scale-[1.03]"
          >
            view work
          </a>
          <Link
            href="/contact"
            className="rounded-md border border-border px-5 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            get in touch
          </Link>
          <Link
            href="/about"
            className="flex items-center gap-1 font-mono text-sm text-muted transition-colors hover:text-accent"
          >
            more about me
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <a
        href="#work"
        aria-label="Scroll to work section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted hover:text-accent sm:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
