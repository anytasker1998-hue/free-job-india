import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

assert.match(html, /function ensureAppCheck\(\)/,
  "App Check must be initialized lazily for authenticated Admin operations.");
assert.match(html, /getToken\(ensureAppCheck\(\)\)/,
  "Admin Pending reads must still request an App Check token.");
assert.match(html, /if\(isAdmin\)\{\s*ensureAppCheck\(\);/,
  "App Check must initialize before Admin RTDB listeners are attached.");
assert.doesNotMatch(html, /onValue\(query\(ref\(db,'approvedJobs'/,
  "Public latest-job reads must not call Firebase RTDB directly.");
assert.doesNotMatch(html, /get\(query\(ref\(db,'approvedJobs'/,
  "Public pagination must not call Firebase RTDB directly.");
assert.match(html, /async function refreshPublicApprovedJobs\(\)[\s\S]*?fetchApprovedJobsFromWorker\(\)/,
  "Public job refresh must use the sanitized Worker feed.");
assert.match(html, /async function loadAdjacentJobsPage\(direction\)[\s\S]*?loadAllApprovedJobs\(\)/,
  "Public pagination must use the public snapshot/Worker data.");
assert.match(html, /fullJobsCache=await fetchApprovedJobsFromWorker\(\)[\s\S]*?catch\(workerError\)\{[\s\S]*?fullJobsCache=await fetchApprovedJobsSnapshot\(\);/,
  "Public full-job cache must prefer the live Worker feed and use the generated snapshot only as an outage fallback.");

console.log("PASS: public job reads use the sanitized Worker feed; App Check remains for Admin RTDB access.");
