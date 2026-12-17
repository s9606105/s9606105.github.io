"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";
import { contact } from "@/lib/content";

/**
 * App Router 的全域錯誤邊界。
 *
 * 沒有這個檔案時，任何 Server Component 拋出的例外都會落到 Next 自己的
 * 預設錯誤畫面——跟站內風格完全脫節，也不會給訪客任何「這不是你的問題」的
 * 訊號。這裡刻意跟 not-found.tsx 用同一套終端機視覺語言，讓 404 跟 500
 * 感覺是同一個網站設計出來的，不是兩套拼起來的東西。
 *
 * 必須是 Client Component——這是 Next 的規定，error boundary 只能用
 * `"use client"` 元件實作，因為它要能攔截渲染過程中的例外並提供互動
 * （這裡的重試按鈕）。
 */
export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 沒有接分析工具，所以這裡只印到瀏覽器主控台——至少開發時或訪客回報時
    // 看得到堆疊，而不是完全沉默。真的要做錯誤回報服務，這裡是要接進去的地方。
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="card-surface w-full max-w-xl rounded-xl shadow-2xl shadow-black/40">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-accent-warn/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
          <span className="ml-3 font-mono text-xs text-muted">
            ting@architect: ~
          </span>
        </div>
        <div className="px-5 py-6 font-mono text-sm leading-relaxed sm:text-base">
          <p>
            <span className="text-accent">$</span>{" "}
            <span className="text-foreground">render ./that-page</span>
          </p>
          <p className="mt-1 text-accent-warn">
            uncaught exception — this one&apos;s on the server, not you
          </p>
          <p className="mt-4">
            <span className="text-accent">$</span>{" "}
            <span className="text-foreground">status --code</span>
          </p>
          <p className="mt-1 text-accent-2">
            500 — something broke rendering this route
            {error.digest && (
              <span className="block text-xs text-muted">
                ref: {error.digest}
              </span>
            )}
          </p>
          <p className="mt-4">
            <span className="text-accent">$</span>{" "}
            <span className="caret-blink text-accent">▍</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <RefreshCw size={14} />
              try again
            </button>
            <a
              href={`mailto:${contact.email}`}
              className="text-xs text-muted underline decoration-dotted underline-offset-4 hover:text-accent"
            >
              still broken? email {contact.email}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
