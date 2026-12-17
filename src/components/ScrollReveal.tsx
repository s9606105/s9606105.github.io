"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * 進場時淡入 + 上滑的觸發器。
 *
 * 原本靠 framer-motion 做這件事，但整個網站只有這一個地方用到它——為了
 * 一個「進入視窗時淡入」的效果拉進一整個動畫函式庫，換來的 bundle 增量
 * 划不來。IntersectionObserver 是瀏覽器原生 API，效果完全一樣：
 * 進入可視範圍前是 opacity:0 + 向下位移，進入後（只觸發一次）移除該
 * class，交給 CSS transition 做動畫。
 */
export default function ScrollReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // 使用者已經開啟「減少動態效果」時，直接顯示，不做進場動畫。
    // setTimeout 把 setState 挪到 effect 主體之外的 callback 裡執行——
    // react-hooks/set-state-in-effect 不允許在 effect 主體內同步呼叫
    // setState（會連鎖觸發重新渲染），這是專案裡處理這類情境的既有寫法。
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = setTimeout(() => setVisible(true), 0);
      return () => clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // 只觸發一次，跟原本 viewport.once 行為一致
        }
      },
      { rootMargin: "0px 0px -80px 0px" }, // 對齊原本 framer-motion 的 margin: "-80px"
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
