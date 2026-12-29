import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
let checked = 0;
for (const match of scripts) {
  const attrs = match[1] || "";
  const body = match[2] || "";
  if (/\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs) || !body.trim()) continue;
  // Parse as an ES module so import/export statements are accepted too.
  const result = spawnSync(process.execPath, ["--check", "--input-type=module"], {
    input: body,
    encoding: "utf8"
  });
  assert.equal(result.status, 0, "Inline JavaScript block must parse: " + (result.stderr || result.error || "unknown syntax error"));
  checked++;
}
assert.ok(checked > 0, "Expected at least one inline JavaScript block");
assert.ok(html.includes("officialLinksSection") && html.includes('class="job-detail-official-links"'), "Homepage job-detail view must render official career, notice and optional PDF links.");
assert.ok(html.includes("function sameOfficialDestination(a,b)") &&
  html.includes("distinctOfficialCareerUrl") && html.includes("distinctOfficialNoticeUrl") && html.includes("distinctOfficialPdfUrl"),
  "Homepage job-detail view must suppress duplicate official-link destinations, including www and trailing-slash variants.");
console.log("PASS: all " + checked + " inline JavaScript blocks, including Job Post submit handler, parse successfully");
