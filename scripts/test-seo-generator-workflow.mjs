import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const workflow = readFileSync(resolve(root, ".github/workflows/generate-job-pages.yml"), "utf8");

assert.match(workflow, /permissions:\s*\n\s+contents:\s*read\b/,
  "SEO generator workflow must use read-only repository permissions");
assert.doesNotMatch(workflow, /contents:\s*write\b/,
  "SEO generator workflow must never receive write permission");
assert.doesNotMatch(workflow, /\bgit\s+(?:commit|push|pull\s+--rebase)\b/,
  "SEO generator workflow must not commit, push or rebase main");
assert.match(workflow, /actions\/upload-artifact@v4/,
  "generated pages must be uploaded as a review artifact");
assert.match(workflow, /name:\s*generated-job-pages-/,
  "artifact must have a traceable run-specific name");
assert.match(workflow, /retention-days:\s*14/,
  "review artifact retention must be explicit");
assert.match(workflow, /if:\s*github\.ref\s*==\s*'refs\/heads\/main'/,
  "scheduled generation must remain restricted to main");
assert.match(workflow, /schedule:\s*\n\s+-\s+cron:/,
  "scheduled generation trigger must remain explicit");
assert.doesNotMatch(workflow, /actions\/deploy-pages@/,
  "generation-only workflow must not deploy the public website");

console.log("PASS: SEO generation workflow is read-only and artifact-only");
console.log("PASS: generated pages are retained as a review artifact");
console.log("PASS: workflow cannot commit, push or deploy website files");

assert.match(workflow, /workflow_dispatch:/,
  "manual generation trigger must remain available");
assert.match(workflow, /push:\s*\n\s+paths:/,
  "relevant source changes must trigger generation");
