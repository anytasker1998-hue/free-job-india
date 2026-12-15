import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = await mkdtemp(path.join(os.tmpdir(), "fji-location-header-"));
try {
  const state = path.join(root, "odisha");
  const district = path.join(state, "khordha");
  await mkdir(district, { recursive: true });
  const html = '<!doctype html><html><head><title>Test</title></head><body><header><a>FREE JOB INDIA</a></header><main>Content</main></body></html>';
  await writeFile(path.join(state, "index.html"), html);
  await writeFile(path.join(district, "index.html"), html);
  const dry = spawnSync(process.execPath, ["scripts/sync-location-page-headers.mjs", "--root", root], { encoding: "utf8" });
  assert.equal(dry.status, 0, dry.stderr);
  const dryReport = JSON.parse(dry.stdout);
  assert.equal(dryReport.mode, "dry-run");
  assert.equal(dryReport.candidatePages, 2);
  assert.equal(dryReport.changedPages, 2);
  assert.equal(await readFile(path.join(state, "index.html"), "utf8"), html, "dry-run must not write");
  const write = spawnSync(process.execPath, ["scripts/sync-location-page-headers.mjs", "--root", root, "--write"], { encoding: "utf8" });
  assert.equal(write.status, 0, write.stderr);
  const updated = await readFile(path.join(district, "index.html"), "utf8");
  assert.match(updated, /data-fji-theme-toggle/);
  assert.match(updated, /assets\/css\/subpage-controls\.css/);
  const rerun = spawnSync(process.execPath, ["scripts/sync-location-page-headers.mjs", "--root", root], { encoding: "utf8" });
  assert.equal(rerun.status, 0, rerun.stderr);
  assert.equal(JSON.parse(rerun.stdout).alreadyUpdated, 2, "sync must be idempotent");
  console.log("PASS: dry-run, write mode, static controls, shared assets and idempotence");
} finally {
  await rm(root, { recursive: true, force: true });
}
