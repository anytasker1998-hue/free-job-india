import { readdir, readFile, appendFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const BASE_PATH = "/";
const ignored = new Set([".git", "node_modules", "dist", "coverage", "jobs", "india"]);
const pages = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) await walk(path.join(dir, entry.name));
    } else if (entry.isFile() && (entry.name.toLowerCase() === "index.html" || (path.dirname(path.relative(ROOT, path.join(dir, entry.name))) === "." && /\.html$/i.test(entry.name) && !["admin.html", "post-job.html", "404.html"].includes(entry.name.toLowerCase()) && !/^google[a-f0-9]+\.html$/i.test(entry.name)))) {
      const rel = path.relative(ROOT, path.join(dir, entry.name)).replaceAll(path.sep, "/");
      if (rel.split("/").length === 1 || rel.split("/").length === 2 || rel.split("/").length === 3) pages.push({ rel, file: path.join(dir, entry.name), isMainPage: rel.split("/").length === 1, isStatePage: rel.split("/").length === 2, isDistrict: rel.split("/").length === 3 });
    }
  }
}

function visibleText(html) {
  return html.replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|nav|header|footer|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&").replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .toLowerCase().match(/[\p{L}\p{N}]+/gu)?.join(" ") || "";
}
function shingles(text) {
  const words = text.split(/\s+/).filter(Boolean), set = new Set();
  for (let i = 0; i + 4 < words.length; i++) set.add(words.slice(i, i + 5).join(" "));
  return set;
}
function similarity(a, b) {
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  let intersection = 0;
  for (const item of small) if (large.has(item)) intersection++;
  const union = a.size + b.size - intersection;
  return union ? intersection / union : 0;
}
function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
  return out;
}
function fileForHref(href, sourceRel) {
  // Ignore runtime-generated JavaScript href expressions; they are not literal page URLs.
  if (/\$\{|'\s*\+|\+\s*'/.test(href) || /^(?:javascript:|mailto:|tel:)/i.test(href)) return null;
  let url;
  try { url = new URL(href, "https://site.invalid" + BASE_PATH + sourceRel); } catch { return null; }
  if (url.origin !== "https://site.invalid" && url.origin !== "https://freejobindia.online") return null;
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.startsWith(BASE_PATH)) pathname = pathname.slice(BASE_PATH.length);
  else if (pathname.startsWith("/")) pathname = pathname.slice(1);
  if (!pathname || pathname.endsWith("/")) pathname += "index.html";
  else if (!path.extname(pathname)) pathname += "/index.html";
  return { target: pathname, hash: url.hash.slice(1) };
}

