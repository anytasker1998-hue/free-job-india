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

async function run(jobs, response = { ok: true, status: 200 }, siteUrl = "") {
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
  const previousSiteUrl = process.env.FJI_SITE_URL;
  if (siteUrl) process.env.FJI_SITE_URL = siteUrl;
  else delete process.env.FJI_SITE_URL;
  try {
    await execute(fakeFetch, fakeMkdir, fakeWriteFile, fakePath, URL);
  } finally {
    if (previousSiteUrl === undefined) delete process.env.FJI_SITE_URL;
    else process.env.FJI_SITE_URL = previousSiteUrl;
  }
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

// VDU's 02.12.2026 corrigendum applies only to the MBA and Master of Computer
// Science posts, so the aggregate listing must say post-wise criteria apply
// rather than presenting the old generic "Any" qualification as authoritative.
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
assert.ok(vduHtml.includes("Post-wise qualifications apply"), "VDU summary must not retain the old generic qualification");
assert.ok(vduHtml.includes("55% marks in the concerned subject plus NET or Ph.D."), "VDU summary must include the official corrigendum");
const vduSchemaMatch = vduHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(vduSchemaMatch, "active VDU page must retain valid JobPosting schema");
const vduSchema = JSON.parse(vduSchemaMatch[1]);
assert.ok(vduSchema.educationRequirements.includes("55% marks in the concerned subject plus NET or Ph.D."),
  "VDU JobPosting schema must use the corrected post-wise qualification");
assert.ok(vduHtml.includes("Assistant Professor (Master of Computer Science)"),
  "VDU details must identify the corrected Computer Science post");
assert.ok(vduHtml.includes("A Master&#39;s degree with at least 55% marks in the concerned subject"),
  "VDU details must show the corrected subject-wise marks criteria");
assert.ok(vduHtml.includes("Assistant Professor (MBA)"),
  "VDU details must identify the corrected MBA post");

const expiredJob = { ...active, title: "Expired Job", lastDate: "2000-01-01", apply: "https://example.gov.in/apply" };
const expired = await run({ expired1: expiredJob });
const expiredHtml = expired.files.get("jobs/expired1/index.html");
assert.match(expiredHtml, /APPLICATION CLOSED/);
assert.doesNotMatch(expiredHtml, /class="apply"/, "expired jobs must not show an apply button");
assert.doesNotMatch(expiredHtml, /application\/ld\+json/, "expired jobs must not emit JobPosting schema");
assert.doesNotMatch(expired.files.get("jobs-sitemap.xml"), /jobs\/expired1\//, "expired archive pages must be excluded from sitemap");

const duplicate = await run({
  primary: { ...active, createdAt: now - 1000 },
  duplicate: { ...active, createdAt: now }
});
const duplicateHtml = duplicate.files.get("jobs/duplicate/index.html");
assert.match(duplicateHtml, /noindex,follow/);
assert.match(duplicateHtml, /canonical/);
assert.doesNotMatch(duplicate.files.get("jobs-sitemap.xml"), /jobs\/duplicate\//, "duplicate pages must be excluded from sitemap");

// Incomplete canonical records may retain an informational archive page,
 // but must not emit JobPosting structured data.
const incompleteJob = { ...active, title: "Incomplete Job", org: "", createdAt: "invalid", lastDate: "" };
const incomplete = await run({ incomplete1: incompleteJob });
const incompleteHtml = incomplete.files.get("jobs/incomplete1/index.html");
assert.ok(incompleteHtml, "incomplete canonical job may retain an informational page");
assert.doesNotMatch(incompleteHtml, /application\\/ld\\+json/, "incomplete jobs must not emit JobPosting schema");
assert.match(incomplete.files.get("jobs-sitemap.xml"), /jobs\\/incomplete1\\//,
  "incomplete canonical informational pages remain discoverable in the sitemap");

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
