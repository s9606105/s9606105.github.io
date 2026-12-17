"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, profile } from "@/lib/content";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-mono text-sm font-medium text-foreground">
          <span className="text-accent">~/</span>
          {profile.name.toLowerCase()}
        </Link>
        {/* 沒有手機版選單，窄螢幕時項目不換行、改成可橫向捲動（捲軸隱藏），
            否則 "[ home ]" 這種標籤會被擠成好幾行。py-1 留給 focus 外框，
            overflow 會把超出邊界的外框裁掉。 */}
        <ul className="flex min-w-0 items-center gap-1 overflow-x-auto py-1 font-mono text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {nav.map((item, i) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const secondary = Boolean(item.secondary);
            // Side builds are set in a smaller, dimmer type so the pages that
            // make the hire-me case (about / writing / resume / contact) read
            // as the primary navigation.
            const className = `rounded-md px-3 py-1.5 transition-colors ${
              secondary ? "text-xs" : ""
            } ${
              active
                ? "text-accent"
                : secondary
                  ? "text-muted/60 hover:text-foreground"
                  : "text-muted hover:text-foreground"
            }`;
            const label = active ? `[ ${item.label} ]` : item.label;
            // A divider wherever primary <-> secondary flips between neighbours.
            const divider = i > 0 && Boolean(nav[i - 1].secondary) !== secondary;

            // Some destinations aren't Next routes — the chemistry platform is
            // a separate static export living in `public/`. Routing to it with
            // <Link> would have the client router try to resolve a page that
            // doesn't exist in this app, so those need a real navigation.
            return (
              <li key={item.href} className="flex shrink-0 items-center whitespace-nowrap">
                {divider && (
                  <span aria-hidden className="mx-1 h-4 w-px bg-border" />
                )}
                {item.standalone ? (
                  <a href={item.href} className={className}>
                    {label}
                  </a>
                ) : (
                  <Link href={item.href} className={className}>
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
