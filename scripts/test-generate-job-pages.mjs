import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const generatorPath = resolve(root, "scripts/generate-job-pages.mjs");
const original = await readFile(generatorPath, "utf8");
const source = original
  .replace('import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";', "")
  .replace('import path from "node:path";', "");
assert.ok(!source.includes('import { mkdir, readFile, readdir, rm, writeFile }'));
assert.ok(!source.includes('import path from "node:path"'));
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

async function run(jobs, response = { ok: true, status: 200 }, siteUrl = "", existingJobDirs = []) {
  const files = new Map();
  const directories = [];
  const fakeFetch = async () => ({
    ok: response.ok,
    status: response.status,
    json: async () => jobs
  });
  const fakeMkdir = async (dir, options) => directories.push({ dir, options });
  const removed = [];
  const fakeReaddir = async dir => dir === "jobs"
    ? existingJobDirs.map(name => ({ name, isDirectory: () => true }))
    : (dir === "jobs/not-generated" ? ["README.md"]
      : dir === "jobs/mixed-generated" ? ["index.html", "README.md"] : ["index.html"]);
  const fakeRm = async dir => removed.push(dir);
  const fakeReadFile = async file => file === "jobs/staleJob1/index.html"
    ? "Generated Free Job India page; Job ID: staleJob1"
    : "Hand-authored Free Job India page";
  const fakeWriteFile = async (file, content) => files.set(file, String(content));
  const fakePath = { join: (...parts) => parts.join("/") };
  const execute = new AsyncFunction("fetch", "mkdir", "readdir", "rm", "readFile", "writeFile", "path", "URL", source);
  const previousSiteUrl = process.env.FJI_SITE_URL;
  if (siteUrl) process.env.FJI_SITE_URL = siteUrl;
  else delete process.env.FJI_SITE_URL;
  try {
    await execute(fakeFetch, fakeMkdir, fakeReaddir, fakeRm, fakeReadFile, fakeWriteFile, fakePath, URL);
  } finally {
    if (previousSiteUrl === undefined) delete process.env.FJI_SITE_URL;
    else process.env.FJI_SITE_URL = previousSiteUrl;
  }
  return { files, directories, removed };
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
const customDomain = await run({ active1: active }, undefined, "https://freejobindia.online");
assert.match(customDomain.files.get("jobs/active1/index.html"), /<link rel="canonical" href="https:\/\/freejobindia\.online\/jobs\/active1\/">/,
  "configured custom HTTPS site URL must be used for canonical job URLs");
assert.match(customDomain.files.get("jobs-sitemap.xml"), /https:\/\/freejobindia\.online\/jobs\/active1\//,
  "configured custom HTTPS site URL must be used in the job sitemap");
for (const invalidSiteUrl of ["http://freejobindia.online", "https://user:pass@freejobindia.online", "https://freejobindia.online/?preview=1", "https://freejobindia.online/#section"]) {
  await assert.rejects(
    run({ active1: active }, undefined, invalidSiteUrl),
    /FJI_SITE_URL must be a valid HTTPS URL without embedded credentials/
  );
}
const sitemap = result.files.get("jobs-sitemap.xml");
const cleanup = await run({ active1: active }, undefined, "", ["staleJob1", "not-generated", "mixed-generated", "manual-folder"]);
assert.deepEqual(cleanup.removed, ["jobs/staleJob1"],
  "only obsolete generated pages with a matching Job ID marker should be cleaned");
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

// Incomplete canonical records may retain an informational page,
// but must not emit JobPosting structured data.
const incompleteJob = { ...active, title: "Incomplete Job", org: "", createdAt: "invalid", lastDate: "" };
const incomplete = await run({ incomplete1: incompleteJob });
const incompleteHtml = incomplete.files.get("jobs/incomplete1/index.html");
assert.ok(incompleteHtml, "incomplete canonical job may retain an informational page");
assert.doesNotMatch(incompleteHtml, /application\/ld\+json/, "incomplete jobs must not emit JobPosting schema");
assert.match(incomplete.files.get("jobs-sitemap.xml"), /jobs\/incomplete1\//,
  "incomplete canonical informational pages remain discoverable in the sitemap");

// Job-specific qualification corrections must not be hardcoded without
// a verified, current official source. The generator must use approved data.
const vduId = "-P8YaV4Oh92ji51sKAFC";
const vdu = await run({
  [vduId]: {
    ...active,
    title: "VDU Faculty Recruitment",
    org: "Vikram Dev University",
    qualification: "Any",
    details: [
      "Assistant Professor (Computer Science): First Class in MCA/M.Sc (Computer Science)/M.Tech (Computer Science).",
      "Assistant Professor (MBA): First Class in MBA."
    ].join("\n")
  }
});
const vduHtml = vdu.files.get("jobs/" + vduId + "/index.html");
assert.ok(vduHtml.includes("<strong>Any</strong>"), "job qualification must come from the approved record");
assert.ok(vduHtml.includes("First Class in MCA/M.Sc"), "job details must not be replaced by an unverified hardcoded correction");
assert.doesNotMatch(vduHtml, /55% marks in the concerned subject/, "unverified VDU corrections must not be injected");
const vduSchemaMatch = vduHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(vduSchemaMatch, "valid active VDU page must retain JobPosting schema");
const vduSchema = JSON.parse(vduSchemaMatch[1]);
assert.equal(vduSchema.educationRequirements, "Any");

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

console.log("PASS: active page, escaped HTML, legacy apply fallback, and safe URL handling");
console.log("PASS: valid JobPosting JSON-LD and no unsupported directApply claim");
console.log("PASS: expired archive retained without Apply button or JobPosting schema");
console.log("PASS: duplicate pages noindex and excluded from sitemap");
console.log("PASS: unsafe legacy application URLs are not rendered");

console.log("PASS: API failure and empty approved-job data do not write output");

// Validate the state and district sitemap and every child sitemap in the index.
const siteRoot = "https://anytasker1998-hue.github.io/free-job-india/";
const homepageUrl = siteRoot;
const odishaSitemapText = await readFile(resolve(root, "odisha-sitemap.xml"), "utf8");
const mainPagesSitemapText = await readFile(resolve(root, "main-pages-sitemap.xml"), "utf8");
const extractLocs = xml => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const odishaLocs = extractLocs(odishaSitemapText);
const mainPageLocs = extractLocs(mainPagesSitemapText);
assert.ok(mainPageLocs.includes(homepageUrl), "homepage must remain in the main-pages sitemap");
assert.ok(!odishaLocs.includes(homepageUrl), "homepage must not be duplicated in Odisha sitemap");
assert.equal(new Set(odishaLocs).size, odishaLocs.length, "Odisha sitemap must not contain duplicate URLs");
assert.ok(odishaLocs.every(url => url.startsWith(siteRoot)), "Odisha sitemap URLs must stay on the canonical site");

const sitemapIndexText = await readFile(resolve(root, "sitemap.xml"), "utf8");
const indexLocs = extractLocs(sitemapIndexText);
assert.equal(indexLocs.length, 39, "sitemap index must list all 39 child sitemaps");
assert.equal(new Set(indexLocs).size, indexLocs.length, "sitemap index must not repeat child sitemaps");
const allSitemapUrls = new Map();
for (const sitemapUrl of indexLocs) {
  assert.ok(sitemapUrl.startsWith(siteRoot), "child sitemap URL must use the canonical site base");
  const relativePath = sitemapUrl.slice(siteRoot.length);
  assert.ok(/^[a-z0-9-]+-sitemap\.xml$/.test(relativePath), "child sitemap must resolve to a root sitemap file");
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
console.log("PASS: state sitemap has no duplicate homepage URL and remains canonical");
console.log("PASS: all 39 child sitemaps are valid, canonical, and globally URL-unique");
