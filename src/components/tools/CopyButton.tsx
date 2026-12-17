"use client";

import { useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { copyText } from "@/lib/browser-capability";

export default function CopyButton({
  value,
  label = "copy",
}: {
  value: string;
  label?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function handleCopy() {
    if (!value) return;
    // copyText 會在 navigator.clipboard 不存在時（純 HTTP）自動退回 execCommand。
    // 兩條路都失敗才顯示失敗——安靜地什麼都不做是最糟的結果。
    const ok = await copyText(value);
    setState(ok ? "copied" : "failed");
    setTimeout(() => setState("idle"), 1500);
  }

  const copied = state === "copied";
  const failed = state === "failed";

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={!value}
      className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-40"
    >
      {copied ? <Check size={13} /> : failed ? <X size={13} /> : <Copy size={13} />}
      {copied ? "copied" : failed ? "select manually" : label}
    </button>
  );
}
