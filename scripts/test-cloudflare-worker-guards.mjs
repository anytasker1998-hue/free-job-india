import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve, relative as relativePath } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const source = readFileSync(resolve(root, "cloudflare/worker.js"), "utf8");
assert.match(source, /function publicApprovedJobs\(jobs\)[\s\S]*?delete publicJob\.officialLinkSuggestions;[\s\S]*?publicJobs\[id\] = publicJob;/,
  "Public approved-jobs responses must omit Admin-only official-link search suggestions.");
assert.ok(source.includes("return json(publicApprovedJobs(jobs), 200, origin);"),
  "The public approved-jobs endpoint must sanitize records before returning them.");
assert.ok(source.includes("Array.isArray(result.data?.web)"), "Firecrawl v2 web search results must be read from data.web.");
assert.ok(source.includes("const searchQueries = [") && source.includes("if (rows.length >= 8) break;"), "Official-link discovery must try a broader fallback query when the exact search returns too few results.");
assert.ok(source.includes("const isPdf = /\\.pdf$/i.test(parsed.pathname);") &&
  source.includes("const isNotice = /notification|advertisement|detailed notice|notice/i.test(path + \" \" + titleText);"),
  "Automatic official-link discovery must classify actual PDF files separately from HTML notice pages.");
assert.ok(source.includes('suggestions.status === "no_results" && suggestions.provider === "firecrawl_v2" && searchedAt > now - 6 * 60 * 60 * 1000'), "Jobs with no search results must be eligible for another automatic attempt after six hours.");
assert.ok(source.includes('suggestions.provider === "firecrawl_v2"'), "Legacy no-results searches must be eligible for automatic retry after the Firecrawl response parser fix.");
assert.match(source, /const missingLinks = !job\.applyUrl \|\| !job\.officialWebsiteUrl \|\| !job\.officialJobUrl \|\| !job\.careerPageUrl;/, "Automatic official-link backfill must require the four core links but keep notification PDF optional.");
assert.ok(source.includes('console.log("Official link search saved:", JSON.stringify({'), "Successful official-link searches must log after Firebase saves succeed.");
// Official-link auto-publication may trust an existing official URL for this same
// job's exact hostname (including acronym domains), but still requires title evidence.
assert.match(source, /trustedOfficialUrls/);
assert.match(source, /trustedHosts\.has\(host\)/);
assert.ok(!source.includes(String.raw`replace(/^www\\./`), "Trusted official URL host normalization must use the literal-dot www prefix regex, not a double-escaped pattern.");
assert.match(source, /verifiedOfficialLinkAssignments\(suggestions\.candidates, job\.title, job\.org, \[job\.officialWebsiteUrl, job\.officialJobUrl, job\.careerPageUrl\]\)/);
for (const key of ["candidateCount:", "noticeCount:", "careerCount:", "pdfCount:"]) assert.ok(source.includes(key), "Official-link success telemetry is missing " + key);
assert.ok(source.includes('console.log("Official link search status saved:", JSON.stringify({') && source.includes('status: "unavailable"'), "Failed official-link searches must log that the unavailable status was saved.");
assert.ok(source.includes('console.log("Automatic official-link backfill queue:", JSON.stringify({') && source.includes("eligibleJobs:") && source.includes("batchSize:"), "Automatic backfill must log eligible queue size and current batch size.");
assert.ok(source.includes('Number(b.collection === "approvedJobs") - Number(a.collection === "approvedJobs")'), "Approved jobs must be prioritized ahead of pending jobs in the automatic official-link backfill queue.");
assert.ok(source.includes("function verifiedOfficialLinkAssignments(candidates, title, org, trustedOfficialUrls = [])") &&
  source.includes("hostMatchesOrg") && source.includes("titleMatches >="),
  "Only official-looking organization domains with matching job-title evidence may be auto-published.");
assert.ok(source.includes("/apply|application|online.?form|registration|register/i") &&
  source.includes('if (apply) assignments.applyUrl = apply.url') && source.includes('if (website) assignments.officialWebsiteUrl = website.url'),
  "Application portal results must be classified separately and saved to applyUrl.");

assert.ok(source.includes("if (!record[field] && verifiedAssignments[field]) patch[field] = verifiedAssignments[field]"),
  "Automatic official-link publishing must never overwrite an Admin-entered URL.");
assert.ok(source.includes("const publishedFields = linkFields.filter(field => Object.prototype.hasOwnProperty.call(patch, field));") &&
  source.includes("if (publishedFields.length) patch.updatedAt = Date.now();") &&
  source.includes("return { collection: target, publishedFields };"),
  "Verified public-link changes must update Firebase updatedAt without changing it for suggestion-only saves.");
assert.ok(source.includes("verifiedPublishedCount: saved.publishedFields.length"),
  "Official-link telemetry must report how many verified fields were published.");
assert.ok(source.includes("searchedAt < now - 6 * 60 * 60 * 1000"),
  "Incomplete official-link searches must retry after a cooldown instead of blocking the queue.");

assert.ok(source.includes("return Object.keys(verified).some(field => !job[field]) || searchedAt < now - 6 * 60 * 60 * 1000;"),
  "Backfill must select jobs with verified empty fields and retry incomplete searches after six hours.");
assert.ok(source.includes("const refreshedSuggestions = { ...suggestions, searchedAt: now };"),
  "Applying saved suggestions must refresh searchedAt so the same jobs do not remain at the head of every cron batch.");
assert.ok(source.includes("const batch = jobs.slice(0, 10);"),
  "Automatic official-link backfill must stay within the Cloudflare subrequest budget.");
assert.ok(source.includes("const conflictingHostState = INDIAN_STATE_SLUGS.find(state => hostCompact.includes(state) && !contextCompact.includes(state));") &&
  source.includes("if (conflictingHostState) return false;"),
  "Official-link verification must reject domains belonging to a different Indian state.");
assert.ok(source.includes('"https://www.slprbassam.in/"') && source.includes('"https://slprb.ap.gov.in/"') &&
  source.includes("Applied verified official-link correction:"),
  "The known Andhra Pradesh versus Assam official website mismatch must be corrected only for the exact bad value.");
assert.ok(source.includes("if (correctionNeeded) return true;"),
  "Exact known official-link corrections must bypass the normal search cooldown and be processed immediately.");
assert.ok(source.includes("].filter(({ id, job }) => {") && source.includes("const correction = OFFICIAL_LINK_CORRECTIONS[id];"),
  "Known official-link corrections must be selected using each job ID in the backfill filter.");
assert.ok((source.match(/discoverOfficialLinks\(env, item\.id, clean\(item\.job\.title, 120\), clean\(item\.job\.org, 160\), \{ accessToken, collection: item\.collection \}\)/g) || []).length === 2,
  "Every backfill discovery call must pass its cached token and known collection.");
assert.ok(source.includes("context?.collection && context?.accessToken") && source.includes("context = null"),
  "Backfill saves must use the known collection and cached token to avoid probing both Firebase collections for every job.");
assert.ok(source.includes("else if (Number(suggestions.searchedAt || 0) < now - 6 * 60 * 60 * 1000)"),
  "Saved weak-result suggestions must trigger a fresh search after the six-hour cooldown.");




execFileSync(process.execPath, ["--check", resolve(root, "assets/js/main.js")]);
console.log("PASS: main frontend JavaScript parses successfully after on-demand question-bank extraction");
const frontendHtml = readFileSync(resolve(root, "index.html"), "utf8");
assert.match(frontendHtml, /function showJobDetailLoadError\(id,message\)/,
  "A transient job-detail load failure must show a visible retry state instead of a blank page.");
assert.match(frontendHtml, /id="retryRequestedJob"/,
  "The job-detail recovery state must expose a working retry control.");
assert.match(frontendHtml, /const backup=await fetchApprovedJobsFromWorker\(\)/,
  "A failed direct Firebase job read must fall back to the public approved-jobs Worker feed.");
assert.match(frontendHtml, /const snapshot=await fetchApprovedJobsSnapshot\(\)/,
  "A job missing from the Worker response must be checked against the recent static approved-jobs snapshot before showing Job Not Found.");
assert.ok(frontendHtml.includes("const pdfCandidate=getApplyUrl({apply:j.notificationPdfUrl||j.officialNotificationPdfUrl||j.officialPdfUrl});") &&
  frontendHtml.includes("decodeURIComponent(new URL(pdfCandidate).pathname)"),
  "Dynamic job details must only display an optional PDF link when its path ends in .pdf, including legacy field names.");
assert.ok(!frontendHtml.includes("seenOfficialDestinations.has(key)"),
  "Dynamic job details must not silently hide a manually supplied official link when its URL matches Apply or another field.");
assert.match(frontendHtml, /for\(const \[linkUrl,linkTitle,linkDescription\] of officialLinkCandidates\)/,
  "Every non-empty official link field must render under its own label.");
assert.match(frontendHtml, /if\(jobDetailRequests\.get\(id\)===request\)jobDetailRequests\.delete\(id\)/,
  "Concurrent job-detail requests must clean up only their own request entry.");
assert.match(frontendHtml, /event\.target\?\.closest\?\.\('a\[href\]'\)/,
  "Job-card navigation must safely handle click targets that are not ordinary element nodes.");

const frontendMain = readFileSync(resolve(root, "assets/js/main.js"), "utf8");
const frontendBanks = readFileSync(resolve(root, "assets/js/question-banks.js"), "utf8");
const displayPreferences = readFileSync(resolve(root, "assets/js/site-preferences.js"), "utf8");
const teamSectionStart = frontendHtml.indexOf('<section class="team-section"');
const teamSectionEnd = frontendHtml.indexOf("</section>", teamSectionStart);
const teamSection = frontendHtml.slice(teamSectionStart, teamSectionEnd);
assert.ok(existsSync(resolve(root, "assets/images/team-saroj-naik.jpg")) &&
  existsSync(resolve(root, "assets/images/team-member-2.jpg")),
  "Team portraits must be stored as binary JPEG assets");
assert.match(teamSection, /src="assets\/images\/team-saroj-naik\.jpg" width="439" height="700" loading="lazy" decoding="async"/,
  "First team portrait must use a dimensioned, natively lazy-loaded JPEG");
assert.match(teamSection, /src="assets\/images\/team-member-2\.jpg" width="500" height="667" loading="lazy" decoding="async"/,
  "Second team portrait must use a dimensioned, natively lazy-loaded JPEG");
assert.doesNotMatch(teamSection, /data-fji-src|\.b64/,
  "Team section must not fetch base64 text or build data URLs at runtime");

execFileSync(process.execPath, ["--check", resolve(root, "assets/js/question-banks.js")]);
assert.doesNotThrow(() => new Function(frontendMain), "Extracted main JavaScript must pass a complete syntax parse");
assert.ok(!frontendHtml.includes('<script src="assets/js/main.js" defer></script>'),
  "Homepage must not eagerly execute the resource engine");
assert.ok(!frontendHtml.includes('rel="preload" as="script" href="assets/js/main.js"'),
  "Homepage must not preload the resource engine");
