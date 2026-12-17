#!/usr/bin/env node
/**
 * Rebuilds the Element Synthesis Lab and syncs it into `public/chem/`.
 *
 * The platform is a separate Next.js project (its own repo, its own Next
 * major version). Rather than merging its source — which would collide with
 * this site's `/` and `/tools` routes and force a Next 15 → 16 migration — it
 * is built to a static export and served from `public/`.
 *
 * That means the copy in `public/chem/` is build output, and it goes stale the
 * moment the platform changes. This script is the one command that refreshes
 * it, so nobody has to remember the flags.
 *
 *   node scripts/sync-chem.mjs [--source <path to game project>]
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, rmSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const sourceFlag = args.indexOf("--source");
const SOURCE = resolve(
  sourceFlag !== -1 && args[sourceFlag + 1] ? args[sourceFlag + 1] : "../game"
);
const DEST = resolve("public/chem");
// Must match the rewrite prefix in next.config.ts and the nav href.
const BASE = "chem";

function countFiles(dir) {
  let n = 0;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    n += statSync(full).isDirectory() ? countFiles(full) : 1;
  }
  return n;
}

if (!existsSync(join(SOURCE, "package.json"))) {
  console.error(`No project found at ${SOURCE}`);
  console.error("Pass the platform's location with --source <path>.");
  process.exit(1);
}

console.log(`Building Element Synthesis Lab from ${SOURCE}…`);
try {
  // `--base=chem` without a leading slash: the platform's own build script
  // warns that MSYS/Git Bash rewrites a leading "/chem" into a Windows path.
  execFileSync("npm", ["run", "build:static", "--", `--base=${BASE}`], {
    cwd: SOURCE,
    stdio: "inherit",
    shell: true,
    // Tells the platform it's embedded, so its nav renders a "back to Ting"
    // link. Without a parent label it falls back to a generic one, and when
    // built standalone (no base path) it shows no back link at all.
    env: { ...process.env, NEXT_PUBLIC_PARENT_LABEL: "Ting" },
  });
} catch {
  console.error("\nThe platform build failed — public/chem/ was left untouched.");
  process.exit(1);
}

const out = join(SOURCE, "out");
if (!existsSync(out)) {
  console.error(`Build reported success but produced no ${out}.`);
  process.exit(1);
}

rmSync(DEST, { recursive: true, force: true });
cpSync(out, DEST, { recursive: true });

console.log(`\nSynced ${countFiles(DEST)} files into public/chem/`);
console.log("Served at /chem — see CHEM-PLATFORM.md for how the routing works.");

// 順手檢查設計代幣有沒有漂移——不擋同步（顏色對不對不該讓部署失敗），
// 只是在同步完之後提醒一聲。
try {
  execFileSync(process.execPath, [join(import.meta.dirname, "check-chem-tokens.mjs"), `--source=${SOURCE}`], {
    stdio: "inherit",
  });
} catch {
  console.warn("（設計代幣檢查發現不一致，見上方——不影響本次同步。）");
}