await walk(ROOT);
pages.sort((a, b) => a.rel.localeCompare(b.rel));
const records = [], broken = [], duplicateCandidates = [];
for (const page of pages) {
  const html = await readFile(page.file, "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  const bodyText = visibleText(main);
  const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => visibleText(m[1])).filter(Boolean);
  const robots = html.match(/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["']([^"']*)["'])[^>]*>/i)?.[1] || "";
  const isNoindex = /noindex/i.test(robots);
  const ids = new Set([...html.matchAll(/\b(?:id|name)=["']([^"']+)["']/gi)].map(m => m[1]));
  const links = [...html.matchAll(/<a\b[^>]*>/gi)].map(m => attrs(m[0])).filter(a => a.href);
  const footerHtml = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/i)?.[0] || "";
  const footerHrefs = [...footerHtml.matchAll(/href=["']([^"']+)["']/gi)].map(m => m[1]);
  const requiredPolicyFiles = ["about.html","contact.html","privacy-policy.html","terms.html"];
  const missingPolicy = requiredPolicyFiles.filter(target => !footerHrefs.some(href => href.endsWith(target)));
  const hasAnalyticsLoader = html.includes("G-9BD370Z2PW") || html.includes("location-pages.js") || html.includes("district-jobs.js");
  records.push({ ...page, html, bodyText, shingles: shingles(bodyText), h1, ids, links, isNoindex, missingPolicy, hasAnalyticsLoader });
}
const recordByPath = new Map(records.map(r => [r.rel, r]));
for (const record of records) {
  for (const link of record.links) {
    const resolved = fileForHref(link.href, record.rel);
    if (!resolved) continue;
    const targetPath = path.join(ROOT, resolved.target);
    let targetHtml;
    try { targetHtml = await readFile(targetPath, "utf8"); } catch {}
    if (targetHtml === undefined) {
      broken.push({ from: record.rel, href: link.href, reason: "target file missing" });
      continue;
    }
    if (resolved.hash) {
      const targetRecord = recordByPath.get(resolved.target);
      const targetIds = targetRecord?.ids || new Set([...targetHtml.matchAll(/\b(?:id|name)=["']([^"']+)["']/gi)].map(m => m[1]));
      if (!targetIds.has(resolved.hash)) broken.push({ from: record.rel, href: link.href, reason: "anchor missing" });
    }
  }
}
const districtRecords = records.filter(record => record.isDistrict);
const indexableRecords = districtRecords.filter(record => !record.isNoindex);
const analyticsMissing = records.filter(record => !record.isNoindex && !record.hasAnalyticsLoader);
const footerMissing = records.filter(record => !record.isNoindex && record.missingPolicy.length > 0);
const documentFrequency = new Map();
for (const record of indexableRecords) {
  for (const shingle of record.shingles) documentFrequency.set(shingle, (documentFrequency.get(shingle) || 0) + 1);
}
// Exclude phrases repeated across more than 2% of district pages; these are likely shared templates,
// navigation-adjacent copy or state-wide boilerplate rather than district-specific duplication.
const boilerplateCutoff = Math.max(3, Math.floor(records.length * 0.02));
for (const record of indexableRecords) {
  record.informativeShingles = new Set([...record.shingles].filter(shingle => (documentFrequency.get(shingle) || 0) <= boilerplateCutoff));
}
for (let i = 0; i < indexableRecords.length; i++) {
  if (indexableRecords[i].informativeShingles.size < 8) continue;
  for (let j = i + 1; j < indexableRecords.length; j++) {
    if (indexableRecords[j].informativeShingles.size < 8) continue;
    const score = similarity(indexableRecords[i].informativeShingles, indexableRecords[j].informativeShingles);
    if (score >= 0.82) duplicateCandidates.push({ a: indexableRecords[i].rel, b: indexableRecords[j].rel, similarity: Number(score.toFixed(3)) });
  }
}
const missingH1 = indexableRecords.filter(p => p.h1.length !== 1);
const h1Groups = new Map();
for (const p of indexableRecords) if (p.h1[0]) h1Groups.set(p.h1[0], [...(h1Groups.get(p.h1[0]) || []), p.rel]);
const repeatedH1 = [...h1Groups.entries()].filter(([, files]) => files.length > 1);
const summary = [
  "# District internal-link and duplicate-content audit",
  "",
  "- Main HTML pages scanned: " + records.filter(record => record.isMainPage).length,
  "- State pages scanned: " + records.filter(record => record.isStatePage).length,
  "- District pages scanned: " + districtRecords.length,
  "- Total pages scanned: " + records.length,
  "- Indexable district pages: " + indexableRecords.length,
  "- Noindex district pages: " + (districtRecords.length - indexableRecords.length),
  "- Pages without a detected GA4 loader: " + analyticsMissing.length,
  "- Pages missing About/Contact/Privacy/Terms footer links: " + footerMissing.length,
  "- Broken internal links / anchors: " + broken.length,
  "- Near-duplicate body candidates after excluding phrases found on >2% of pages (5-word shingle Jaccard >= 0.82): " + duplicateCandidates.length,
  "- Pages without exactly one non-empty H1: " + missingH1.length,
  "- Repeated H1 groups: " + repeatedH1.length,
  "",
  "## GA4 loader gaps",
  ...(analyticsMissing.length ? analyticsMissing.map(x => "- " + x.rel) : ["- None detected"]),
  "",
  "## Missing policy footer links",
  ...(footerMissing.length ? footerMissing.map(x => "- " + x.rel + ": " + x.missingPolicy.join(", ")) : ["- None detected"]),
  "",
  "## Broken internal links",
  ...(broken.length ? broken.map(x => "- " + x.from + " -> " + x.href + " (" + x.reason + ")") : ["- None detected"]),
  "",
  "## Near-duplicate review candidates (top 100)",
  ...(duplicateCandidates.length ? duplicateCandidates.sort((a,b) => b.similarity-a.similarity).slice(0,100).map(x => "- " + x.similarity + " | " + x.a + " <> " + x.b) : ["- None detected"]),
  "",
  "## H1 issues",
  ...(missingH1.length ? missingH1.map(x => "- " + x.rel + " (" + x.h1.length + " H1 elements)") : ["- None detected"]),
  "",
  "## Repeated H1 groups",
  ...(repeatedH1.length ? repeatedH1.map(([h, files]) => "- " + h + ": " + files.join(", ")) : ["- None detected"]),
  "",
  "> Read-only heuristic. Similarity candidates require human review; only internal links and anchors are tested, not external link availability."
].join("\n");
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
