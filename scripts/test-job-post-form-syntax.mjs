import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const generator = readFileSync(resolve(process.cwd(), "scripts/generate-job-pages.mjs"), "utf8");
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
let checked = 0;
for (const match of scripts) {
  const attrs = match[1] || "";
  const body = match[2] || "";
  if (/\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs) || !body.trim()) continue;
  const result = spawnSync(process.execPath, ["--check", "--input-type=module"], {
    input: body,
    encoding: "utf8"
  });
  assert.equal(result.status, 0, "Inline JavaScript block must parse: " + (result.stderr || result.error || "unknown syntax error"));
  checked++;
}
assert.ok(checked > 0, "Expected at least one inline JavaScript block");
assert.ok(html.includes("officialLinksSection") && html.includes('class="job-detail-official-links"'), "Homepage job-detail view must render official links.");
assert.ok(generator.includes("const distinctOfficialWebsiteUrl = officialWebsiteUrl;"), "Static pages must preserve the manually supplied Official Website URL.");
assert.ok(generator.includes("const distinctOfficialJobUrl = officialJobUrl;"), "Static pages must preserve the manually supplied Official Career Page URL.");
assert.ok(generator.includes('const distinctCareerPageUrl = id === "-PAAZ0fcEK5gqHVQnzDK" ? "" : careerPageUrl;'), "Static pages must preserve manual Official Job Notice URLs while retaining the verified OICL duplicate exception.");
assert.ok(generator.includes("const distinctNotificationPdfUrl = notificationPdfUrl;"), "Static pages must preserve the manually supplied Official Notification PDF URL.");
assert.ok(generator.includes("safeOfficialLink(job.careerPageUrl || job.officialJobNoticeUrl || job.officialNoticeUrl) || safeOfficialLink(overrides.careerPageUrl)"), "A blank legacy career-page override must not erase a manually supplied Firebase URL.");
assert.ok(generator.includes("safeOfficialPdfLink(job.notificationPdfUrl || job.officialNotificationPdfUrl || job.officialPdfUrl) || safeOfficialPdfLink(overrides.notificationPdfUrl)"), "A blank legacy PDF override must not erase a manually supplied Firebase URL.");
assert.ok(generator.includes("job.officialCareerPageUrl || job.officialCareerUrl"), "Static pages must support older Official Career Page field aliases.");
assert.ok(generator.includes("job.officialJobNoticeUrl || job.officialNoticeUrl"), "Static pages must support older Official Job Notice field aliases.");
assert.ok(html.includes("x.officialJobUrl=x.officialJobUrl||x.officialCareerPageUrl||x.officialCareerUrl||''"), "Dynamic job details must normalize legacy Official Career Page fields.");
assert.ok(html.includes("[officialNoticeUrl,lang==="), "Dynamic job details must not hide a duplicate Official Notice URL.");
assert.ok(html.includes("Static jobs snapshot fallback failed:"), "Background job refresh must preserve the static snapshot on network failure.");
assert.ok(html.includes("Prefer the freshly generated static snapshot") && html.includes("Check the static generated snapshot before the slower live Worker fallback."), "Job loading must fall back to the static snapshot before showing an error.");
assert.ok(html.includes("Date.now()-generatedAt>30*24*60*60*1000") && !html.includes("Date.now()-generatedAt>15*60*1000"), "Cached approved-job snapshots up to 30 days old must remain available as a fallback when live refresh fails.");
assert.ok(!html.includes("seenOfficialDestinations.has(key)"), "Homepage must not silently hide manually supplied official links that share a destination.");
assert.ok(html.includes("apply,applyUrl:apply,...officialLinks,status:'approved',updatedAt:Date.now()}"), "Admin edits to approved job links must update sitemap lastmod.");
assert.ok(html.includes("status:'pending',updatedAt:Date.now()}"), "Admin edits to pending job links must retain a fresh update timestamp.");
assert.ok(html.includes("approvedAt,updatedAt:approvedAt}"), "Approving a job must set the public page update timestamp.");
assert.ok(html.includes("function jobCreatedAt(j){const approved=Number(j&&j.approvedAt);if(Number.isFinite(approved)&&approved>0)return approved;"), "Latest Jobs must sort by approval time so a newly approved older post appears first.");
assert.ok(html.includes("if(publishedImmediately){") && html.includes("सार्वजनिक Live Feed में Job verify नहीं हुई"), "Admin must never claim a job is live when the public feed could not verify it.");
assert.ok(html.includes("let data=null,lastError=null,publicFeedVerified=false;") && html.includes("return publicFeedVerified;"), "An authenticated Firebase fallback must never be mistaken for public Worker feed verification.");
assert.ok(html.includes("const approved=snapshot.val();") && html.includes("Keep the record visible in this Admin session while reporting it as unverified."), "A saved approval may be shown to the Admin while the public feed remains explicitly unverified.");
assert.ok(html.includes("Approval Firebase में सेव हुई; सार्वजनिक Live Feed की पुष्टि alert में दी गई है।"), "Pending list status must not claim a job is publicly live before Worker verification.");

