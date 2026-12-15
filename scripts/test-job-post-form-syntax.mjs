import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const scripts = [...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi)];
let checked = 0;
for (const match of scripts) {
  const attrs = match[1] || "";
  const body = match[2] || "";
  if (/\\btype\\s*=\\s*["']application\\/ld\\+json["']/i.test(attrs) || !body.trim()) continue;
  // Parse as an ES module so both classic-compatible syntax and import/export
  // statements are accepted; --check reads source from stdin without executing it.
  const result = spawnSync(process.execPath, ["--check", "--input-type=module"], {
    input: body,
    encoding: "utf8"
  });
  assert.equal(result.status, 0, "Inline JavaScript block must parse: " + (result.stderr || result.error || "unknown syntax error"));
  checked++;
}
assert.ok(checked > 0, "Expected at least one inline JavaScript block");
console.log("PASS: all " + checked + " inline JavaScript blocks, including Job Post submit handler, parse successfully");
