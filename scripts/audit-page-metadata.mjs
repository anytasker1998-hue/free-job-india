import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const ignored = new Set([".git", "node_modules", ".next", "dist", "coverage"]);
const htmlFiles = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) await walk(path.join(dir, entry.name));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
      htmlFiles.push(path.relative(ROOT, path.join(dir, entry.name)).replaceAll(path.sep, "/"));
    }
  }
}

function attributes(tag) {
  const result = {};
  for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
    result[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? "";
  }
  return result;
}

const errors = [];
const warnings = [];
const titles = new Map();
const descriptions = new Map();
let indexable = 0;
let noindex = 0;
const analyticsMissing = [];
const footerPolicyMissing = [];
const protectedResourcePages = new Set(["career-guides.html", "free-mock-tests.html"]);
const protectedResourceExemptions = [];

await walk(ROOT);
for (const file of htmlFiles) {
  // Google Search Console ownership-verification files are tokens, not content pages.
  if (/^google[0-9a-f]+\.html$/i.test(path.basename(file))) continue;

  const html = await readFile(path.join(ROOT, file), "utf8");
  const titleMatches = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/gi)];
  const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(x => attributes(x[0]));
  const descTags = metaTags.filter(x => x.name?.toLowerCase() === "description");
  const robots = metaTags.find(x => x.name?.toLowerCase() === "robots")?.content || "";
  const canonicals = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(x => attributes(x[0]))
    .filter(x => x.rel?.toLowerCase().split(/\s+/).includes("canonical"));

  const title = titleMatches[0]?.[1]?.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").trim() || "";
  const description = descTags[0]?.content?.trim() || "";
  const isNoindex = /noindex/i.test(robots);
  if (isNoindex) noindex++; else indexable++;
  if (!isNoindex) {
    const visibleHtml = html.replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
    const h1Matches = [...visibleHtml.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1\s*>/gi)];
    const h1Text = h1Matches[0]?.[1]?.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").trim() || "";
    if (h1Matches.length !== 1 || !h1Text) errors.push(`${file}: expected exactly one visible non-empty <h1>.`);
  }
  const isProtectedResource = protectedResourcePages.has(file);
  if (!isNoindex && isProtectedResource) protectedResourceExemptions.push(file);
  if (!isNoindex && !isProtectedResource) {
    const hasAnalyticsLoader = html.includes("G-9BD370Z2PW") || html.includes("location-pages.js") || html.includes("district-jobs.js");
    if (!hasAnalyticsLoader) analyticsMissing.push(file);
    const footerHtml = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/i)?.[0] || "";
    const footerHrefs = [...footerHtml.matchAll(/href=["']([^"']+)["']/gi)].map(m => m[1]);
    const requiredFooterLinks = ["about.html","contact.html","privacy-policy.html","terms.html"];
    const missing = requiredFooterLinks.filter(target => !footerHrefs.some(href => href.endsWith(target)));
    if (missing.length) footerPolicyMissing.push(file + ": " + missing.join(", "));
  }

  if (titleMatches.length !== 1 || !title) errors.push(`${file}: expected exactly one non-empty <title>.`);
  if (descTags.length !== 1 || !description) errors.push(`${file}: expected exactly one non-empty meta description.`);
  if (!isNoindex && canonicals.length !== 1) errors.push(`${file}: indexable page must have exactly one canonical URL.`);
  if (!isNoindex && canonicals[0]?.href && !/^https:\/\//i.test(canonicals[0].href)) {
    errors.push(`${file}: canonical URL must be absolute HTTPS.`);
  }
  if (title && (title.length < 15 || title.length > 90)) warnings.push(`${file}: title length is ${title.length} characters; review for clarity.`);
  if (description && (description.length < 50 || description.length > 320)) warnings.push(`${file}: description length is ${description.length} characters; review snippet readability.`);
  if (!isNoindex && title) {
    const key = title.toLowerCase();
    if (titles.has(key)) warnings.push(`Repeated title: ${titles.get(key)} and ${file}`);
    else titles.set(key, file);
  }
  if (!isNoindex && description) {
    const key = description.toLowerCase();
    if (descriptions.has(key)) warnings.push(`Repeated description: ${descriptions.get(key)} and ${file}`);
    else descriptions.set(key, file);
  }
}

console.log("HTML metadata audit");
console.log(`- HTML files inspected: ${htmlFiles.length}`);
console.log(`- Indexable pages: ${indexable}`);
console.log(`- Noindex pages: ${noindex}`);
console.log(`- Warnings: ${warnings.length}`);
console.log(`- Indexable pages without a detected GA4 loader (excluding protected resources): ${analyticsMissing.length}`);
for (const file of analyticsMissing) console.log("GA4 MISSING: " + file);
console.log(`- Indexable pages missing About/Contact/Privacy/Terms footer links (excluding protected resources): ${footerPolicyMissing.length}`);
console.log(`- Protected resource pages intentionally not modified: ${protectedResourceExemptions.length}`);
for (const file of protectedResourceExemptions) console.log("PROTECTED RESOURCE EXEMPTION: " + file);
for (const file of footerPolicyMissing) console.log("FOOTER LINKS MISSING: " + file);
for (const warning of warnings) console.log("WARNING: " + warning);
if (errors.length) {
  console.error(`Metadata audit failed with ${errors.length} error(s):`);
  for (const error of errors) console.error("ERROR: " + error);
  process.exitCode = 1;
} else {
  console.log("PASS: every HTML content page has one title and one meta description; indexable pages have canonical URLs.");
}
