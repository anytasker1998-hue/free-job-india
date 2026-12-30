import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const migrationSource = readFileSync(join(repoRoot, "scripts/switch-site-base-url.mjs"), "utf8");
const tempRoot = mkdtempSync(join(tmpdir(), "fji-domain-migration-"));

try {
  mkdirSync(join(tempRoot, "scripts"), { recursive: true });
  mkdirSync(join(tempRoot, "cloudflare"), { recursive: true });
  writeFileSync(join(tempRoot, "scripts/switch-site-base-url.mjs"), migrationSource);
  writeFileSync(
    join(tempRoot, "cloudflare/worker.js"),
    'const SITE_ORIGIN = "https://anytasker1998-hue.github.io";\n' +
      'const SITE_URL = "https://anytasker1998-hue.github.io/free-job-india/";\n'
  );
  writeFileSync(
    join(tempRoot, "index.html"),
    '<link rel="canonical" href="https://anytasker1998-hue.github.io/">\n' +
      '<a href="/free-job-india/">Home</a>\n'
  );

  const output = execFileSync(
    process.execPath,
    [join(tempRoot, "scripts/switch-site-base-url.mjs")],
    {
      cwd: tempRoot,
      env: { ...process.env, SITE_BASE_URL: "https://anytasker1998-hue.github.io/" },
      encoding: "utf8"
    }
  );

  const worker = readFileSync(join(tempRoot, "cloudflare/worker.js"), "utf8");
  const html = readFileSync(join(tempRoot, "index.html"), "utf8");
  assert.match(worker, /const SITE_ORIGIN = "https:\/\/anytasker1998-hue\.github\.io";/);
  assert.match(worker, /const SITE_URL = "https:\/\/freejobindia\.online\/";/);
  assert.match(html, /href="https:\/\/freejobindia\.online\/"/);
  assert.match(html, /href="\/"/);
  assert.doesNotMatch(worker + html, /anytasker1998-hue\.github\.io/);
  assert.match(output, /Old base references remaining: 0/);

  console.log("PASS: custom-domain migration updates path-based URLs and the Worker origin allowlist.");
} finally {
  rmSync(tempRoot, { recursive: true, force: true });
}
