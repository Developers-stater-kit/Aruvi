// Fails if any source file is longer than 400 lines (project rule).
// Usage: node scripts/check-lines.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

const LIMIT = 400;
const ROOTS = ["src", "scripts", "tests"];
const TYPES = new Set([".ts", ".tsx", ".js", ".mjs", ".css"]);

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (TYPES.has(extname(name))) yield path;
  }
}

const rows = [];
for (const root of ROOTS) {
  for (const path of files(root)) {
    const lines = readFileSync(path, "utf8").split("\n").length;
    rows.push({ path: relative(".", path), lines });
  }
}
rows.sort((a, b) => b.lines - a.lines);
const over = rows.filter((r) => r.lines > LIMIT);
console.log(`Checked ${rows.length} files. Longest: ${rows.slice(0, 5).map((r) => `${r.path} (${r.lines})`).join(", ")}`);
if (over.length) {
  console.error(`Over ${LIMIT} lines:\n${over.map((r) => `  ${r.path}: ${r.lines}`).join("\n")}`);
  process.exit(1);
}
console.log(`All files are ${LIMIT} lines or fewer.`);
