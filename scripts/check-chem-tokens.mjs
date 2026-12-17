#!/usr/bin/env node
/**
 * 設計代幣漂移檢查
 * -----------------------------------------------------------------------------
 * TingWeb 跟化學平台（../game）各自維護一份 globals.css 的顏色代幣，數值目前手動
 * 對齊（見 CHEM-PLATFORM.md「設計語言統一」）。手動同步沒有防呆機制——這支腳本
 * 就是那個防呆：讀兩邊的 :root 區塊，用已知的命名對應表逐一比對數值，
 * 兩邊不一致就報錯並列出差異，而不是靜靜地讓視覺兩年後悄悄分岔。
 *
 * 用法：
 *   node scripts/check-chem-tokens.mjs                  → 用預設路徑 ../game
 *   node scripts/check-chem-tokens.mjs --source /path    → 指定化學平台原始碼位置
 *
 * 這不是建置的一部分（顏色對不對不該擋部署），而是像 check:todos 一樣，
 * 開發時／CI 裡主動跑一下的健康檢查。
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..");

const sourceFlag = process.argv.find((a) => a.startsWith("--source="));
const gameRoot = sourceFlag
  ? resolve(sourceFlag.slice("--source=".length))
  : resolve(repoRoot, "..", "game");

const tingwebCssPath = join(repoRoot, "src/app/globals.css");
const gameCssPath = join(gameRoot, "src/app/globals.css");

if (!existsSync(gameCssPath)) {
  console.log(
    `找不到化學平台的 globals.css（試過 ${gameCssPath}）。\n` +
      "跳過代幣檢查——這通常代表平台原始碼不在預設位置，用 --source=/path/to/game 指定。",
  );
  process.exit(0);
}

/**
 * 只解析頂層 `:root { ... }` 區塊裡的變數，忽略 @media 底下針對深色/淺色模式
 * 的覆寫——那些是刻意分歧的（例如淺色模式），不是要對齊的對象。
 */
function parseRootVars(cssText) {
  const rootMatch = cssText.match(/:root\s*\{([^}]*)\}/);
  if (!rootMatch) return {};
  const vars = {};
  for (const line of rootMatch[1].split("\n")) {
    const m = line.match(/--([\w-]+)\s*:\s*([^;]+);/);
    if (m) vars[m[1]] = m[2].trim();
  }
  return vars;
}

// 左邊是 TingWeb 的變數名，右邊是化學平台對應的變數名。
// 兩邊歷史上各自命名（TingWeb 用語意名如 --surface，平台用階層名如 --bg-1），
// 這張表就是那份「翻譯」，寫在這裡而不是散落在註解裡，方便維護。
const MAPPING = [
  ["background", "bg-0"],
  ["surface", "bg-1"],
  ["surface-2", "bg-2"],
  ["border", "line-1"],
  ["foreground", "text-0"],
  ["accent", "accent"],
  ["accent-2", "accent-2"],
  // TingWeb 的「警示色」對應平台的「危險色」——兩邊命名不同但都是同一個紅
  // （用於錯誤/危害標示）。平台另有一個獨立的 --warn（琥珀色，資料品質「估算」
  // 標記專用），TingWeb 沒有對應項，不在此表中。
  ["accent-warn", "danger"],
];

const tingwebVars = parseRootVars(readFileSync(tingwebCssPath, "utf-8"));
const gameVars = parseRootVars(readFileSync(gameCssPath, "utf-8"));

let mismatches = 0;
let missing = 0;
for (const [tingwebName, gameName] of MAPPING) {
  const tVal = tingwebVars[tingwebName];
  const gVal = gameVars[gameName];
  if (tVal === undefined) {
    console.error(`✗ TingWeb 缺少 --${tingwebName}（對應平台 --${gameName}）`);
    missing++;
    continue;
  }
  if (gVal === undefined) {
    console.error(`✗ 化學平台缺少 --${gameName}（對應 TingWeb --${tingwebName}）`);
    missing++;
    continue;
  }
  if (tVal.toLowerCase() !== gVal.toLowerCase()) {
    console.error(
      `✗ 數值不一致：TingWeb --${tingwebName} = ${tVal}，化學平台 --${gameName} = ${gVal}`,
    );
    mismatches++;
  }
}

if (mismatches === 0 && missing === 0) {
  console.log(`✓ ${MAPPING.length} 組設計代幣，兩邊數值一致`);
  process.exit(0);
} else {
  console.error(
    `\n${mismatches} 組數值不一致、${missing} 個變數缺漏。` +
      "這不會擋部署，但代表兩邊視覺已經漂移——修好任一邊的 globals.css 讓數值對齊。",
  );
  process.exit(1);
}