assert.ok(frontendHtml.includes("script.src='assets/js/main.js'") &&
  frontendHtml.includes("await fjiEnsureMainJs()"),
  "Homepage must load the resource engine on demand when a resource is opened");
assert.ok(frontendMain.length > 50000 && frontendMain.length < 100000,
  "Main application must stay separate from the large question-bank payload");
assert.ok(frontendBanks.length > 300000, "Question-bank payload must remain in its own external asset");
assert.ok(!frontendHtml.includes("question-banks.js"), "Homepage must not eagerly load the question-bank payload");
assert.ok(frontendMain.includes("script.src='assets/js/question-banks.js'") &&
  frontendMain.includes("document.head.appendChild(script)"),
  "Question banks must load dynamically only when requested");
assert.ok(frontendMain.includes("async function showResource(type){") && frontendMain.includes("await ensureQuestionBanksLoaded();"),
  "Every resource page must await the question-bank loader before using question counts");
assert.ok(frontendMain.includes("let sharedPracticeQuestions=[];") &&
  frontendMain.includes("sharedPracticeQuestions,opscPrelimsQuestions"),
  "Shared practice questions must be populated by the on-demand loader for resource counts and mock tests");
const resourcePracticeStart = frontendMain.slice(
  frontendMain.indexOf("document.getElementById('resourceStartPractice').onclick"),
  frontendMain.indexOf("if(type==='papers')")
);
assert.ok(resourcePracticeStart.length > 0, "Resource guide must provide a Practice this exam action");
for (const [category, sector] of Object.entries({
  sscCglCategory:"ssc",sscChslCategory:"ssc",sscMtsCategory:"ssc",sscGdCategory:"ssc",
  railNtpcCategory:"railway",railGroupDCategory:"railway",railAlpCategory:"railway",railTechnicianCategory:"railway",
  ibpsPoCategory:"banking",ibpsClerkCategory:"banking",sbiPoCategory:"banking",sbiClerkCategory:"banking",
  ctCategory:"teaching",odishaPoliceCategory:"police",opscPrelimsCategory:"odisha",osscCglCategory:"odisha",generalCategory:"general"
})) {
  assert.ok(resourcePracticeStart.includes(category+":'"+sector+"'"),
    "Resource practice must route "+category+" to the "+sector+" mock-test sector");
}
assert.ok(resourcePracticeStart.indexOf("mockSector.dispatchEvent(new Event('change'))") <
  resourcePracticeStart.indexOf("mockSelect.dispatchEvent(new Event('change'))"),
  "Mock-test sector must refresh before restoring the selected exam category");
assert.ok(resourcePracticeStart.includes("mockState.value=targetSector==='odisha'?'OD':'all'"),
  "Odisha state exam selection must set the Odisha state filter before rebuilding mock categories");
console.log("PASS: Resource guide Practice action preserves the selected exam, sector and Odisha state");

