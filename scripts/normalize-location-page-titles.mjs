import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SKIP = new Set([".git", ".github", "assets", "jobs", "node_modules", "scripts"]);
const SUFFIX = /\s*[–—-]\s*Latest Govt\s*&(?:amp;)?\s*Private Jobs/gi;

let scanned = 0;
let changed = 0;
const changedFiles = [];

const rootEntries = await readdir(ROOT, { withFileTypes: true });
for (const stateEntry of rootEntries) {
  if (!stateEntry.isDirectory() || SKIP.has(stateEntry.name) || stateEntry.name.startsWith(".")) continue;
  const statePath = path.join(ROOT, stateEntry.name);
  const districtEntries = await readdir(statePath, { withFileTypes: true }).catch(() => []);
  for (const districtEntry of districtEntries) {
    if (!districtEntry.isDirectory() || districtEntry.name.startsWith(".")) continue;
    const file = path.join(statePath, districtEntry.name, "index.html");
    let html;
    try { html = await readFile(file, "utf8"); } catch { continue; }
    if (!html.includes("districtApprovedJobs")) continue;
    scanned++;

    const match = html.match(/<title>([\s\S]*?)<\/title>/i);
    if (!match) continue;
    const original = match[1].trim();
    if (original.length <= 90 || !SUFFIX.test(original)) {
      SUFFIX.lastIndex = 0;
      continue;
    }
    SUFFIX.lastIndex = 0;
    const shortened = original.replace(SUFFIX, "").replace(/\s+/g, " ").replace(/\s*\|\s*/g, " | ").trim();
    if (!shortened || shortened.length >= original.length || shortened.length > 90) continue;

    html = html.replace(match[0], `<title>${shortened}</title>`);
    html = html.replace(/(<meta property="og:title" content=")([^"]*)(")/i, (whole, before, value, after) => {
      const next = value.replace(SUFFIX, "").replace(/\s+/g, " ").replace(/\s*\|\s*/g, " | ").trim();
      SUFFIX.lastIndex = 0;
      return before + next + after;
    });
    html = html.replace(/(<meta name="twitter:title" content=")([^"]*)(")/i, (whole, before, value, after) => {
      const next = value.replace(SUFFIX, "").replace(/\s+/g, " ").replace(/\s*\|\s*/g, " | ").trim();
      SUFFIX.lastIndex = 0;
      return before + next + after;
    });

    await writeFile(file, html);
    changed++;
    changedFiles.push(path.relative(ROOT, file));
  }
}

console.log(`Scanned ${scanned} district pages; shortened ${changed} redundant title tags.`);
for (const file of changedFiles) console.log(`UPDATED ${file}`);
