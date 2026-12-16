import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const generatorPath = resolve(root, "scripts/generate-job-pages.mjs");
const original = await readFile(generatorPath, "utf8");
const source = original
  .replace('import { mkdir, writeFile } from "node:fs/promises";', "")
  .replace('import path from "node:path";', "");
assert.ok(!source.includes('import { mkdir, writeFile }'));
assert.ok(!source.includes('import path from "node:path"'));
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

async function run(jobs, response = { ok: true, status: 200 }) {
  const files = new Map();
  const directories = [];
  const fakeFetch = async () => ({
    ok: response.ok,
    status: response.status,
    json: async () => jobs
  });
  const fakeMkdir = async (dir, options) => directories.push({ dir, options });
  const fakeWriteFile = async (file, content) => files.set(file, String(content));
  const fakePath = { join: (...parts) => parts.join("/") };
  const execute = new AsyncFunction("fetch", "mkdir", "writeFile", "path", "URL", source);
  await execute(fakeFetch, fakeMkdir, fakeWriteFile, fakePath, URL);
  return { files, directories };
}

const now = Date.parse("2026-12-15T00:00:00Z");
const active = {
  title: "Test Recruitment <script>alert(1)</script>",
  org: "Test Department",
  location: "Odisha",
  qualification: "Graduation",
  category: "Government",
  salary: "As per rules",
  lastDate: "2099-12-31",
  createdAt: now,
  updatedAt: now,
  details: "Eligibility: Graduation required.\nHow to Apply: Submit online.",
  applyUrl: "javascript:alert(1)",
  apply: "https://example.gov.in/apply"
};
const result = await run({ active1: active });
const html = result.files.get("jobs/active1/index.html");
const sitemap = result.files.get("jobs-sitemap.xml");
assert.ok(html, "active job page must be generated");
assert.match(html, /Test Recruitment &lt;script&gt;/, "HTML must escape untrusted job titles");
assert.match(html, /https:\/\/example\.gov\.in\/apply/, "legacy apply field must be used when applyUrl is unsafe");
assert.doesNotMatch(html, /href="javascript:/i, "unsafe application schemes must never be emitted");
const schemaMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(schemaMatch, "valid active job must receive JobPosting JSON-LD");
const schema = JSON.parse(schemaMatch[1]);
assert.equal(schema["@type"], "JobPosting");
assert.equal(schema.directApply, undefined, "external apply links must not imply directApply");

assert.ok(sitemap.includes("jobs/active1/"));

// Incomplete canonical records may retain an informational archive page,
// but must not emit JobPosting structured data.
const incompleteJob = { ...active, title: "Incomplete Job", org: "", createdAt: "invalid", lastDate: "" };
const incomplete = await run({ incomplete1: incompleteJob });
const incompleteHtml = incomplete.files.get("jobs/incomplete1/index.html");
assert.ok(incompleteHtml, "incomplete canonical job may retain an informational page");
assert.doesNotMatch(incompleteHtml, /application\/ld\+json/, "incomplete jobs must not emit JobPosting schema");
assert.match(incomplete.files.get("jobs-sitemap.xml"), /jobs\/incomplete1\//,
  "incomplete canonical informational pages remain discoverable in the sitemap");

// Do not hardcode VDU qualification corrections until the scanned corrigendum's
// conflicting signature date has been verified against an authoritative source.

const expiredJob = { ...active, title: "Expired Job", lastDate: "2000-01-01", apply: "https://example.gov.in/apply" };
const expired = await run({ expired1: expiredJob });
const expiredHtml = expired.files.get("jobs/expired1/index.html");
assert.match(expiredHtml, /APPLICATION CLOSED/);
assert.doesNotMatch(expiredHtml, /class="apply"/, "expired jobs must not show an apply button");
assert.doesNotMatch(expiredHtml, /application\/ld\+json/, "expired jobs must not emit JobPosting schema");
assert.match(expired.files.get("jobs-sitemap.xml"), /jobs\/expired1\//, "canonical expired archive pages must remain discoverable in sitemap");

const duplicate = await run({
  primary: { ...active, createdAt: now - 1000 },
  duplicate: { ...active, createdAt: now }
});
const duplicateHtml = duplicate.files.get("jobs/duplicate/index.html");
assert.match(duplicateHtml, /noindex,follow/);
assert.match(duplicateHtml, /canonical/);
assert.doesNotMatch(duplicate.files.get("jobs-sitemap.xml"), /jobs\/duplicate\//, "duplicate pages must be excluded from sitemap");

const unsafe = await run({ unsafe1: { ...active, apply: "data:text/html,hello" } });
assert.doesNotMatch(unsafe.files.get("jobs/unsafe1/index.html"), /class="apply"/, "unsafe legacy apply URLs must not become links");

const invalidTimestamp = await run({
  invalidTime: { ...active, createdAt: "not-a-timestamp", updatedAt: "also-invalid" }
});
const invalidTimeHtml = invalidTimestamp.files.get("jobs/invalidTime/index.html");
assert.ok(invalidTimeHtml, "invalid timestamps must not prevent an archive page from generating");
assert.doesNotMatch(invalidTimeHtml, /application\/ld\+json/, "invalid posting timestamps must suppress JobPosting schema");
assert.match(invalidTimestamp.files.get("jobs-sitemap.xml"), /jobs\/invalidTime\//,
  "invalid timestamps must fall back to a safe sitemap lastmod");

for (const bad of [{ ok: false, status: 503 }, { ok: true, status: 200 }]) {
  const beforeWrites = new Map();
  const fakeFetch = async () => ({ ok: bad.ok, status: bad.status, json: async () => ({}) });
  const execute = new AsyncFunction(
    "fetch", "mkdir", "writeFile", "path", "URL", source
  );
  await assert.rejects(
    execute(fakeFetch, async () => {}, async (file, content) => beforeWrites.set(file, content),
      { join: (...parts) => parts.join("/") }, URL),
    /Approved jobs API read failed|No valid approved job records/
  );
  assert.equal(beforeWrites.size, 0, "failed or empty API responses must not write or replace sitemap");
}

// State/district sitemap regression: the homepage belongs in the main-pages sitemap,
// not again in Odisha's state/district sitemap.
const siteRoot = "https://anytasker1998-hue.github.io/free-job-india/";
const homepageUrl = siteRoot;
const odishaSitemapText = await readFile(resolve(root, "odisha-sitemap.xml"), "utf8");
const mainPagesSitemapText = await readFile(resolve(root, "main-pages-sitemap.xml"), "utf8");
const extractLocs = (xml) => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const odishaLocs = extractLocs(odishaSitemapText);
const mainPageLocs = extractLocs(mainPagesSitemapText);
assert.ok(mainPageLocs.includes(homepageUrl), "homepage must remain in the main-pages sitemap");
assert.ok(!odishaLocs.includes(homepageUrl), "homepage must not be duplicated in Odisha sitemap");
assert.equal(new Set(odishaLocs).size, odishaLocs.length, "Odisha sitemap must not contain duplicate URLs");
assert.ok(odishaLocs.every((url) => url.startsWith(siteRoot)), "Odisha sitemap URLs must stay on the canonical site");

// Validate every sitemap listed by the sitemap index and reject duplicate URLs across files.
const sitemapIndexText = await readFile(resolve(root, "sitemap.xml"), "utf8");
const indexLocs = extractLocs(sitemapIndexText);
assert.equal(indexLocs.length, 39, "sitemap index must list all 39 child sitemaps");
assert.equal(new Set(indexLocs).size, indexLocs.length, "sitemap index must not repeat child sitemaps");
const allSitemapUrls = new Map();
for (const sitemapUrl of indexLocs) {
  assert.ok(sitemapUrl.startsWith(siteRoot), "child sitemap URL must use the canonical site base");
  const relativePath = sitemapUrl.slice(siteRoot.length);
  assert.ok(/^[a-z0-9-]+-sitemap\\.xml$/.test(relativePath), "child sitemap must resolve to a root sitemap file");
  const childXml = await readFile(resolve(root, relativePath), "utf8");
  assert.ok(childXml.startsWith('<?xml') && childXml.includes("<urlset") && childXml.includes("</urlset>"),
    `child sitemap ${relativePath} must be a valid URL-set document`);
  const childLocs = extractLocs(childXml);
  assert.equal(new Set(childLocs).size, childLocs.length, `${relativePath} must not repeat URLs internally`);
  for (const url of childLocs) {
    assert.ok(url.startsWith(siteRoot), `${relativePath} contains a noncanonical URL`);
    assert.ok(!allSitemapUrls.has(url),
      `URL ${url} is duplicated in ${relativePath} and ${allSitemapUrls.get(url)}`);
    allSitemapUrls.set(url, relativePath);
  }
}

console.log("PASS: active page, escaped HTML, legacy apply fallback, and safe URL handling");
console.log("PASS: valid JobPosting JSON-LD and no unsupported directApply claim");
console.log("PASS: expired archive retained without Apply button or JobPosting schema");
console.log("PASS: duplicate pages noindex and excluded from sitemap");
console.log("PASS: unsafe legacy application URLs are not rendered");
console.log("PASS: API failure and empty approved-job data do not write output");
console.log("PASS: Odisha sitemap has no duplicate homepage URL and remains on the canonical site");
console.log("PASS: all 39 child sitemaps are valid, canonical, and globally URL-unique");
