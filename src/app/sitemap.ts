import type { MetadataRoute } from "next";
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { siteUrl } from "@/lib/content";
import { articles } from "@/lib/writing";

/**
 * 列出化學平台（靜態匯出，位於 public/chem）底下所有真正的頁面。
 *
 * 這裡曾經只列 `/chem` 一個入口，底下 127 個頁面（週期表、各元素頁、
 * 反應資料庫……）完全不在 sitemap 裡——不是刻意的，是因為那是另一個
 * 專案的建置產物，這支腳本原本沒有辦法看到它有哪些頁面。現在直接掃描
 * `public/chem` 底下的 `index.html`：平台匯出時用 `trailingSlash: true`，
 * 每個真正的頁面都會是一個獨立目錄底下的 `index.html`，因此掃描到的
 * 目錄路徑本身就是網址路徑。
 *
 * 排除規則：
 *   - `_next/**`：建置產物（JS/CSS/字型），不是頁面
 *   - `404/`：錯誤頁，不該被索引
 *   - 根目錄的 `index.html`：對應 `/chem`，已經在下面的 routes 手動列過，
 *     這裡跳過避免重複
 */
function chemPages(): string[] {
  const root = join(process.cwd(), "public", "chem");
  const paths: string[] = [];

  function walk(dir: string) {
    let entries: string[];
    try {
      entries = readdirSync(dir);
    } catch {
      return; // public/chem 不存在（例如尚未跑過 sync:chem）——安靜跳過
    }
    for (const name of entries) {
      const full = join(dir, name);
      let stat: ReturnType<typeof statSync>;
      try {
        stat = statSync(full);
      } catch {
        continue;
      }
      if (stat.isDirectory()) {
        if (name === "_next" || name === "404") continue;
        walk(full);
      } else if (name === "index.html") {
        const rel = relative(root, dir).split(sep).filter(Boolean);
        if (rel.length === 0) continue; // 根目錄的 index.html = /chem，routes 裡已經有了
        paths.push(`/chem/${rel.join("/")}/`);
      }
    }
  }

  walk(root);
  return paths.sort();
}

// Required by `output: "export"`: metadata routes must be prerendered.
export const dynamic = "force-static";

/**
 * The site is exported with `trailingSlash: true` and served by GitHub Pages,
 * which 301-redirects `/about` to `/about/`. List the final URL so crawlers
 * never have to follow a redirect to reach a listed page.
 */
const abs = (path: string) =>
  path === "" || path === "/" ? siteUrl : `${siteUrl}${path.replace(/\/+$/, "")}/`;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/chem",
    "/tools",
    "/resume",
    "/contact",
  ].map(
    (path) => ({
      url: abs(path),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );

  // Drafts are readable by URL but shouldn't be advertised to crawlers as
  // finished writing — they show up here only once `draft` flips to false.
  const posts = articles
    .filter((a) => !a.draft)
    .map((a) => ({
      url: abs(`/writing/${a.slug}`),
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }));

  // 化學平台的內容更新頻率跟主站不同（整批重新匯出，不是逐頁編輯），
  // 優先度也低一階——這是輔助內容，不是主站要推的東西。
  const chem = chemPages().map((path) => ({
    url: abs(path),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...routes, ...posts, ...chem];
}
