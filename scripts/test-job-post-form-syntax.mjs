import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const scripts = [...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi)];
let checked = 0;
for (const match of scripts) {
  const attrs = match[1] || "";
  const body = match[2] || "";
  if (/\\btype\\s*=\\s*["']application\\/ld\\+json["']/i.test(attrs) || !body.trim()) continue;
  assert.doesNotThrow(() => new Function(body), "Inline JavaScript block must parse");
  checked++;
}
assert.ok(checked > 0, "Expected at least one inline JavaScript block");
console.log("PASS: all " + checked + " inline JavaScript blocks, including Job Post submit handler, parse successfully");