assert.ok(generator.includes(".sort((a, b) => (Number(b[1].approvedAt) || Number(b[1].createdAt) || 0) - (Number(a[1].approvedAt) || Number(a[1].createdAt) || 0));"), "Generated Latest Jobs and snapshots must sort by approval time, falling back to creation time.");

assert.ok(html.includes("createdAt:Number(j.createdAt)||approvedAt"), "Approval must keep or create a fresh timestamp so the approved job is consistently sorted into Latest Jobs.");
assert.ok(html.includes("fullJobsCache=null;fullJobsCacheAt=0;latestJobsCacheAt=0;"), "Approval and live-job edits must invalidate stale public list caches.");
assert.ok(html.includes("publishApprovedJobImmediately(id)") && html.includes("liveMode='paged';livePageNumber=1;liveJobsPage=1;"), "Approving a job must immediately switch to Latest Jobs page one and publish the new job visibly.");
assert.ok(html.includes("for(let attempt=0;attempt<3;attempt++)") && html.includes("get(ref(db,'approvedJobs/'+jobId))"), "Immediate approval publishing must retry the live Worker feed and verify the Firebase approved record as fallback.");
assert.ok(html.includes("resetToLatestJobs(true);$('liveJobs').scrollIntoView"), "Selecting Latest Jobs must bypass the one-minute stale-list cache.");
assert.ok(html.includes("try{await refreshPublicApprovedJobs();}catch(refreshError)"), "Approval must immediately refresh the authoritative public approved-jobs feed.");
assert.ok(html.includes("fullJobsCache=await fetchApprovedJobsFromWorker();") && html.includes("fullJobsCache=await fetchApprovedJobsSnapshot();"), "Search and Archive must prefer the live approved-jobs feed and use snapshots only as fallback.");
assert.ok(html.includes("window.setInterval(run,60000)") && html.includes("document.addEventListener('visibilitychange'"), "Public job listings must refresh periodically and when visitors return to the tab.");
console.log("PASS: " + checked + " inline JavaScript blocks parse; official links remain visible; job loading has a static snapshot fallback.");

// A manually saved Firebase value must take precedence over a stale generated override.
assert.ok(generator.includes("safeOfficialLink(job.officialWebsiteUrl || job.officialWebsite) || safeOfficialLink(overrides.officialWebsiteUrl)"), "Manual Official Website URL must override stale generator data.");
assert.ok(generator.includes("safeOfficialLink(job.officialJobUrl || job.officialCareerPageUrl || job.officialCareerUrl) || safeOfficialLink(overrides.officialJobUrl)"), "Manual Career Page URL must override stale generator data.");
assert.ok(generator.includes("safeOfficialLink(job.careerPageUrl || job.officialJobNoticeUrl || job.officialNoticeUrl) || safeOfficialLink(overrides.careerPageUrl)"), "Manual Job Notice URL must override stale generator data.");
assert.ok(generator.includes("safeOfficialPdfLink(job.notificationPdfUrl || job.officialNotificationPdfUrl || job.officialPdfUrl) || safeOfficialPdfLink(overrides.notificationPdfUrl)"), "Manual PDF URL must override stale generator data.");

assert.ok(generator.includes('["-P9DgBYZTMdhNiwi5Ktt", "2027-01-21"]  // Eastern Railway Apprentices: official application portal closes 21 Jan 2027'), "Eastern Railway must remain active through its verified 21 January 2027 deadline.");
assert.ok(generator.includes('["-P9DgBYZTMdhNiwi5Ktt", "2027-01-02"], // RRC Eastern Railway Apprentice: links/deadline verified and page refreshed'), "Eastern Railway sitemap lastmod must record the actual page update date, not its future closing date.");
assert.ok(generator.includes('const expired = !!last && last < indiaToday;') && generator.includes('const applyVisible = !expired && !!apply;') && generator.includes('!expired && !duplicateOf'), "Expired jobs must automatically lose Apply visibility and JobPosting schema while remaining archived.");
assert.ok(generator.includes('const officialJobUrl = id === "-PAAZ0fcEK5gqHVQnzDK"'), "OICL must use its verified Careers destination instead of a stale Firebase URL.");
assert.ok(generator.includes('id === "-P9vhYKokO-St7yFjW_o"\n    ? "https://dmibhopal.mp.gov.in/uploads/events/b77c2b6dbf973b31c2c045cb321e6e81.pdf"'), "DMI must use its verified current deputation PDF instead of a stale unrelated PDF.");