const frontend = frontendHtml.replace('<script>\n/* Reliable delegated navigation and emergency exam fallback. */', '<script>' + frontendMain + '</script>\n<script>\n/* Reliable delegated navigation and emergency exam fallback. */') + "\n<script>" + frontendBanks + "</script>";
assert.match(source, /async function reserveGlobalJobKey\([\s\S]*?If-Match/,
  "Global job identity must use Firebase ETag reservation to prevent cross-IP concurrent duplicates");
assert.match(source, /async function findExistingJobDuplicate\([\s\S]*?approvedJobs\.json[\s\S]*?pendingJobs\.json/,
  "Public submissions must be checked against both approved and pending records");
assert.match(source, /duplicateJobKeys\(candidate\)/,
  "Worker must compare stable recruitment identity keys rather than only same-IP recent payloads");
assert.match(frontend, /function findDuplicateJob\([\s\S]*?approvedDuplicate=findDuplicateJob[\s\S]*?pendingDuplicate=findDuplicateJob/,
  "Admin approval must check both existing approved jobs and other pending jobs");
console.log("PASS: cross-IP global duplicate checks and Admin approval duplicate checks are present");

assert.match(source, /async function releaseGlobalJobKey\([\s\S]*?reservationId[\s\S]*?body: "null"/,
  "Temporary duplicate locks must be conditionally released after each submission attempt");
const seoGenerator = readFileSync(resolve(root, "scripts/generate-job-pages.mjs"), "utf8");
assert.match(frontendHtml, /fjiTrackEvent\?\.\('search_used'/,
  "Homepage search submissions must send the search_used event without raw search text");
assert.match(frontendHtml, /fjiTrackEvent\?\.\('filter_used'/,
  "Homepage state, category, qualification and district filters must send filter_used");
assert.match(frontendHtml, /fjiTrackEvent\?\.\('state_page_view'/,
  "Homepage state selection must send state_page_view");
assert.match(seoGenerator, /gtag\('event', 'job_apply_click'/,
  "Generated job pages must send one job_apply_click event when the official apply link is clicked");
assert.doesNotMatch(seoGenerator, /gtag\('event', '(?:apply_click|outbound_apply_click)'/,
  "Generated job pages must not send legacy duplicate Apply-click events");
assert.match(seoGenerator, /gtag\('event','share_click'/,
  "Generated job pages must send share_click from the job share control");
assert.match(frontendHtml, /fjiTrackEvent\('job_apply_click'/,
  "Dynamic job detail pages must send job_apply_click");
assert.doesNotMatch(frontendHtml, /fjiTrackEvent\('(?!job_apply_click)[^']*apply_click'/,
  "Dynamic job detail pages must not send legacy duplicate Apply-click events");
assert.match(frontendHtml, /fjiTrackEvent\?\.\('share_click'/,
  "Dynamic job detail pages must send share_click");
const locationAnalytics = readFileSync(resolve(root, "location-pages.js"), "utf8");
assert.match(locationAnalytics, /gtag\('event','state_page_view'/,
  "Static state landing pages must send state_page_view");

const seoWorkflow = readFileSync(resolve(root, ".github/workflows/generate-job-pages.yml"), "utf8");
assert.match(seoWorkflow, /git add jobs jobs-sitemap\.xml latest-jobs\.json approved-jobs-snapshot\.json/,
  "SEO workflow must commit the generated approved-jobs snapshot so static filters can load it");
const robots = readFileSync(resolve(root, "robots.txt"), "utf8");
const sitemapIndex = readFileSync(resolve(root, "sitemap.xml"), "utf8");
assert.match(robots, /^Sitemap: https:\/\/freejobindia\.online\/sitemap\.xml$/m,
  "robots.txt must advertise the canonical XML sitemap index");
assert.ok(sitemapIndex.includes("<sitemapindex") && sitemapIndex.includes("</sitemapindex>"),
  "Root sitemap must be a sitemap index");
const sitemapLocations = sitemapIndex.split("<loc>").slice(1).map(part => part.split("</loc>")[0]);
assert.ok(sitemapLocations.length > 0, "Sitemap index must contain child sitemap locations");
for (const location of sitemapLocations) {
  const url = new URL(location);
  assert.equal(url.origin, "https://freejobindia.online",
    "Child sitemap URLs must use the canonical GitHub Pages origin");
  const prefix = "/";
  const relativePath = url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) : "";
  assert.ok(relativePath && !relativePath.includes(".."), "Child sitemap path must stay inside the site");
  assert.ok(existsSync(resolve(root, relativePath)), `Sitemap child file is missing: ${relativePath}`);
  const child = readFileSync(resolve(root, relativePath), "utf8");
  assert.ok((child.includes("<urlset") && child.includes("</urlset>")) ||
    (child.includes("<sitemapindex") && child.includes("</sitemapindex>")),
    `Child sitemap XML must have a recognized root and closing tag: ${relativePath}`);
}
console.log(`PASS: sitemap index references ${sitemapLocations.length} existing child sitemaps on the canonical site origin`);

// Every generated job sitemap URL must resolve to an existing, indexable page
// whose canonical URL is exactly the URL advertised to search engines.
const jobsSitemap = readFileSync(resolve(root, "jobs-sitemap.xml"), "utf8");
assert.ok(jobsSitemap.includes("<urlset") && jobsSitemap.includes("</urlset>"),
  "Generated job sitemap must be a valid URL set");
const jobLocations = jobsSitemap.split("<loc>").slice(1).map(part => part.split("</loc>")[0]);
assert.ok(jobLocations.length > 0, "Generated job sitemap must contain canonical job URLs");
const sitemapJobPaths = new Set();
for (const location of jobLocations) {
  const url = new URL(location);
  assert.equal(url.origin, "https://freejobindia.online",
    "Job sitemap URLs must use the canonical GitHub Pages origin");
  const prefix = "/jobs/";
  assert.ok(url.pathname.startsWith(prefix), "Job sitemap URL must stay under /jobs/");
  const relative = url.pathname.slice("/".length);
  const pagePath = resolve(root, relative, "index.html");
  assert.ok(existsSync(pagePath), `Job sitemap page is missing: ${relative}`);
  const page = readFileSync(pagePath, "utf8");
  assert.ok(page.includes(`<link rel="canonical" href="${location}">`),
    `Job page canonical URL must match its sitemap URL: ${location}`);
  assert.doesNotMatch(page, /<meta name="robots" content="noindex,follow">/,
    `Noindex job pages must not appear in the jobs sitemap: ${location}`);
  sitemapJobPaths.add(relative);
}
function findJobPages(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const full = resolve(directory, entry.name);
    if (entry.isDirectory()) return findJobPages(full);
    return entry.isFile() && entry.name === "index.html" ? [full] : [];
  });
}
const generatedJobPages = findJobPages(resolve(root, "jobs"));
for (const pagePath of generatedJobPages) {
  const page = readFileSync(pagePath, "utf8");
  if (/<meta name="robots" content="noindex,follow">/.test(page)) {
    const relativeFile = relativePath(root, pagePath).replaceAll(String.fromCharCode(92), "/");
    const relative = relativeFile.endsWith("/index.html") ? relativeFile.slice(0, -11) : relativeFile;
    assert.ok(!sitemapJobPaths.has(relative),
      `Duplicate noindex job page must be excluded from the jobs sitemap: ${relative}`);
  }
}
console.log(`PASS: ${jobLocations.length} job sitemap URLs resolve to canonical indexable pages; duplicate noindex pages are excluded`);

const seoApplyBlock = seoGenerator.split("\n").filter(line => line.includes("function safeApply(value)") || line.includes("u.username") || line.includes("u.password") || line.includes("u.hostname"));
assert.ok(seoApplyBlock.some(line => line.includes("!u.username") && line.includes("!u.password")),
  "SEO job-page generation must reject apply URLs containing embedded credentials");
assert.ok(seoApplyBlock.some(line => line.includes("!!u.hostname")),
  "SEO job-page generation must reject URLs without a hostname");
console.log("PASS: generated SEO pages reject credential-bearing or hostless apply URLs");

const jobDetailStart = frontend.indexOf("function showJobDetail(id,j){");
const jobDetailBlock = frontend.slice(jobDetailStart, frontend.indexOf("document.addEventListener('fji-language-change'", jobDetailStart));
assert.ok(jobDetailBlock.length > 0, "Public job detail renderer must exist");
assert.match(jobDetailBlock, /!expired&&applyUrl/,
  "Expired job detail pages must not show an Apply button");
assert.match(jobDetailBlock, /expired\?'noindex,follow':'index,follow'/,
  "Expired job details must be marked noindex at runtime");
assert.match(jobDetailBlock, /if\(expired\)[\s\S]*?setAttribute\('content','noindex,follow'\)/,
  "Expired job details must explicitly update the robots meta tag");
const pageGeneratorStart = seoGenerator.indexOf("function pageFor(");
const jobPageGenerator = seoGenerator.slice(pageGeneratorStart, seoGenerator.indexOf("\nconst entries =", pageGeneratorStart));
assert.match(jobPageGenerator, /schemaAllowed\s*=\s*!!\([\s\S]*?!expired/,
  "Static job pages must omit JobPosting structured data after the deadline");
assert.match(jobPageGenerator, /!expired&&apply\?/,
  "Static expired job pages must not render an application link");
assert.match(jobPageGenerator, /status \$\{expired\?'closed':'open'\}/,
  "Static job pages must label expired vacancies as closed");
assert.match(seoGenerator, /Keep canonical job detail pages discoverable as archive pages after the application deadline/,
  "Canonical expired job pages should remain discoverable as archive references");
console.log("PASS: expired job pages suppress Apply links and JobPosting schema while remaining useful archive pages");

// Static SEO-page integrity regression checks.
assert.ok(seoGenerator.includes('"&": "&amp;"') &&
  seoGenerator.includes('"<": "&lt;"') && seoGenerator.includes('">": "&gt;"'),
  "SEO page output must HTML-escape ampersands and angle brackets");
assert.match(seoGenerator, /function safeApply\(value\)[\s\S]*?\["http:", "https:"\]/,
  "SEO page Apply links must allow only HTTP and HTTPS protocols");
assert.match(seoGenerator, /const entries = Object\.entries\(jobs\)\.filter\(\(\[id, job\]\) =>[\s\S]*?\^\[A-Za-z0-9_-\]\+\$[\s\S]*?!Array\.isArray\(job\)/,
  "SEO generation must accept only safe Firebase IDs and plain job objects");
assert.match(seoGenerator, /duplicateOfById\.set\(id, SITE \+ "jobs\/" \+ encodeURIComponent\(originalId\) \+ "\/"\)/,
  "Duplicate recruitment records must point to the original canonical job URL");
assert.match(seoGenerator, /"noindex,follow" : "index,follow,max-image-preview:large"/,
  "Duplicate SEO pages must be noindex while canonical pages remain indexable");
assert.match(seoGenerator, /if \(!duplicateOfById\.has\(id\) && !page\.expired\) urls\.push\(\{ url: page\.url, lastmod \}\)/,
  "Only canonical job URLs may enter the jobs sitemap");
assert.match(seoGenerator, /<url><loc>\$\{esc\(x\.url\)\}<\/loc>\$\{x\.lastmod \? `<lastmod>\$\{x\.lastmod\}<\/lastmod>` : ""\}<\/url>/,
  "Generated job sitemap entries must include escaped URLs and optional lastmod dates");
assert.match(seoGenerator, /if \(!entries\.length\) throw new Error/,
  "SEO generation must refuse to replace the sitemap when no valid approved jobs are returned");
console.log("PASS: SEO job pages escape job content, validate links and IDs, de-duplicate canonicals and protect sitemap output");




// Static authorization regression checks for Admin UI actions.
// Firebase Rules remain the actual security boundary; these checks prevent
// accidental removal of the extra client-side admin checks and safe move flow.
const approvedAdminBlock = frontend.slice(
  frontend.indexOf("function renderApprovedJobsAdmin(data){"),
  frontend.indexOf("function renderPending(data){")
);
const pendingAdminBlock = frontend.slice(
  frontend.indexOf("function renderPending(data){"),
  frontend.indexOf("$('qualification').addEventListener")
);
assert.ok(approvedAdminBlock.length > 0 && pendingAdminBlock.length > 0,
  "Admin management handlers must exist");
const adminGuard = /if\(!auth\.currentUser\|\|auth\.currentUser\.uid!==ADMIN_UID\)/;
assert.equal((approvedAdminBlock.match(new RegExp(adminGuard.source, "g")) || []).length, 3,
  "Approved Job edit, search and delete handlers must all check Admin UID");
assert.match(approvedAdminBlock, /discover-official-links/,
  "Approved Live Jobs must provide an authenticated retry for official-link discovery");
assert.match(source, /saveOfficialLinkSuggestions[\s\S]*?approvedJobs[\s\S]*?pendingJobs/,
  "Official-link suggestions must be saved on the job's current Pending or Approved record");
assert.match(source, /url\.pathname === "\/discover-official-links"[\s\S]*?identity\.users\[0\]\?\.localId !== ADMIN_UID/,
  "Manual official-link discovery retries must verify the Admin UID");
assert.equal((pendingAdminBlock.match(new RegExp(adminGuard.source, "g")) || []).length, 3,
  "Pending edit, approve and delete handlers must all check Admin UID");
assert.match(pendingAdminBlock,
  /update\(ref\(db\),\{\['approvedJobs\/'\+id\]:\{[\s\S]*?\['pendingJobs\/'\+id\]:null\}\)/,
  "Approval must atomically move a job from pendingJobs to approvedJobs");
assert.match(frontend, /function isDateAwaited\(j\)[\s\S]*?TO BE ANNOUNCED[\s\S]*?DETAILED NOTIFICATION AWAITED/,
  "Admin date normalization must recognize common To Be Announced values without inventing a date");
assert.match(pendingAdminBlock, /const dateAwaited=isDateAwaited\(edited\)/,
  "Pending Admin edits must accept full To Be Announced wording as well as TBA");
assert.match(pendingAdminBlock, /remove\(ref\(db,'pendingJobs\/'\+id\)\)/,
  "Pending delete must target only the selected pending record");
assert.match(approvedAdminBlock, /remove\(ref\(db,'approvedJobs\/'\+id\)\)/,
  "Approved delete must target only the selected approved record");
console.log("PASS: Admin UID guards exist on all five Admin edit/approve/delete handlers");
console.log("PASS: approval atomically moves the job from pendingJobs to approvedJobs");
console.log("PASS: delete handlers target only their selected database path");

// Admin maintenance actions that write to approvedJobs must also be UID-gated.
for (const [buttonId, nextMarker] of [
  ["repairApprovedJobsBtn", "$('applyVerifiedJobFixesBtn').addEventListener"],
  ["applyVerifiedJobFixesBtn", "$('generateJobAuditBtn').addEventListener"]
]) {
  const start = frontend.indexOf("$('" + buttonId + "').addEventListener");
  const end = frontend.indexOf(nextMarker, start);
  const handler = frontend.slice(start, end);
  assert.ok(start >= 0 && end > start, buttonId + " handler must exist");
  assert.match(handler, adminGuard,
    buttonId + " must check Admin UID before database writes");
}
assert.match(frontend,
  /onAuthStateChanged\(auth,user=>\{[\s\S]*?if\(stopPendingListener\)\{stopPendingListener\(\);stopPendingListener=null;\}[\s\S]*?if\(stopApprovedAdminListener\)\{stopApprovedAdminListener\(\);stopApprovedAdminListener=null;\}/,
  "Admin database listeners must be stopped when the signed-in user is not Admin");
assert.match(frontend,
  /window\.__pendingJobsCache=null;[\s\S]*?window\.__approvedJobsAdminCache=null;/,
  "Admin-only job caches must be cleared for non-admin sessions");
console.log("PASS: Admin maintenance writes are UID-gated");
console.log("PASS: Pending and Approved admin listeners are stopped for non-admin sessions");

// Public job refresh must use the sanitized Worker feed; Firebase RTDB remains Admin-only.
const publicJobsRefreshStart = frontend.indexOf("async function refreshPublicApprovedJobs()");
const publicJobsRefreshEnd = frontend.indexOf("$('adminLoginForm').addEventListener('submit'", publicJobsRefreshStart);
assert.ok(publicJobsRefreshStart >= 0 && publicJobsRefreshEnd > publicJobsRefreshStart,
  "Public Worker job refresh must exist before Admin-only handlers");
const publicJobsRefresh = frontend.slice(publicJobsRefreshStart, publicJobsRefreshEnd);
assert.match(publicJobsRefresh, /fetchApprovedJobsFromWorker\(\)/,
  "Public live jobs must use the sanitized Worker feed");
assert.doesNotMatch(frontend, /onValue\(query\(ref\(db,'approvedJobs'/,
  "Public pages must not attach a Firebase RTDB approvedJobs listener");
assert.match(frontend, /stopApprovedAdminListener=onValue\(ref\(db,'approvedJobs'/,
  "Authenticated Admin must retain its approvedJobs listener");
console.log("PASS: public jobs use Worker feed; Firebase approvedJobs listener remains Admin-only");

// Automatically collected exam notices must stay constrained to official hosts
// and be escaped before insertion into the public page.
const examCollector = readFileSync(resolve(root, "scripts/fetch-exam-updates.mjs"), "utf8");
const examFeedUiStart = frontend.indexOf("async function renderExamUpdates(section){");
const examFeedUiEnd = frontend.indexOf("$('archiveBack').onclick", examFeedUiStart);
const examFeedUi = frontend.slice(examFeedUiStart, examFeedUiEnd);
assert.ok(examFeedUiStart >= 0 && examFeedUiEnd > examFeedUiStart,
  "Exam updates renderer must exist");
assert.match(examCollector, /await Promise\.all\(sources\.map\(async source => \{/ ,
  "Official source collection must run concurrently so slow sites do not block the whole feed");
assert.ok(examCollector.includes("https://www.osssc.gov.in/Applicant/Default.aspx") && examCollector.includes('host: "www.osssc.gov.in", manualOnly: true'),
  "OSSSC must remain a visible official manual link while the Actions runner cannot validate its TLS certificate");
assert.ok(examFeedUi.includes("https://www.osssc.gov.in/Applicant/Default.aspx") && !examFeedUi.includes("https://www.osssc.gov.in/Public/OSSSC/Default.aspx"),
  "Exam feed load-error fallback must point to the same current official OSSSC Applicant portal URL");
assert.ok(examCollector.includes("https://rrb.indianrailways.gov.in/") && examCollector.includes("manualOnly: true"),
  "RRB unified portal must remain visible as an official manual link when Actions cannot reach its host");
assert.match(examCollector, /if \(source\.manualOnly\) return;/,
  "Manual-only official portals must not be reported as failed automatic fetches");
assert.match(examCollector, /genericNoticeTitle[\s\S]*?if \(genericNoticeTitle\.test\(title\)\) continue;/,
  "Exam collector must suppress non-descriptive generic labels such as bare interview schedules and final results");
assert.match(examCollector, /if \(url\.protocol === "http:"\) url\.protocol = "https:";[\s\S]*?url\.protocol !== "https:"/, "Collector must upgrade legacy HTTP notice links to HTTPS and reject other schemes");
assert.match(examCollector, /url\.hostname === source\.host \|\| url\.hostname\.endsWith\("\." \+ source\.host\)/,
  "Exam collector must keep notice links on each configured official host");
assert.match(examFeedUi, /escapeHtml\(item\.title\)/,
  "Exam notice titles must be HTML-escaped");
assert.match(examFeedUi, /escapeHtml\(item\.source\)/,
  "Exam source labels must be HTML-escaped");
assert.match(examFeedUi, /u\.protocol!=='https:'[\s\S]*?u\.hostname===sourceHost/,
  "Exam notice links must be HTTPS and match their configured source host");
assert.match(examFeedUi, /target="_blank" rel="noopener noreferrer"/,
  "External exam notice links must use safe new-tab relationship attributes");
console.log("PASS: exam notice feed restricts official hosts, validates HTTPS links and escapes rendered text");
assert.match(examCollector, /MAX_SOURCE_BYTES\s*=\s*5_000_000/,
  "Official exam source responses must have a fixed 5 MB byte limit");
assert.match(examCollector, /getReader\(\)[\s\S]*?total\s*>\s*limit[\s\S]*?reader\.cancel/,
  "Official exam source body must be byte-counted while streaming and cancelled over limit");
assert.match(examCollector, /response\.url[\s\S]*?isOfficialHost\(finalUrl\.hostname,\s*source\.host\)/,
  "Fetch redirects must remain on the configured official HTTPS host");
console.log("PASS: exam collector enforces streamed response size cap and official-host redirect validation");

const examFeed = JSON.parse(readFileSync(resolve(root, "data/exam-updates.json"), "utf8"));
assert.ok(Number.isFinite(Date.parse(examFeed.generatedAt)),
  "Published exam feed must have a valid collection timestamp");
assert.ok(Array.isArray(examFeed.items) && Array.isArray(examFeed.sources),
  "Published exam feed must contain items and configured official sources");
const feedUrls = new Set();
const feedIds = new Set();
for (const item of examFeed.items) {
  assert.ok(item.id && item.title && item.source && item.sourceUrl && item.url && item.category,
    "Every published exam feed item must include its required metadata");
  assert.ok(!feedUrls.has(item.url), "Published exam feed must not contain duplicate notice URLs");
  assert.ok(!feedIds.has(item.id), "Published exam feed must not contain duplicate notice IDs");
  feedUrls.add(item.url);
  feedIds.add(item.id);
  const source = new URL(item.sourceUrl);
  const notice = new URL(item.url);
  assert.equal(source.protocol, "https:", "Exam feed source pages must use HTTPS");
  assert.equal(notice.protocol, "https:", "Exam notice links must use HTTPS");
  assert.equal(notice.protocol, "https:", "Exam notice links must use HTTPS");
  const sourceHost = source.hostname.toLowerCase().startsWith("www.") ? source.hostname.slice(4).toLowerCase() : source.hostname.toLowerCase();
  assert.ok(notice.hostname.toLowerCase() === sourceHost || notice.hostname.toLowerCase().endsWith("." + sourceHost),
    "Each published exam notice must remain on its configured official source host");
  assert.doesNotMatch(item.title.trim(), /^(?:interview\\s+schedule|final\\s+result|provisional\\s+result|written\\s+result|exam(?:ination)?\\s+schedule|admit\\s*card|answer\\s*key|result|syllabus)$/i,
    "Published exam feed must not contain non-descriptive generic notice titles");
}
console.log("PASS: published exam feed has valid metadata, unique IDs/URLs and official HTTPS notice links");

assert.match(examCollector, /"--proto",\s*"=https",\s*"--proto-redir",\s*"=https"/,
  "curl fallback must prohibit non-HTTPS initial requests and redirects");
assert.match(examCollector, /"--retry",\s*"2"[\s\S]*?"--retry-delay",\s*"2"[\s\S]*?"--retry-max-time",\s*"90"/,
  "curl fallback must retry transient official-source network failures with a bounded retry window");
assert.match(examCollector, /"--connect-timeout",\s*"15"[\s\S]*?"--max-time",\s*"45"/,
  "curl fallback must use bounded connection and total timeouts");
assert.match(examCollector, /"--max-filesize",\s*String\(MAX_SOURCE_BYTES\)/,
  "curl fallback must apply the configured maximum source file size");
assert.ok(examCollector.includes('"--write-out", marker + "%{url_effective}"'),
  "curl fallback must capture its final redirect URL");
assert.match(examCollector, /Fallback redirect left the configured official HTTPS host/,
  "curl fallback must reject redirects outside the configured official HTTPS host");
assert.match(examCollector, /Buffer\.byteLength\(html,\s*"utf8"\)\s*>\s*MAX_SOURCE_BYTES/,
  "curl fallback must independently enforce the 5 MB response byte cap");
console.log("PASS: curl fallback enforces HTTPS-only redirects, official-host allowlist and 5 MB byte cap");

assert.match(examFeedUi, /feedAgeMs[\s\S]*?36\*60\*60\*1000/,
  "Exam feed must calculate age against a 36-hour freshness window");
assert.match(examFeedUi, /feedStale[\s\S]*?staleNote/,
  "Exam feed must display a warning when collection is stale or its timestamp is invalid");
assert.match(examFeedUi, /staleNote\+archivedNote\+errorNote/,
  "Staleness and official-source fetch warnings must both be shown");
console.log("PASS: visitors are warned when automatic exam updates are older than 36 hours");
console.log("PASS: Admin-only job caches are cleared for non-admin sessions");
assert.match(source, /export default\s*\{/, "Worker default handler must exist");
const workerFactory = new Function(source.replace("export default {", "return {"));
const worker = workerFactory();

// Public SEO data endpoint must expose approved jobs only and reject foreign origins.
const approvedEndpointStart = source.indexOf('if (request.method === "GET" && url.pathname === "/approved-jobs")');
const approvedEndpointEnd = source.indexOf('if (!isAllowedOrigin(origin))', approvedEndpointStart);
const approvedEndpoint = source.slice(approvedEndpointStart, approvedEndpointEnd);
assert.ok(approvedEndpointStart >= 0 && approvedEndpointEnd > approvedEndpointStart,
  "Approved jobs GET endpoint must exist");
assert.match(approvedEndpoint, /origin && !isAllowedOrigin\(origin\)[\s\S]*?403/,
  "Approved jobs endpoint must reject foreign browser origins while accepting configured site origins");
assert.match(approvedEndpoint, /fetch\(DB_URL \+ "\/approvedJobs\.json"/,
  "Approved jobs endpoint must read only the approvedJobs database path");
assert.doesNotMatch(approvedEndpoint, /pendingJobs/,
  "Public approved jobs endpoint must never read pendingJobs");
console.log("PASS: public Worker data endpoint exposes approvedJobs only and rejects foreign origins");

// Contract check: Worker submissions must match the required Firebase pendingJobs
// fields and must never publish directly into approvedJobs.
const recordMatch = source.match(/const record = \{([\s\S]*?)\n      \};/);
assert.ok(recordMatch, "Worker pending job record must exist");
assert.match(source, /if \(!title \|\| !org \|\| !location \|\|\s*!details/,
  "Worker must not require qualification when the official notice omits it");
for (const field of [
  "title", "org", "location", "salary", "qualification", "category",
  "titleHi", "orgHi", "locationHi", "salaryHi", "detailsHi",
  "apply", "applyUrl", "officialJobUrl", "careerPageUrl", "notificationPdfUrl", "lastDate", "details", "status", "createdAt"
]) {
  assert.match(recordMatch[1], new RegExp("\\b" + field + "(?:\\s*:|\\s*,)"), `Pending job record must include ${field}`);
}
assert.match(recordMatch[1], /status:\s*"pending"/, "New submissions must remain pending");
assert.match(source, /fetch\(DB_URL\s*\+\s*"\/pendingJobs\.json"/, "Submissions must write only to pendingJobs");
assert.doesNotMatch(source, /fetch\(DB_URL\s*\+\s*"\/approvedJobs\.json"\s*,\s*\{\s*method:\s*"POST"/, "Public submission route must not write approvedJobs");
console.log("PASS: Worker pendingJobs record matches required Firebase fields");
console.log("PASS: public submissions cannot publish directly to approvedJobs");

// Frontend submission must route through the protected Worker and include
// the browser-issued one-time Turnstile token; no direct public DB write.
const postSubmitStart = frontend.indexOf("$('postForm').addEventListener('submit'");
const postSubmitEnd = frontend.indexOf("$('adminLoginForm').addEventListener('submit'", postSubmitStart);
const postSubmitHandler = frontend.slice(postSubmitStart, postSubmitEnd);
assert.ok(postSubmitStart >= 0 && postSubmitEnd > postSubmitStart,
  "Public Post Job submit handler must exist");
assert.match(postSubmitHandler, /fetch\(['"]https:\/\/[^'"]+\/submit-job['"]/,
  "Public Post Job form must submit through the protected Worker endpoint");
assert.doesNotMatch(postSubmitHandler, /if\(!getSelectedQualifications\(\)\.length\)/,
  "Qualification must remain optional when an official notice does not state it");
assert.match(frontendHtml, /Qualification <span>\(optional\)<\/span>/,
  "Post Job form must clearly label qualification as optional");
assert.match(postSubmitHandler, /turnstileToken:\s*window\.fjiTurnstileToken/,
  "Public Post Job form must send its Turnstile token to the Worker");
assert.match(postSubmitHandler, /window\.fjiResetTurnstile\?\.\(\)/,
  "Turnstile challenge must reset after each submission attempt");
assert.doesNotMatch(postSubmitHandler, /(?:set|push)\(ref\(db,\s*['"]pendingJobs/,
  "Public Post Job form must not write directly to Firebase pendingJobs");
console.log("PASS: frontend submissions use Worker + Turnstile, never direct pendingJobs writes");

const SITE_ORIGIN = "https://freejobindia.online";
const WORKER_URL = "https://worker.example.workers.dev";
const originalFetch = globalThis.fetch;
let outboundFetches = 0;
globalThis.fetch = async () => {
  outboundFetches++;
  throw new Error("Unexpected outbound request in guard test");
};

function makeRequest({ method = "POST", origin = SITE_ORIGIN, payload = {} } = {}) {
  return new Request(WORKER_URL + "/submit-job", {
    method,
    headers: {
      Origin: origin,
      "Content-Type": "application/json"
    },
    body: method === "POST" ? JSON.stringify(payload) : undefined
  });
}

function validPayload(overrides = {}) {
  const future = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  return {
    title: "Test Job",
    org: "Test Organization",
    location: "Bhubaneswar, Odisha",
    qualification: "Graduate",
    details: "Automated guard test only; must not be saved.",
    lastDate: future.toISOString().slice(0, 10),
    formOpenedAt: Date.now() - 5000,
    ...overrides
  };
}

try {
  // Preflight is answered without contacting external services.
  const preflight = await worker.fetch(
    new Request(WORKER_URL + "/submit-job", {
      method: "OPTIONS",
      headers: { Origin: SITE_ORIGIN }
    }),
    {}
  );
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), SITE_ORIGIN);

  // A foreign origin is rejected before any Firebase or Turnstile request.
  const foreignOrigin = await worker.fetch(
    makeRequest({ origin: "https://attacker.example", payload: validPayload() }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(foreignOrigin.status, 403);

  // Unsupported methods are rejected before any external request.
  const wrongMethod = await worker.fetch(
    new Request(WORKER_URL + "/submit-job", {
      method: "PUT",
      headers: { Origin: SITE_ORIGIN }
    }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(wrongMethod.status, 404);

  // Enforce the 30 KB cap using actual streamed bytes even without Content-Length.
  const oversized = await worker.fetch(
    makeRequest({ payload: validPayload({ details: "x".repeat(31000) }) }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(oversized.status, 413);

  // Malformed JSON and non-HTTP(S) application links are rejected before external calls.
  const malformedJson = await worker.fetch(
    new Request(WORKER_URL + "/submit-job", {
      method: "POST",
      headers: { Origin: SITE_ORIGIN, "Content-Type": "application/json" },
      body: "{"
    }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(malformedJson.status, 400);

  const unsafeApplyUrl = await worker.fetch(
    makeRequest({ payload: validPayload({ applyUrl: "javascript:alert(1)" }) }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(unsafeApplyUrl.status, 400);

  for (const field of ["officialJobUrl", "careerPageUrl", "notificationPdfUrl"]) {
    const unsafeOfficialUrl = await worker.fetch(
      makeRequest({ payload: validPayload({ [field]: "javascript:alert(1)" }) }),
      { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
    );
    assert.equal(unsafeOfficialUrl.status, 400, field + " must reject unsafe URL schemes");
  }

  // A filled honeypot is rejected before CAPTCHA verification or database writes.
  const honeypot = await worker.fetch(
    makeRequest({ payload: validPayload({ companyWebsite: "spam.example" }) }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(honeypot.status, 400);

  // Missing Turnstile secret fails closed before any external call.
  const missingSecret = await worker.fetch(
    makeRequest({ payload: validPayload() }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used" }
  );
  assert.equal(missingSecret.status, 503);

  // Missing CAPTCHA token is rejected before Firebase authentication/rate-limit/write.
  const missingToken = await worker.fetch(
    makeRequest({ payload: validPayload() }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(missingToken.status, 403);

  // A Turnstile network/API outage is retryable, not an invalid visitor token.
  let unavailableCalls = 0;
  globalThis.fetch = async (url) => {
    unavailableCalls++;
    assert.equal(String(url), "https://challenges.cloudflare.com/turnstile/v0/siteverify");
    throw new Error("simulated Turnstile network outage");
  };
  const unavailableChallenge = await worker.fetch(
    makeRequest({ payload: validPayload({ turnstileToken: "test-token" }) }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(unavailableChallenge.status, 503);
  assert.equal(unavailableCalls, 1, "Turnstile outage must stop before Firebase authentication or writes");

  // Turnstile tokens must be successful and bound to this site's expected action and hostname.
  for (const [label, verification] of [
    ["wrong action", { success: true, action: "other_action", hostname: "anytasker1998-hue.github.io" }],
    ["wrong hostname", { success: true, action: "job_submission", hostname: "attacker.example" }],
    ["unsuccessful challenge", { success: false, action: "job_submission", hostname: "anytasker1998-hue.github.io" }]
  ]) {
    let verifyCalls = 0;
    globalThis.fetch = async (url) => {
      verifyCalls++;
      assert.equal(String(url), "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        "Only the Turnstile verification endpoint may be called before challenge acceptance");
      return new Response(JSON.stringify(verification), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    };
    const rejected = await worker.fetch(
      makeRequest({ payload: validPayload({ turnstileToken: "test-token" }) }),
      { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
    );
    assert.equal(rejected.status, 403, `Turnstile ${label} must be rejected`);
    assert.equal(verifyCalls, 1, `Turnstile ${label} must stop before Firebase authentication or writes`);
  }
  globalThis.fetch = async () => {
    outboundFetches++;
    throw new Error("Unexpected outbound request in guard test");
  };
  console.log("PASS: Turnstile rejects unsuccessful challenges, wrong actions and wrong hostnames before Firebase");

  // TBA is accepted and proceeds to the mocked Turnstile network call, which fails closed.
   const awaitedDate = await worker.fetch(makeRequest({ payload: validPayload({ lastDate: 'TBA', lastDateStatus: 'awaited' }) }), { FIREBASE_SERVICE_ACCOUNT_JSON: 'not-used', TURNSTILE_SECRET: 'not-used' });
   assert.equal(awaitedDate.status, 403); // Date validation passed; the request is then rejected for its missing Turnstile token.

   // India-local dates must be assembled from date parts, never locale-dependent display strings.
assert.ok(source.includes("formatToParts(new Date())") && source.includes('indiaDate.year + "-" + indiaDate.month + "-" + indiaDate.day'),
  "Worker must compare YYYY-MM-DD India dates independent of runtime locale.");
assert.ok(frontendHtml.includes("formatToParts(new Date())") && frontendHtml.includes("return date.year+'-'+date.month+'-'+date.day;"),
  "Public form must use the same locale-independent YYYY-MM-DD India date key.");
const validFutureDate = await worker.fetch(
  makeRequest({ payload: validPayload({ lastDate: "2027-01-20" }) }),
  { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
);
assert.equal(validFutureDate.status, 403); // Date validation passed; missing Turnstile token is rejected next.

// Invalid future-shaped calendar date and too-fast form submissions are rejected before external calls.
   const invalidDate = await worker.fetch(
    makeRequest({ payload: validPayload({ lastDate: "2027-02-31" }) }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(invalidDate.status, 400);

  const tooFast = await worker.fetch(
    makeRequest({ payload: validPayload({ formOpenedAt: Date.now() - 100 }) }),
    { FIREBASE_SERVICE_ACCOUNT_JSON: "not-used", TURNSTILE_SECRET: "not-used" }
  );
  assert.equal(tooFast.status, 400);

  assert.equal(outboundFetches, 0, "guard failures must not call external services");
  console.log("PASS: CORS preflight for official site");
  console.log("PASS: foreign origin rejected");
  console.log("PASS: unsupported methods rejected");
  console.log("PASS: actual streamed request body capped at 30 KB");
  console.log("PASS: malformed JSON rejected");
  console.log("PASS: unsafe application URLs rejected");
  console.log("PASS: unsafe official notice, career and PDF URLs rejected");
  console.log("PASS: honeypot rejected before external calls");
  console.log("PASS: missing Turnstile secret fails closed");
  console.log("PASS: missing Turnstile token rejected before Firebase");
  console.log("PASS: invalid calendar date rejected");
  console.log("PASS: form submitted too quickly rejected");
  console.log("PASS: no external requests or Firebase writes on rejected requests");

// Firebase App Check is initialized lazily for authenticated Admin operations only.
assert.match(frontend, /function ensureAppCheck\(\)\{[\s\S]*?initializeAppCheck\(app,/,
  "Firebase App Check must be available through a lazy initializer");
assert.match(frontend, /isTokenAutoRefreshEnabled:true/,
  "App Check token auto-refresh must remain enabled for Admin sessions");
assert.doesNotMatch(frontend, /const appCheck=initializeAppCheck\(app,/,
  "Public visitors must not initialize App Check at page load");
assert.match(frontend, /if\(isAdmin\)\{\s*ensureAppCheck\(\);/,
  "App Check must initialize before authenticated Admin RTDB listeners");
console.log("PASS: Firebase App Check initializes lazily for Admin only with token auto-refresh");

// Pending job reads must remain inside the authenticated Admin-only branch.
const authListenerStart = frontend.indexOf("onAuthStateChanged(auth,user=>{");
const authListenerEnd = frontend.indexOf("document.addEventListener('fji-language-change'", authListenerStart);
const authListener = frontend.slice(authListenerStart, authListenerEnd);
assert.ok(authListenerStart >= 0 && authListenerEnd > authListenerStart,
  "Firebase auth-state listener must exist");
assert.match(authListener, /if\(isAdmin\)\{[\s\S]*?refreshPendingJobsAdmin\(\)/,
  "Pending jobs must be loaded only within the Admin branch");
assert.match(frontend, /async function readPendingJobsForAdmin\(\)[\s\S]*?user\.getIdToken\(\)[\s\S]*?getToken\(ensureAppCheck\(\)\)[\s\S]*?X-Firebase-AppCheck/,
  "Admin pending reads must use both Firebase Auth and App Check tokens");
assert.match(authListener, /else\{[\s\S]*?stopPendingListener\(\)[\s\S]*?window\.__pendingJobsCache=null;/,
  "Pending listener cleanup and cached pending data clearing must remain for non-Admin sessions");
assert.doesNotMatch(frontend, /onValue\(ref\(db,'pendingJobs'\)/,
  "Pending jobs must not use the failing modular-SDK live listener");
assert.match(authListener, /if\(user&&!isAdmin\)\{[\s\S]*?signOut\(auth\)\.catch\(/,
  "Signed-in non-Admin accounts must be signed out automatically");
console.log("PASS: Pending job REST reads are Admin-gated, use Auth + App Check, and clear cache for non-Admin sessions");
const archiveBlock = frontend.slice(frontend.indexOf("function renderArchive(data){"), frontend.indexOf("function renderClosingSoon(items){"));
assert.match(archiveBlock, /normalize\(["']NFKC["']\)/, "Archive duplicate matching must normalize Unicode text");
assert.match(archiveBlock, /\\p\{L\}.*\\p\{N\}/, "Archive duplicate matching must preserve Hindi and other Unicode letters and numbers");
assert.match(archiveBlock, /timeZone:\s*["']Asia\/Kolkata["']/, "Archive month grouping must use India time, not the visitor's device timezone");
console.log("PASS: job archive deduplicates Hindi/Unicode titles and groups months in India time");

const applyUrlBlock = frontend.split("\n").find(line => line.includes("function getApplyUrl(j)")) || "";
assert.match(applyUrlBlock, /new URL\(v\)/, "Apply links must be parsed as URLs before display");
assert.match(applyUrlBlock, /!u\.username&&!u\.password/, "Apply links must reject embedded credentials");
assert.match(applyUrlBlock, /u\.protocol===["']https:|u\.protocol===["']http:/, "Apply links must use HTTP or HTTPS only");
console.log("PASS: frontend apply links reject unsafe schemes and embedded credentials");
const adminEditApplyChecks = frontend.split("\n").filter(line => line.includes("getApplyUrl({apply") || line.includes("getApplyUrl({apply:edited.apply})"));
assert.ok(adminEditApplyChecks.some(line => line.includes("getApplyUrl({apply:rawApply})")), "Approved-job Admin edits must use strict URL parsing");
assert.ok(adminEditApplyChecks.filter(line => line.includes("getApplyUrl({apply:rawApply})")).length >= 2, "Pending and Approved Admin edits must use strict URL parsing");
console.log("PASS: Admin Pending and Approved edits use strict URL validation");
const adminSafeApplyWrites = frontend.split("\n").filter(line => line.includes("apply:safeApply,applyUrl:safeApply") || line.includes("apply,applyUrl:apply,status:'approved'") || line.includes("apply,applyUrl:apply,...officialLinks,status:'approved'"));
assert.ok(adminSafeApplyWrites.some(line => line.includes("apply:safeApply,applyUrl:safeApply")), "Pending Admin edits must store only the normalized safe URL");
assert.ok(adminSafeApplyWrites.some(line => line.includes("apply,applyUrl:apply,status:'approved'") || line.includes("apply,applyUrl:apply,...officialLinks,status:'approved'")), "Approved Admin edits must store only the normalized safe URL");
console.log("PASS: Admin job edits store normalized safe Apply URLs");
const approvalHandler = frontend.split("\n").filter(line => line.includes("rawApply=") || line.includes("rawApply&&!safeApply") || line.includes("apply:safeApply,applyUrl:safeApply"));
assert.ok(approvalHandler.some(line => line.includes("rawApply&&!safeApply")), "Approval must reject a supplied but unsafe apply URL");
assert.ok(approvalHandler.some(line => line.includes("apply:safeApply,applyUrl:safeApply")), "Approval must publish only the validated apply URL");
console.log("PASS: Admin approval blocks unsafe supplied apply URLs");


const searchCacheLoader = frontend.slice(
  frontend.indexOf("async function loadAllApprovedJobs(){"),
  frontend.indexOf("\n\nasync function resetToLatestJobs", frontend.indexOf("async function loadAllApprovedJobs(){"))
);
assert.match(searchCacheLoader, /Date\.now\(\)-fullJobsCacheAt<120000/,
  "Full approved-job search cache must refresh within 120 seconds");
assert.match(searchCacheLoader, /if\(fullJobsCachePromise\)return fullJobsCachePromise/,
  "Concurrent full-job searches must share one in-flight Firebase read");
assert.match(searchCacheLoader, /finally\{fullJobsCachePromise=null;\}/,
  "The shared search request must be cleared after completion or failure");
assert.match(seoGenerator, /approved-jobs-snapshot\.json[\s\S]*?directoryJobs\.map\(\(\[id, job\]\) => \(\{ id, job \}\)\)/,
  "SEO generation must publish an approved-only static snapshot for fast archive and filter views");
assert.match(frontend, /async function fetchApprovedJobsSnapshot\(\)[\s\S]*?approved-jobs-snapshot\.json[\s\S]*?30\*24\*60\*60\*1000/,
  "Full-job filters must prefer a static approved-jobs snapshot and accept cached snapshots up to 30 days old as an outage fallback");
assert.match(frontend, /const snapshotJobs=await fetchApprovedJobsSnapshot\(\)[\s\S]*?Object\.fromEntries\(livePageItems\|\|\[\]\)/,
  "Full search must merge fresh realtime first-page jobs into the static snapshot so newly approved jobs are searchable immediately");
assert.match(frontend, /const snapshotJobs=await fetchApprovedJobsSnapshot\(\)[\s\S]*?Object\.fromEntries\(livePageItems\|\|\[\]\)[\s\S]*?get\(ref\(db,'approvedJobs'\)\)[\s\S]*?fetchApprovedJobsFromWorker\(\)/,
  "Static snapshot loading must fall back to Firebase and then the existing Worker feed without changing access rules");
console.log("PASS: full job search keeps a short-lived cache and deduplicates concurrent reads");

const liveSearchStart = frontend.indexOf("function renderLive(data){");
const liveSearchEnd = frontend.indexOf("\nfunction renderPagedJobs(items)", liveSearchStart);
const liveSearch = frontend.slice(liveSearchStart, liveSearchEnd);
assert.ok(liveSearch.length > 0, "Live job search and filtering renderer must exist");
assert.match(liveSearch, /const requestedDistrict=new URLSearchParams\(location\.search\)\.get\('fjiDistrict'\)/,
  "Live search must read the selected district filter from the URL");
assert.match(liveSearch, /const selectedCategory=new URLSearchParams\(location\.search\)\.get\('fjiCategory'\)/,
  "Live search must read the selected category filter from the URL");
assert.match(liveSearch, /const selectedQualification=new URLSearchParams\(location\.search\)\.get\('fjiQualification'\)/,
  "Live search must read the selected qualification filter from the URL");
assert.match(liveSearch, /items=items\.filter\(\(\[id,j\]\)=>\{[\s\S]*?nationalLocation/,
  "State filtering must include nationwide vacancies as well as matching state locations");
assert.match(liveSearch, /const categoryFiltered=selectedCategory\?items\.filter/,
  "Category filtering must be applied after location filters and support exact category names");
assert.match(liveSearch, /return explicitMatch\|\|!!\(categoryPattern&&categoryPattern\.test\(searchable\)\)\|\|categoryText===normalizedSelected;/,
  "Category filtering must match both mapped category aliases and exact stored category values");
assert.match(frontend, /class="job-category-filter" href="\?fjiCategory=/,
  "Each live job card category label must link to its category filter");
assert.match(frontend, /#fji-category-nav a, #fji-qualification-nav a, \.job-category-filter/,
  "Job card category links must use the shared category filter click handler");
assert.match(liveSearch, /const qualificationFiltered=selectedQualification[\s\S]*?categoryFiltered\.filter/,
  "Qualification filtering must combine with the other selected filters");
assert.match(liveSearch, /searchTerms\.every\(term=>searchable\.includes\(term\)\)/,
  "Text search must combine with state, district, category and qualification filters");
assert.match(liveSearch, /filtered\.slice\(start,start\+JOBS_PER_PAGE\)/,
  "Search results must be paginated after all filters are applied");
assert.match(liveSearch, /liveJobsPage=Math\.min\(Math\.max\(1,liveJobsPage\),totalPages\)/,
  "Changing filters must keep the current page within the available result pages");
console.log("PASS: combined state, district, category, qualification, text-search and pagination guards");


const examAudioRenderer = frontend.slice(frontend.indexOf("function drawQuestion(){"), frontend.indexOf("\n    document.getElementById('startQuiz').disabled=true", frontend.indexOf("function drawQuestion(){")));
assert.match(examAudioRenderer, /id="listenExamQuestion"/, "Exam questions must expose an on-demand listen control");
assert.match(examAudioRenderer, /const spokenOptions=q\.o\.map/ , "Question audio must include all four answer options");
assert.match(examAudioRenderer, /new SpeechSynthesisUtterance\(\[prompt,\.\.\.spokenOptions\]\.join\('\. '\)\)/, "Question audio must read the question and all four options using built-in browser speech synthesis");
assert.match(examAudioRenderer, /utterance\.lang=en\?'en-IN':'hi-IN'/, "Question audio must follow the selected English or Hindi language");
assert.match(examAudioRenderer, /id="stopExamAudio"/, "Learners must be able to stop question audio");
assert.match(examAudioRenderer, /window\.speechSynthesis\.cancel\(\)/, "Audio must stop when the question changes");
console.log("PASS: bilingual on-demand question audio uses built-in browser speech synthesis with a stop control");

// Question records moved to the on-demand JSON bank file; inspect that source, not main.js.
const examQuestions = [...frontendBanks.matchAll(/\{\s*"q"\s*:\s*"([^"]*)"\s*,\s*"o"\s*:\s*\[([^\]]*)\]\s*,\s*"a"\s*:\s*(\d+)(?:\s*,\s*"e"\s*:\s*"([^"]*)")?(?:\s*,\s*"practiceSection"\s*:\s*"[^"]*")?\s*\}/g)];
assert.equal(examQuestions.length, 1088, "Lazy-loaded question banks should contain 1088 exam questions; category-detection examples are not exam questions");
const questionKeys = examQuestions.map(match => match[1].trim().toLowerCase() + "|" + match[2].replace(/\\s+/g, "").toLowerCase());
assert.equal(new Set(questionKeys).size, 1088, "All 1088 question-and-option sets should be unique; per-bank duplicate checks also run in test-question-bank.mjs");
for (const match of examQuestions) {
  const options = [...match[2].matchAll(/"(?:\\\\.|[^"\\\\])*"/g)];
  assert.equal(options.length, 4, "Every question must have exactly four options");
  assert.ok(Number(match[3]) >= 0 && Number(match[3]) < 4, "Every answer index must identify one of the four options");
  assert.ok(match[4] && match[4].trim(), "Every question must include an explanation");
  const bilingualPrompt = match[1].split("|");
  assert.equal(bilingualPrompt.length, 2, "Every question must have exactly one English/Hindi separator");
  assert.ok(bilingualPrompt[0].trim() && bilingualPrompt[1].trim(), "Every question must include non-empty English and Hindi prompts");
}
console.log("PASS: 1088 bilingual question records have four options, valid answer indexes, and explanations; all 1088 question-and-option sets are distinct");
const ctBankStart=frontendBanks.indexOf('"ctQuestions"');
const ctBankEnd=frontendBanks.indexOf('"sscCglQuestions"',ctBankStart);
const ctBankSource=frontendBanks.slice(ctBankStart,ctBankEnd);
assert.equal((ctBankSource.match(/"q"\s*:/g)||[]).length,217,"Odisha CT/D.El.Ed bank should contain 217 questions in the current lazy-loaded bank");
for(const subject of ["pedagogy","english","reasoning","math","evs","social","odia"])assert.match(ctBankSource,new RegExp('"practiceSection"\\s*:\\s*"'+subject+'"'),"Odisha CT bank must include the "+subject+" subject category");
console.log("PASS: Odisha CT/D.El.Ed bank contains 217 questions across seven practice subjects");

assert.match(frontend, /ctCategory:\{questions:90,minutes:90,marksPerQuestion:1,negative:0\.25/, "Odisha CT mock exam must apply 0.25 negative marking per wrong answer");
console.log("PASS: Odisha CT mock exam applies the 0.25 negative-marking rule");

assert.match(frontend, /id="examState"/, "Mock exam must offer a state selector");
assert.match(frontend, /value="OD">Odisha/, "Mock exam state selector must include Odisha");
assert.match(frontend, /value="CG">Chhattisgarh/, "Mock exam state selector must include Chhattisgarh");
assert.match(frontend, /state==='OD'\?sectorGroups\.odisha:\[\]/, "Only Odisha state-specific exams may be shown from the currently available state bank");
assert.match(frontend, /A separate Chhattisgarh question bank is not available yet/, "Do not imply a Chhattisgarh question bank exists before its questions are added");
assert.match(frontend, /छत्तीसगढ़ का अलग प्रश्न बैंक अभी उपलब्ध नहीं है/, "Show the Chhattisgarh availability message in Hindi");
assert.match(frontend, /examSelect\.disabled=stateUnavailable/, "Disable unavailable state-specific exam selection");
console.log("PASS: state selector offers Odisha and Chhattisgarh without showing an unavailable state question bank");
assert.match(frontend, /function fjiEmergencyExam\(box, type, forceStatic\)\{[\s\S]*?if\(!forceStatic&&typeof fjiAdvancedExamFallback==='function'\)\{fjiAdvancedExamFallback\(box,type\);return;/, "The selector-based exam remains the normal renderer; static emergency mode is opt-in only");
assert.match(frontendMain, /catch\(error\)\{[\s\S]*?if\(type==='mock'\|\|type==='daily'\)[\s\S]*?window\.fjiEmergencyExam\(box,type,true\)/, "A failed question-bank load must route mock navigation to the explicit emergency-only renderer");
assert.match(frontend, /Temporary 10-question emergency sample/, "The static emergency sample must clearly identify itself as temporary and incomplete");
assert.doesNotMatch(frontend, /function fjiEmergencyExam\(box, type, forceStatic\)\{[\s\S]*?window\.__fjiShowResource\(type\);return;/, "Emergency mock fallback must not recursively re-enter the failed primary renderer");
console.log("PASS: Free Mock Test navigation keeps the full question-bank exam primary and uses the 10-question sample only after a load failure");
assert.match(frontend, /id="examLength"/, "Mock exam must allow 25- and 50-question practice papers");
assert.match(frontend, /deadline=Date\.now\(\)\+left\*1000/, "Mock exam timer must use an absolute wall-clock deadline");
assert.match(frontend, /Math\.ceil\(\(deadline-Date\.now\(\)\)\/1000\)/, "Mock exam timer must catch up after a backgrounded or throttled mobile tab");
assert.match(frontend, /timer=setInterval\(\(\)=>\{if\(ended\)return;left=Math\.max\(0,Math\.ceil\(\(deadline-Date\.now\(\)\)\/1000\)\)/, "Mock exam countdown must derive remaining time from the deadline, not interval tick count");
assert.match(frontend, /requestedExamLength=\(\)=>Number\(document\.getElementById\('examLength'\)\?\.value\|\|50\)/, "Selected paper length must cap the actual exam length");
console.log("PASS: mock exam offers selectable 25/50 question paper lengths");
assert.match(frontend, /localStorage\.getItem\('fji_seen_exam_'\+usageKey\)/, "Each exam/subject must restore its own seen-question history");
assert.ok(frontend.includes('answers[idx]=Number(r.value);drawPalette();'), "Selecting an answer must save it against the current question and refresh the palette");
assert.ok(frontend.includes("answers[idx]===j?'checked':''"), "Returning to a question must restore its previously selected answer");
assert.ok(frontend.includes("marked[idx]=!marked[idx];drawPalette();"), "Review marking must toggle and refresh the question palette");
assert.ok(frontend.includes("(marked[i]?'review':'')"), "Marked-for-review status must be visible in the question palette");
assert.ok(frontend.includes("answers.filter((v,i)=>v===paper[i].a).length"), "Result calculation must count correct answers against the randomized answer key");
assert.ok(frontend.includes("answers.filter((v,i)=>v!==null&&v!==paper[i].a).length"), "Result calculation must count only attempted incorrect answers");
assert.ok(frontend.includes("blank=paper.length-right-wrong"), "Result calculation must count unanswered questions separately");
assert.ok(frontend.includes("score=right*marksPerQuestion-penalty"), "Final score must apply the exam's negative-marking penalty");
assert.ok(frontend.includes("if(left===0)finish(true)"), "Timer expiry must automatically submit and calculate the result");
assert.ok(frontend.includes("data-review-correct"), "Result review must distinguish correct answers from wrong or unanswered ones");
assert.ok(frontend.includes("q.o[q.a]"), "Result review must show the correct option after options are shuffled");
console.log("PASS: mock exam answer saving, review palette, scoring, auto-submit and answer review are covered");
assert.ok(frontend.includes("const priorOptions=key.slice(prefix.length).split('|').map(x=>x.trim().toLowerCase()).sort();"), "Legacy question history migration must parse the saved option set");
assert.ok(frontend.includes("return priorOptions.length===currentOptions.length&&priorOptions.every((option,i)=>option===currentOptions[i]);"), "Legacy history must match all options, not only repeated question wording");

assert.match(frontend, /let fresh=pool\.filter\(q=>!seen\.has\(qKey\(q\)\)\)/, "A new attempt must prioritize questions not used in earlier completed attempts");
assert.match(frontend, /if\(!fresh\.length\)\{seen\.clear\(\);fresh=pool\.slice\(\);\}/, "Question history may reset only after the whole selected bank has been used");
assert.match(frontend, /paper\.forEach\(q=>seen\.add\(qKey\(q\)\)\)/, "Questions must be marked used when an attempt is completed");
assert.match(frontend, /function finish\(auto\)\{[\s\S]*?paper\.forEach\(q=>seen\.add\(qKey\(q\)\)\)[\s\S]*?localStorage\.setItem\('fji_seen_exam_'\+usageKey/, "Completed attempts must persist question history across browser sessions");
assert.doesNotMatch(frontend, /const paper=shuffled\.slice\(0,getTotal\(cat,section\)\)\.map\(q=>\{seen\.add/, "Starting an abandoned attempt must not consume questions");
console.log("PASS: completed mock attempts persist per-exam question history and avoid repeats until the bank is exhausted");

assert.match(frontend, /function renderSetup\(sector='teaching',exam='ctCategory',state='OD'\)/, "Fallback mock test must expose state, sector and exam selectors");
assert.match(frontend, /id="fbState"/, "Fallback mock test must show a state selector before starting");
assert.match(frontend, /id="fbSector"/, "Fallback mock test must show a sector selector before starting");
assert.match(frontend, /id="fbExam"/, "Fallback mock test must show an exam selector before starting");
assert.match(frontend, /stateEl\.onchange=\(\)=>renderSetup/, "Changing state must refresh available sectors and exams");
assert.match(frontend, /name="fbAnswer"/, "Fallback exam must render selectable answer radio buttons");
assert.match(frontend, /el\.onchange=\(\)=>answers\[idx\]=Number\(el\.value\)/, "Fallback exam must save a selected answer");
assert.match(frontend, /const paper=fresh\.slice\(0,wanted\),paperLength=paper\.length;/, "Fallback paper length must reflect the number of remaining unseen questions");
assert.match(frontend, /answers=Array\(paperLength\)\.fill\(null\)/, "Fallback answer state must match the actual paper length");
assert.match(frontend, /function finish\(\)\{clearInterval\(timer\);paper\.forEach\(q=>seen\.add\(qKey\(q\)\)\);try\{localStorage\.setItem\('fji_seen_fallback_'\+key/, "Fallback history must be saved only after a completed attempt");
assert.doesNotMatch(frontend, /const paper=fresh\.slice\(0,wanted\);paper\.forEach\(q=>seen\.add/, "Starting an abandoned fallback attempt must not consume unseen questions");
assert.match(frontend, /idx===paperLength-1/, "Fallback navigation must stop at the actual paper length");

console.log("PASS: fallback exam includes state/sector/exam selection and selectable answer options");


// Mock-test resume regression checks: protect unfinished attempts on the same device.
const resumeStart = frontend.indexOf("function renderQuiz(box,type){");
const resumeEnd = frontend.indexOf("function fjiEmergencyExam", resumeStart);
const resumeBlock = frontend.slice(resumeStart, resumeEnd);
assert.ok(resumeStart >= 0 && resumeEnd > resumeStart, "Primary mock-test renderer must exist");
for (const [snippet, message] of [
  ["const draftKey='fji_exam_draft_v1_'+usageKey;", "Unfinished attempts must use a versioned, per-exam local draft key"],
  ["candidate.version===1&&candidate.usageKey===usageKey", "Only the expected draft version and exam may be resumed"],
  ["candidate.deadline>Date.now()", "Expired drafts must not be resumed"],
  ["confirm(en?'An unfinished test was found.", "The user must be asked before restoring an unfinished attempt"],
  ["paper=restored?restored.paper", "Resume must restore the original randomized paper"],
  ["answers=restored?restored.answers", "Resume must restore saved answers"],
  ["marked=restored?restored.marked", "Resume must restore review marks"],
  ["idx=restored?restored.idx", "Resume must restore the current question position"],
  ["deadline=restored?restored.deadline", "Resume must preserve the original timer deadline"],
  ["function saveExamDraft(){try{localStorage.setItem(draftKey,JSON.stringify({version:1,usageKey,paper,answers,marked,idx,deadline}));}catch(_){}}", "Draft save must persist paper, answers, review marks, position and deadline together"],
  ["localStorage.removeItem(draftKey)", "Submitting or timing out must clear the unfinished draft"],
  ["answers[idx]=Number(r.value);drawPalette();saveExamDraft()", "Answer selection must immediately save the draft"],
  ["marked[idx]=!marked[idx];drawPalette();saveExamDraft()", "Review-mark changes must immediately save the draft"],
  ["idx=Number(b.dataset.index);saveExamDraft()", "Question-palette navigation must immediately save the current position"],
  ["idx++;saveExamDraft();drawQuestion()", "Next-question navigation must immediately save the current position"],
  ["idx--;saveExamDraft();drawQuestion()", "Previous-question navigation must immediately save the current position"]
]) assert.ok(resumeBlock.includes(snippet), message);
assert.ok(frontend.includes("Your answers are saved on this device and you can resume before the timer expires"),
  "Leaving an active test must explain the local-device resume limitation");
console.log("PASS: unfinished mock attempts restore safely and persist answers, review marks, question position and timer deadline");

const finishStart = resumeBlock.indexOf("function finish(auto){");
const finishEnd = resumeBlock.indexOf("function drawQuestion(){", finishStart);
const finishBlock = resumeBlock.slice(finishStart, finishEnd);
assert.ok(finishStart >= 0 && finishEnd > finishStart, "Primary mock exam completion handler must exist");
assert.match(finishBlock, /if\(ended\)return;ended=true;/,
  "Submitting twice or racing the timer must not complete the same attempt twice");
assert.match(finishBlock, /localStorage\.removeItem\(draftKey\)/,
  "Manual submit and timeout must both remove the unfinished draft");
assert.match(finishBlock, /if\(timer\)clearInterval\(timer\);if\(window\.__fjiActiveExamTimer===timer\)window\.__fjiActiveExamTimer=null;/,
  "Completion must stop its own countdown and clear the active timer reference");
assert.match(resumeBlock, /if\(confirm\(L\.confirm\)\)finish\(false\)/,
  "Manual submit must wait for explicit confirmation and preserve the attempt when cancelled");
assert.match(resumeBlock, /if\(left===0\)finish\(true\)/,
  "A wall-clock deadline reaching zero must trigger exactly the auto-submit completion path");
assert.match(resumeBlock, /timer=setInterval\(\(\)=>\{if\(ended\)return;left=Math\.max\(0,Math\.ceil\(\(deadline-Date\.now\(\)\)\/1000\)\)/,
  "A backgrounded tab must submit on the first timer tick after its absolute deadline");



 
// Job detail routes must not depend on asynchronous static page generation.
const notFoundPage = readFileSync(resolve(root, "404.html"), "utf8");
const jobCardStart = frontend.indexOf("function jobCard(j,id,admin=false,useStaticUrl=false){");
const jobCardEnd = frontend.indexOf("\nconst SITE_URL=", jobCardStart);
const jobCardSource = frontend.slice(jobCardStart, jobCardEnd);
assert.ok(jobCardSource.length > 0, "Job card renderer must exist");
assert.match(jobCardSource, /const detailHref=jobDetailUrl\(id\)/,
  "New job cards must open the app query route immediately instead of a static page that may not be deployed yet");
assert.doesNotMatch(jobCardSource, /useStaticUrl\?jobStaticUrl\(id\)/,
  "Job card links must not depend on asynchronous static page generation");
assert.match(notFoundPage, /location\.replace\(match\[1\]\+'\?job='\+encodeURIComponent\(id\)\)/,
  "A missing generated job page must fall back to the live app job route instead of showing a dead 404");
assert.ok(notFoundPage.includes(String.raw`jobs\/([^/]+)`),
  "404 fallback must only match a single job ID path segment");
assert.match(frontend, /if\(fullJobsCache&&Date\.now\(\)-fullJobsCacheAt<120000\)/,
  "Approved-job search data must stay in memory long enough to make repeat filter clicks immediate");
assert.match(frontend, /fetch\(new URL\('approved-jobs-snapshot\.json',[\s\S]*?cache:'force-cache'/,
  "Approved-job snapshot requests must reuse the browser cache where freshness checks permit");
const openRequestedJobStart = frontend.indexOf("async function openRequestedJob(data){");
const openRequestedJobEnd = frontend.indexOf("\\n$('jobDetailBack')", openRequestedJobStart);
const openRequestedJobSource = frontend.slice(openRequestedJobStart, openRequestedJobEnd);
assert.ok(openRequestedJobSource.length > 0, "Job detail navigation handler must exist");
assert.doesNotMatch(openRequestedJobSource, /Job details लोड हो रहे हैं/,"Job detail navigation must not replace the page with a blocking loading message");
assert.match(frontend, /const jobDetailRequests=new Map\(\)[\s\S]*?jobDetailRequests\.get\(id\)[\s\S]*?jobDetailRequests\.set\(id,request\)/,
  "Concurrent requests for the same job detail must be deduplicated");
assert.match(frontend, /let examUpdatesFeedCache=null[\s\S]*?examUpdatesFeedCacheAt>5\*60\*1000/,
  "Exam update feed must be cached for repeat navigation");
assert.match(frontendMain, /async function getApprovedJobsResourceData\(\)[\s\S]*?approvedJobsResourceCacheAt<120000[\s\S]*?approvedJobsResourcePromise/,
  "Resource pages must share a short-lived approved-jobs cache and deduplicate concurrent Worker requests");
console.log("PASS: new job links bypass delayed static deployment and stale static job URLs fall back to the live app");

// Mobile navigation, language switching, theme and public submission UI checks.
assert.match(frontend, /nav\.mainnav\{[^}]*grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/,
  "Desktop navigation must retain its multi-column layout");
assert.match(frontend, /@media\(max-width:600px\)\{nav\.mainnav\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/,
  "Mobile navigation must use a compact two-column layout");
assert.match(frontend, /id="langEn"[^>]*onclick="setLanguage\('en'\)"/,
  "English language control must call the language switcher");
assert.match(frontend, /id="langHi"[^>]*onclick="setLanguage\('hi'\)"/,
  "Hindi language control must call the language switcher");
assert.match(frontend, /function setLanguage\(lang\)[\s\S]*?document\.documentElement\.lang=lang/,
  "Language switcher must update the document language");
assert.match(frontendHtml, /window\.setTimeout\(loadAnalytics, 5000\)/,
  "GA4 network code must wait until the first mobile interactions have had time to complete");
assert.match(frontendHtml, /window\.addEventListener\('pagehide', loadAnalytics/,
  "Queued GA4 events must still be flushed when a visitor leaves early");
assert.ok(frontendHtml.includes('<script src="assets/js/site-preferences.js"></script>'),
  "Homepage must load the shared display-preferences controller");
assert.match(displayPreferences, /window\.fjiSetDisplayMode=applyMode/,
  "Shared display controller must expose its mode setter");
assert.match(displayPreferences, /root\.classList\.toggle\('theme-dark',mode==='dark'\)/,
  "Shared display controller must apply dark mode");
assert.match(displayPreferences, /root\.classList\.toggle\('eye-protection',mode==='eye'\)/,
  "Shared display controller must apply eye-protection mode");
assert.match(displayPreferences, /theme\.addEventListener\('click'/,
  "Shared display controller must bind the dark/light toggle");
assert.match(displayPreferences, /eye\.addEventListener\('click'/,
  "Shared display controller must bind the eye-protection toggle");
assert.match(displayPreferences, /localStorage\.setItem\(KEY,mode\)/,
  "Shared display controller must persist the selected mode");
assert.match(frontend, /id="postForm"/,
  "Public job submission form must exist");
assert.match(frontend, /id="fjiTurnstile"/,
  "Public job submission form must render a Turnstile mount point");
assert.match(frontend, /window\.fjiTurnstileLoaded[\s\S]*?turnstile\.render\(mount,[\s\S]*?action: 'job_submission'/,
  "Turnstile widget must be rendered with the expected submission action");
assert.match(frontend, /window\.fjiResetTurnstile\s*=\s*function\s*\(\s*\)[\s\S]*?turnstile\.reset/,
  "Turnstile widget must be reset after submission attempts");
assert.match(frontend, /window\.fjiLoadTurnstile\s*=\s*function\s*\(\s*\)[\s\S]*?script\.dataset\.fjiTurnstile\s*=\s*'true'[\s\S]*?script\.onload/,
  "Turnstile must load on demand when the Post Job page is opened");
assert.doesNotMatch(frontendHtml, /<script[^>]+src="https:\/\/challenges\.cloudflare\.com\/turnstile\/v0\/api\.js/,
  "Turnstile must not load on the homepage before the Post Job page is opened");
console.log("PASS: responsive two-column mobile navigation");
console.log("PASS: English/Hindi language controls and document language update");
console.log("PASS: theme click handler and saved theme preference");
console.log("PASS: Post Job form includes Turnstile mount, submission action and reset");


// Public trust, policy and contact pages must remain present and discoverable.
for (const [file, requiredText] of [
  ["about.html", "independent employment-information website"],
  ["contact.html", "Contact Free Job India"],
  ["privacy-policy.html", "Privacy Policy"],
  ["disclaimer.html", "not a government website"],
  ["terms.html", "Terms and Conditions"],
  ["cookies.html", "Cookie Policy"]
]) {
  const page = readFileSync(resolve(root, file), "utf8");
  const canonical = 'https://freejobindia.online/' + file;
  assert.ok(page.includes('<link rel="canonical" href="' + canonical + '">'),
    file + " must declare its own canonical URL");
  assert.match(page, /<meta name="description" content="[^"]{30,}">/i,
    file + " must have a useful search description");
  assert.match(page, /<main[ >]/i, file + " must contain a main content landmark");
  assert.ok(page.toLowerCase().includes(requiredText.toLowerCase()),
    file + " must retain its core trust/policy information");
  assert.ok(page.includes('href="https://freejobindia.online/'),
    file + " must link back to the canonical website");
}
for (const file of ["about.html", "contact.html", "privacy-policy.html", "disclaimer.html", "terms.html", "cookies.html"]) {
  assert.ok(frontend.includes(file), "Homepage/footer must link to " + file);
}
console.log("PASS: all six public trust/policy pages have canonical URLs, descriptions, main content and homepage links");


// Keyboard access and narrow-screen accessibility regression checks.
assert.match(frontend, /<a class="skip-to-content" href="#main-content">/,
  "Keyboard users must have a skip link to the main content");
assert.match(frontend, /<main id="main-content" class="site-layout" tabindex="-1">/,
  "The skip-link destination must be the focusable main landmark");
assert.match(frontend, /\.skip-to-content:focus\{top:8px\}/,
  "The skip link must become visible when keyboard-focused");
assert.match(frontend, /:focus-visible\{outline:3px solid #[0-9a-f]{6}!important/,
  "Keyboard focus must have a visible high-contrast outline");
assert.match(frontend, /@media\(prefers-reduced-motion:reduce\)\{[^}]*\.fji-logo-icon[^}]*animation:none/,
  "Logo animation must stop when reduced motion is requested");
assert.match(frontend, /@media\(max-width:760px\)\{[\s\S]*?\.exam-workspace\{grid-template-columns:minmax\(0,1fr\)\}/,
  "Mock-test workspace must collapse to one column on mobile");
assert.match(frontend, /@media\(max-width:600px\)\{[\s\S]*?nav\.mainnav button\{min-height:48px/,
  "Mobile navigation buttons must meet a 48px minimum touch height");
assert.match(frontend, /\.resource-sidebar button\{min-height:42px\}/,
  "Mobile resource buttons must remain comfortably tappable");
assert.match(frontend, /<div class="top-controls" role="group" aria-label="Display and language controls">/,
  "Display and language controls must have an accessible group label");
console.log("PASS: keyboard skip link, visible focus, reduced-motion support and mobile touch targets");

assert.match(frontend, /<form id="homeSearchForm" class="home-search" role="search">[\s\S]*?<input id="homeSearch" type="search"/,
  "Homepage job search must use an accessible search form and search input");
assert.match(frontend, /homeSearchForm'\)\.addEventListener\('submit'/,
  "Search button and Enter key must submit the job search form");
assert.match(frontend, /searchTerms\.every\(term=>searchable\.includes\(term\)\)/,
  "Job search must match all normalized query words across job fields and IDs");
assert.match(frontend, /normalize\('NFKC'\)/,
  "Job search must normalize Unicode and punctuation before matching");


const generatedJobPageStart = seoGenerator.indexOf("const html = `");
const generatedJobPageEnd = seoGenerator.indexOf("\n  return { url, html", generatedJobPageStart);
const generatedJobPageMarkup = seoGenerator.slice(generatedJobPageStart, generatedJobPageEnd);
assert.match(generatedJobPageMarkup, /class="skip-to-content" href="#main-content"/,
  "Generated SEO job pages must include a keyboard skip link");
assert.match(generatedJobPageMarkup, /<main id="main-content" class="wrap" tabindex="-1">/,
  "Generated SEO job pages must provide a focusable main landmark");
assert.match(generatedJobPageMarkup, /\.skip-to-content:focus\{top:8px\}/,
  "Generated SEO job-page skip link must become visible on focus");
assert.match(generatedJobPageMarkup, /:focus-visible\{outline:3px solid #[0-9a-f]{6}!important/,
  "Generated SEO job pages must provide visible keyboard focus");
console.log("PASS: generated SEO job pages include skip navigation and visible keyboard focus");


} finally {
  globalThis.fetch = originalFetch;
}