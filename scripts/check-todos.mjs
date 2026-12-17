#!/usr/bin/env node
/**
 * Pre-deploy guard: lists every placeholder still present in site content.
 *
 * The site deliberately renders "TODO: ..." text rather than inventing
 * plausible-looking numbers, which means an un-filled placeholder would go
 * live verbatim. Run `npm run check:todos` before deploying.
 *
 * Exits 1 if any placeholder remains, so it can gate a deploy script.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

const FILES = ["src/lib/content.ts", "src/lib/writing.ts"];
const PATTERN = /TODO[:：]?/;

let total = 0;

for (const file of FILES) {
  const path = join(process.cwd(), file);
  let lines;
  try {
    lines = readFileSync(path, "utf8").split(/\r?\n/);
  } catch {
    console.error(`  ! could not read ${file}`);
    continue;
  }

  const hits = lines
    .map((text, i) => ({ text: text.trim(), line: i + 1 }))
    .filter(({ text }) => PATTERN.test(text) && !text.startsWith("//"));

  if (hits.length === 0) continue;

  console.log(`\n${file}`);
  for (const { text, line } of hits) {
    const preview = text.length > 100 ? `${text.slice(0, 100)}…` : text;
    console.log(`  ${String(line).padStart(4)}  ${preview}`);
  }
  total += hits.length;
}

console.log("");
if (total === 0) {
  console.log("No placeholders left — content is ready to deploy.");
  process.exit(0);
}

console.log(
  `${total} placeholder${total === 1 ? "" : "s"} still in site content.`
);
console.log("These render verbatim on the live site. Fill them in or remove them.");
process.exit(1);
