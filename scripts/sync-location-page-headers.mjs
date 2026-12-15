#!/usr/bin/env node
// Add the shared static theme/language controls to every state and district page.
// Safe by default: dry-run only. Pass --write to modify files.
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(process.cwd(), process.argv.includes("--root")
  ? process.argv[process.argv.indexOf("--root") + 1]
  : ".");
const WRITE = process.argv.includes("--write");
const SITE = "https://anytasker1998-hue.github.io/free-job-india/";
const STATE_SLUGS = [
  "andaman-nicobar","andhra-pradesh","arunachal-pradesh","assam","bihar","chandigarh",
  "chhattisgarh","dadra-nagar-haveli-daman-diu","delhi","goa","gujarat","haryana",
  "himachal-pradesh","jammu-and-kashmir","jharkhand","karnataka","kerala","ladakh",
  "lakshadweep","madhya-pradesh","maharashtra","manipur","meghalaya","mizoram",
  "nagaland","odisha","puducherry","punjab","rajasthan","sikkim","tamil-nadu",
  "telangana","tripura","uttar-pradesh","uttarakhand","west-bengal"
];
const CONTROLS = '<div class="fji-subpage-controls" aria-label="Display settings"><button type="button" data-fji-theme-toggle aria-pressed="false">◐ Black / White</button><button type="button" data-fji-language-toggle aria-pressed="false">English / हिंदी</button></div>';
const ASSETS = '<link rel="stylesheet" href="' + SITE + 'assets/css/subpage-controls.css"><script src="' + SITE + 'assets/js/subpage-controls.js"></script>';

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.isFile() && entry.name === "index.html") files.push(full);
  }
  return files;
}
function transform(html) {
  if (html.includes('data-fji-theme-toggle')) return { status: "already", html };
  if (!html.includes("</head>")) return { status: "unmatched", reason: "missing </head>", html };
  if (!html.includes("</header>")) return { status: "unmatched", reason: "missing </header>", html };
  let next = html.replace("</head>", ASSETS + "</head>");
  const index = next.indexOf("</header>");
  next = next.slice(0, index) + CONTROLS + next.slice(index);
  return { status: "changed", html: next };
}
const candidates = [];
for (const slug of STATE_SLUGS) {
  const dir = path.join(ROOT, slug);
  try { candidates.push(...await walk(dir)); } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}
const changed = [], unmatched = [], already = [];
for (const file of candidates.sort()) {
  const source = await readFile(file, "utf8");
  const result = transform(source);
  const relative = path.relative(ROOT, file).split(path.sep).join("/");
  if (result.status === "changed") {
    changed.push(relative);
    if (WRITE) await writeFile(file, result.html, "utf8");
  } else if (result.status === "unmatched") unmatched.push({ path: relative, reason: result.reason });
  else already.push(relative);
}
console.log(JSON.stringify({
  mode: WRITE ? "write" : "dry-run",
  stateFolders: STATE_SLUGS.length,
  candidatePages: candidates.length,
  changedPages: changed.length,
  alreadyUpdated: already.length,
  unmatchedPages: unmatched,
  changedFiles: changed
}, null, 2));
if (unmatched.length) process.exitCode = 2;
