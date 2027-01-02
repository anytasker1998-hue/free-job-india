import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const DEFAULT_SITE_BASE_URL = "https://freejobindia.online/";
const configuredSite = new URL(process.env.SITE_BASE_URL || DEFAULT_SITE_BASE_URL);
if (configuredSite.protocol !== "https:" || configuredSite.search || configuredSite.hash) {
  throw new Error("SITE_BASE_URL must be an HTTPS site base URL without query or hash.");
}
const SITE = configuredSite.origin + (configuredSite.pathname.endsWith("/") ? configuredSite.pathname : configuredSite.pathname + "/");
const JOBS_DIR = path.join(ROOT, "jobs");
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const generatorSource = await readFile(path.join(ROOT, "scripts/generate-job-pages.mjs"), "utf8");
check(generatorSource.includes("const dynamicLastmod =") &&
  generatorSource.includes("[explicitLastmod, dynamicLastmod].filter(Boolean).sort().pop()"),
  "Job sitemap lastmod must use the newest of the explicit override and Firebase updatedAt.");
const decode = value => { try { return decodeURIComponent(value); } catch { return value; } };

const dirs = (await readdir(JOBS_DIR, { withFileTypes: true })).filter(x => x.isDirectory());
check(dirs.length > 0, "No generated job-page directories found.");

const manifest = JSON.parse(await readFile(path.join(ROOT, "approved-job-manifest.json"), "utf8"));
const approvedIds = Array.isArray(manifest.approvedJobIds) ? manifest.approvedJobIds : [];
const approvedIdSet = new Set(approvedIds);
check(approvedIds.length > 0, "Approved-job manifest is empty or missing approvedJobIds.");
check(approvedIdSet.size === approvedIds.length, "Approved-job manifest contains duplicate IDs.");

// Verify SI-MET's JobPosting schema uses only work-location facts from its official notice.
// The notice gives the three campuses and Kerala region, but the PIN/address shown is
// the Director's correspondence address, so it must not be copied to jobLocation.
const simetHtml = await readFile(path.join(JOBS_DIR, "-P9mRW7nOAgLaZZ27NeA", "index.html"), "utf8").catch(() => "");
const simetSchemas = [...simetHtml.matchAll(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => { try { return JSON.parse(match[1]); } catch { return null; } })
  .filter(Boolean);
const simetSchema = simetSchemas.find(schema => schema["@type"] === "JobPosting") || null;
check(Boolean(simetSchema), "SI-MET JobPosting structured data is missing or invalid.");
check(simetSchema?.employmentType === "CONTRACTOR", "SI-MET JobPosting must expose its official one-year contract type.");
check(simetSchema?.baseSalary?.currency === "INR" &&
  Number(simetSchema?.baseSalary?.value?.value) === 24590 &&
  simetSchema?.baseSalary?.value?.unitText === "MONTH",
  "SI-MET JobPosting must expose the official INR 24,590 monthly remuneration.");
const simetLocations = Array.isArray(simetSchema?.jobLocation) ? simetSchema.jobLocation : [simetSchema?.jobLocation].filter(Boolean);
const simetLocalities = simetLocations.map(place => place.address?.addressLocality).sort();
check(JSON.stringify(simetLocalities) === JSON.stringify(["Muttathara", "Neyyattinkara", "Varkala"]),
  "SI-MET JobPosting must list all three official work campuses.");
check(simetLocations.every(place => place.address?.addressRegion === "Kerala" && place.address?.addressCountry === "IN"),
  "SI-MET JobPosting must include the verified Kerala region and India country.");
check(simetLocations.every(place => !place.address?.streetAddress && !place.address?.postalCode),
  "SI-MET JobPosting must not mislabel the Director's correspondence address as a campus address.");

// Verify BSF's official Pay Matrix Level-11 range without inventing a work-site address.
const bsfHtml = await readFile(path.join(JOBS_DIR, "-P9XqT5KW0bSESXfE7qo", "index.html"), "utf8").catch(() => "");
const bsfSchemas = [...bsfHtml.matchAll(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => { try { return JSON.parse(match[1]); } catch { return null; } })
  .filter(Boolean);
const bsfSchema = bsfSchemas.find(schema => schema["@type"] === "JobPosting") || null;
check(Boolean(bsfSchema), "BSF JobPosting structured data is missing or invalid.");
check(bsfSchema?.baseSalary?.currency === "INR" &&
  Number(bsfSchema?.baseSalary?.value?.minValue) === 67700 &&
  Number(bsfSchema?.baseSalary?.value?.maxValue) === 208700 &&
  bsfSchema?.baseSalary?.value?.unitText === "MONTH",
  "BSF JobPosting must expose the official INR 67,700–2,08,700 monthly pay range.");
check(!bsfSchema?.jobLocation?.address?.streetAddress && !bsfSchema?.jobLocation?.address?.postalCode,
  "BSF JobPosting must not invent a specific street address or postal code for an All-India service-liability post.");

// BOBCAPS confirms this role is full-time, but does not disclose numeric compensation
// or a specific street address; validate only the supported employment enum.
const bobcapsHtml = await readFile(path.join(JOBS_DIR, "-P85vs-N1BrDQ6RS6vkd", "index.html"), "utf8").catch(() => "");
const bobcapsSchemas = [...bobcapsHtml.matchAll(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => { try { return JSON.parse(match[1]); } catch { return null; } })
  .filter(Boolean);
const bobcapsSchema = bobcapsSchemas.find(schema => schema["@type"] === "JobPosting") || null;
check(bobcapsSchema?.employmentType === "FULL_TIME", "BOBCAPS JobPosting must expose its verified full-time employment type.");
check(!bobcapsSchema?.baseSalary, "BOBCAPS JobPosting must not invent undisclosed numeric compensation.");
check(!bobcapsSchema?.jobLocation?.address?.streetAddress && !bobcapsSchema?.jobLocation?.address?.postalCode,
  "BOBCAPS JobPosting must not invent a specific street address or postal code for a PAN-India role.");

// Verify the official recruitment destinations added for three high-priority live jobs.
// BISAG-N applications are offline: the CTA must lead to the official notice board,
// the home page and notice destinations must be distinct, and JobPosting must not claim directApply.
const bisagHtml = await readFile(path.join(JOBS_DIR, "-PALnEV2OGRWlfVQnQpf", "index.html"), "utf8").catch(() => "");
const bisagSchemas = [...bisagHtml.matchAll(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => { try { return JSON.parse(match[1]); } catch { return null; } })
  .filter(Boolean);
const bisagSchema = bisagSchemas.find(schema => schema["@type"] === "JobPosting") || null;
check(Boolean(bisagSchema), "BISAG-N JobPosting structured data is missing or invalid.");
check(bisagSchema?.employmentType === "CONTRACTOR", "BISAG-N must be marked as contractual employment.");
check(!Object.prototype.hasOwnProperty.call(bisagSchema || {}, "directApply"), "BISAG-N offline applications must not be marked directApply.");
check(bisagHtml.includes('class="apply job-apply-link" href="https://www.bisag-n.gov.in/notice"') &&
  bisagHtml.includes(">Official Job Notice ↗</a>"),
  "BISAG-N Apply CTA must open the official notice board and be labelled Official Job Notice.");
check(bisagHtml.includes("https://www.bisag-n.gov.in/") && bisagHtml.includes("https://www.bisag-n.gov.in/notice"),
  "BISAG-N page must distinguish the official home page from the official notice board.");
check(!bisagHtml.includes("Official Notification PDF"), "BISAG-N must not display a PDF link when no official PDF URL is confirmed.");

const rrcHtml = await readFile(path.join(JOBS_DIR, "-P9kHhVP_dXSPOWunh2O", "index.html"), "utf8").catch(() => "");
check(rrcHtml.includes("https://www.rrc-wr.com/"), "RRC Western Railway page must show its official website.");
check(rrcHtml.includes("https://www.rrc-wr.com/Home/Notifications"), "RRC Western Railway page must show its official notifications/career page.");
check(rrcHtml.includes("https://www.rrc-wr.com/tradeapp/Login/index"), "RRC Western Railway page must show its official application portal.");
check(rrcHtml.includes("https://www.rrc-wr.com/rrwc/Files/60928f4f-87b3-45ae-b9de-21b00af013b4.pdf"), "RRC Western Railway page must show its first-party notification PDF.");

// OICL's source record once stored its Careers HTML page in the optional PDF field.
// Ensure the generated page keeps the Careers destination and never labels it as a PDF.

const dmiApplyHtml = await readFile(path.join(JOBS_DIR, "-P9vhYKokO-St7yFjW_o", "index.html"), "utf8").catch(() => "");
check(/class="apply job-apply-link" href="https:\/\/dmibhopal\.mp\.gov\.in\/uploads\/events\/b77c2b6dbf973b31c2c045cb321e6e81\.pdf"[^>]*>Official Notification PDF/.test(dmiApplyHtml),
  "DMI offline deputation CTA must point to its official notice and not say Apply Online.");

for (const id of ["-P9vcZUw1GDRObcRrpfm", "-P9vc4Xo4QZBMAxXx7zL"]) {
  const html = await readFile(path.join(JOBS_DIR, id, "index.html"), "utf8").catch(() => "");
  check(/class="apply job-apply-link" href="https:\/\/mponline\.gov\.in\//.test(html), id + " Apply CTA must point to the official MPOnline portal.");
}

const cdfdApplyHtml = await readFile(path.join(JOBS_DIR, "-PAFZhqdiMzmfqDjvD7E", "index.html"), "utf8").catch(() => "");
check(/class="apply job-apply-link" href="https:\/\/cdfd\.org\.in\/APPS\/Advt06_2026\//.test(cdfdApplyHtml),
  "BRIC-CDFD Apply CTA must open the official Advertisement 06/2026 registration portal.");

const nalcoHtml = await readFile(path.join(JOBS_DIR, "-PA-6GCM_lL_Yt4FsTQP", "index.html"), "utf8").catch(() => "");
check(/class="apply job-apply-link" href="https:\/\/nalcoindia\.com\/career\/careers\//.test(nalcoHtml), "NALCO Apply CTA must open its official Careers application listing.");
check(nalcoHtml.includes("https://nalcoindia.com/wp-content/uploads/2026/12/Advertisement-No_10260613_Bilingual.pdf"), "NALCO page must show the first-party Advt 10260613 PDF.");
check(nalcoHtml.includes("https://nalcoindia.com/career/careers/"), "NALCO page must show its current official Careers page.");
check(!nalcoHtml.includes("Official Notification PDF</strong></a>") || nalcoHtml.includes("Advertisement-No_10260613_Bilingual.pdf"), "NALCO PDF label must point to the official Advt 10260613 PDF.");

const dmiHtml = await readFile(path.join(JOBS_DIR, "-P9vhYKokO-St7yFjW_o", "index.html"), "utf8").catch(() => "");
check(dmiHtml.includes("https://dmibhopal.mp.gov.in/uploads/events/b77c2b6dbf973b31c2c045cb321e6e81.pdf"), "DMI page must show its current official deputation notification.");
check(!dmiHtml.includes("Recruitment-to-various-Administrative-Posts_2026-dated-01.03.2026.pdf"), "DMI page must not show an unrelated March 2026 administrative-post PDF.");

const mppscSfsHtml = await readFile(path.join(JOBS_DIR, "-P9vcZUw1GDRObcRrpfm", "index.html"), "utf8").catch(() => "");
check(mppscSfsHtml.includes("https://mppsc.mp.gov.in/uploads/advertisement/Advt_State_Forest_Service_Examination_2027_Dated_24_12_2026.pdf"), "MPPSC Forest Service page must show its official 2027 advertisement PDF.");
const mppscSseHtml = await readFile(path.join(JOBS_DIR, "-P9vc4Xo4QZBMAxXx7zL", "index.html"), "utf8").catch(() => "");
check(mppscSseHtml.includes("https://mppsc.mp.gov.in/uploads/advertisement/Advt_State_Service_Exam_2027_Dated_24_12_2026.pdf"), "MPPSC State Service page must show its official 2027 advertisement PDF.");
check(!mppscSseHtml.includes("drishtipublications.com"), "MPPSC State Service page must not label a third-party article as the official notification PDF.");

const cdfdHtml = await readFile(path.join(JOBS_DIR, "-PAFZhqdiMzmfqDjvD7E", "index.html"), "utf8").catch(() => "");
check(cdfdHtml.includes("https://cdfd.org.in/APPS/Advt06_2026/admin_28112026.pdf"), "BRIC-CDFD page must show its first-party Advertisement 06/2026 PDF.");
const oiclHtml = await readFile(path.join(JOBS_DIR, "-PAAZ0fcEK5gqHVQnzDK", "index.html"), "utf8").catch(() => "");
check(oiclHtml.includes("https://orientalinsurance.org.in/Careers"), "OICL page must show its official Careers page.");
check(oiclHtml.includes("<strong>Official Career Page</strong>"), "OICL Careers destination must use the Official Career Page label.");
check(!oiclHtml.includes("<strong>Official Job Notice</strong>"), "OICL page must not duplicate the same Careers destination under an Official Job Notice label.");
check(oiclHtml.includes("https://orientalinsurance.org.in/"), "OICL page must show its official website.");
check(!oiclHtml.includes("Official Notification PDF"), "OICL page must not label its Careers HTML page as a notification PDF.");

// Search snippets must not be cut inside parenthetical location qualifiers.
for (const [id, expectedLocation] of [
  ["-PAFAArmI_wv6K_VIsdr", "Tiruvannamalai"],
  ["-PAAZ0fcEK5gqHVQnzDK", "All India"],
  ["-P9kHhVP_dXSPOWunh2O", "Mumbai"]
]) {
  const html = await readFile(path.join(JOBS_DIR, id, "index.html"), "utf8").catch(() => "");
  const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] || "";
  check(description.includes(expectedLocation), id + " search description must retain its concise base location.");
  check(!/[()]/.test(description), id + " search description must omit parenthetical location qualifiers.");
}

const dhsHtml = await readFile(path.join(JOBS_DIR, "-PAFAArmI_wv6K_VIsdr", "index.html"), "utf8").catch(() => "");
const dhsApplyStart = dhsHtml.indexOf('<div class="applybar">');
const dhsApplyEnd = dhsHtml.indexOf("</div>", dhsApplyStart);
const dhsApplyBar = dhsApplyStart >= 0 && dhsApplyEnd > dhsApplyStart ? dhsHtml.slice(dhsApplyStart, dhsApplyEnd) : "";
check(dhsApplyBar.includes("Official Job Notice ↗") && !dhsApplyBar.includes("Apply Online ↗"),
  "DHS Tiruvannamalai offline recruitment link must be labelled Official Job Notice, not Apply Online.");
check(dhsHtml.includes("https://tiruvannamalai.nic.in/"), "DHS Tiruvannamalai page must show its official website.");
check(dhsHtml.includes("https://tiruvannamalai.nic.in/notice_category/recruitment-en/"), "DHS Tiruvannamalai page must show the official recruitment notice page.");
check(dhsHtml.includes("https://cdn.s3waas.gov.in/s318997733ec258a9fcaf239cc55d53363/uploads/2026/12/17987268989682.pdf"), "DHS Tiruvannamalai page must show its verified official notification PDF.");

const osscHtml = await readFile(path.join(JOBS_DIR, "-P9kfdAP37-YGB88mbWk", "index.html"), "utf8").catch(() => "");
check(osscHtml.includes("https://www.ossc.gov.in/Public/Pages/Post_detail_information.aspx"), "OSSC CTSRE page must show the official Apply Online destination.");
check(osscHtml.includes("https://www.ossc.gov.in/Public/Pages/View_Content.aspx?id=MeNGKau42B9VX4Nn6oZfXA%3D%3D"), "OSSC CTSRE page must show the official advertisement register.");

const sameerHtml = await readFile(path.join(JOBS_DIR, "-P9vYvimPgjz9AKT_Cjd", "index.html"), "utf8").catch(() => "");
check(sameerHtml.includes("https://sameer.gov.in/"), "SAMEER page must show its official website.");
check(sameerHtml.includes("https://sameer.gov.in/recruitment_training"), "SAMEER page must show its official recruitment page.");
check(sameerHtml.includes("https://recruitment.sameer.gov.in/"), "SAMEER page must show its official recruitment portal.");

const notFoundText = await readFile(path.join(ROOT, "404.html"), "utf8");
const legacyJobRouteMatcher = /^(.*\/)jobs\/([^/]+)\/?$/;
check(notFoundText.includes(String.raw`location.pathname.match(/^(.*\/)jobs\/([^/]+)\/?$/)`),
  "404 page must contain a valid legacy /jobs/<id>/ redirect matcher.");
for (const route of ["/jobs/job_123/", "/jobs/job-456"]) {
  const match = route.match(legacyJobRouteMatcher);
  check(Boolean(match && match[2]), "404 legacy job redirect matcher failed for " + route + ".");
}
check(!legacyJobRouteMatcher.test("/contact.html"),
  "404 legacy job redirect matcher must not redirect ordinary missing pages.");

const jobsDirectoryText = await readFile(path.join(ROOT, "jobs", "index.html"), "utf8");
const jobsDirectoryDescription = jobsDirectoryText.match(/<meta name="description" content="([^"]*)"/i)?.[1] || "";
check(jobsDirectoryDescription.length >= 120 && jobsDirectoryDescription.length <= 160,
  "Jobs directory meta description must be between 120 and 160 characters.");
const directorySchemas = [...jobsDirectoryText.matchAll(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => { try { return JSON.parse(match[1]); } catch { return null; } })
  .filter(Boolean);
const directorySchema = directorySchemas.find(schema => schema["@type"] === "CollectionPage") || null;
check(Boolean(directorySchema), "Jobs directory CollectionPage structured data is missing or invalid.");
check(directorySchema?.url === SITE + "jobs/", "Jobs directory structured data URL must match its canonical URL.");
const directoryItems = directorySchema?.mainEntity?.itemListElement;
check(directorySchema?.mainEntity?.["@type"] === "ItemList" && Array.isArray(directoryItems) && directoryItems.length > 0,
  "Jobs directory must expose a non-empty ItemList.");
check(directorySchema?.mainEntity?.numberOfItems === directoryItems?.length,
  "Jobs directory ItemList numberOfItems must match its entries.");
check(directoryItems?.every((item, index) => item["@type"] === "ListItem" &&
  item.position === index + 1 && typeof item.name === "string" && item.url?.startsWith(SITE + "jobs/")),
  "Jobs directory ItemList entries must have ordered names and canonical job URLs.");

const homepageText = await readFile(path.join(ROOT, "index.html"), "utf8");
check(homepageText.includes('data-job-id="${escapeHtml(id)}"'),
  "Homepage job-card Apply links must include the job ID for GA4 tracking.");
check(homepageText.includes('data-job-title="${escapeHtml(j.title||\'\')}"'),
  "Homepage job-card Apply links must include the job title for GA4 tracking.");
check(homepageText.includes("job_apply_click"), "Homepage job apply-click GA4 tracking is missing.");
check((homepageText.match(/window\.fjiTrackEvent\('job_apply_click'/g) || []).length === 1,
  "Homepage must send exactly one job_apply_click GA4 event per Apply click.");
check(!homepageText.includes("outbound_apply_click") && !homepageText.includes("fjiTrackEvent('apply_click'"),
  "Homepage must not send legacy duplicate Apply-click event names.");
check(!homepageText.includes("link_url: applyUrl"), "Apply-click analytics must not send full destination URLs or query parameters.");
check(homepageText.includes("job_view"), "Homepage job-view GA4 tracking is missing.");
check(homepageText.includes('"@type": "SearchAction"') && homepageText.includes("?q={search_term_string}"), "Website SearchAction must target the supported q search URL.");

const sitemapText = await readFile(path.join(ROOT, "jobs-sitemap.xml"), "utf8");
const sitemapEntries = [...sitemapText.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<\/url>/g)];
const sitemapLastmodByUrl = new Map(sitemapEntries.map(match => [match[1].trim(), Date.parse(match[2])]));
for (const id of ["-PAFAArmI_wv6K_VIsdr", "-PAAZ0fcEK5gqHVQnzDK", "-P9kHhVP_dXSPOWunh2O"]) {
  const url = SITE + "jobs/" + id + "/";
  check(sitemapLastmodByUrl.has(url) && sitemapLastmodByUrl.get(url) >= Date.parse("2027-01-02"),
    id + " sitemap lastmod must reflect its 2027-01-02 official-link/snippet update.");
}
check(sitemapText.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'), "jobs-sitemap.xml has no valid urlset root.");
const sitemapUrls = [...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => x[1].trim());
const sitemapSet = new Set(sitemapUrls);

// Validate the sitemap index and every referenced child sitemap. This catches
// missing state sitemap files and malformed child XML before deployment.
const sitemapIndexText = await readFile(path.join(ROOT, "sitemap.xml"), "utf8");
check(sitemapIndexText.includes('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'),
  "sitemap.xml has no valid sitemapindex root.");
const sitemapIndexUrls = [...sitemapIndexText.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => x[1].trim());
const sitemapIndexSet = new Set(sitemapIndexUrls);
check(sitemapIndexUrls.length > 0, "sitemap.xml contains no child sitemap URLs.");
check(sitemapIndexSet.size === sitemapIndexUrls.length, "sitemap.xml contains duplicate child sitemap URLs.");
const siteUrl = new URL(SITE);
let childSitemapCount = 0;
let childSitemapUrlCount = 0;
for (const childUrl of sitemapIndexUrls) {
  try {
    const parsed = new URL(childUrl);
    check(parsed.origin === siteUrl.origin && parsed.pathname.startsWith(siteUrl.pathname) && !parsed.search && !parsed.hash,
      "Sitemap index contains a URL outside the configured site: " + childUrl);
    const relativePath = decodeURIComponent(parsed.pathname.slice(siteUrl.pathname.length));
    check(relativePath.length > 0 && !relativePath.split("/").includes(".."),
      "Sitemap index contains an unsafe child path: " + childUrl);
    const childText = await readFile(path.join(ROOT, relativePath), "utf8");
    check(childText.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'),
      relativePath + " has no valid urlset root.");
    const childUrls = [...childText.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => x[1].trim());
    check(childUrls.length > 0, relativePath + " contains no page URLs.");
    check(new Set(childUrls).size === childUrls.length, relativePath + " contains duplicate page URLs.");
    for (const pageUrl of childUrls) {
      check(pageUrl.startsWith(SITE), relativePath + " contains a URL outside the configured site: " + pageUrl);
    }
    childSitemapCount++;
    childSitemapUrlCount += childUrls.length;
  } catch (error) {
    errors.push("Unable to validate sitemap index child " + childUrl + " (" + error.message + ").");
  }
}
check(sitemapIndexSet.has(SITE + "jobs-sitemap.xml"), "sitemap.xml does not reference jobs-sitemap.xml.");
check(sitemapIndexSet.has(SITE + "main-pages-sitemap.xml"), "sitemap.xml does not reference main-pages-sitemap.xml.");

const mainPagesIndexEntries = [...sitemapIndexText.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/sitemap>/g)]
  .filter(match => match[1].trim() === SITE + "main-pages-sitemap.xml");
check(mainPagesIndexEntries.length === 1, "sitemap.xml must contain exactly one main-pages-sitemap.xml entry.");
const mainPagesIndexLastmod = mainPagesIndexEntries[0]?.[2].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] || "";
check(Boolean(mainPagesIndexLastmod) && !Number.isNaN(Date.parse(mainPagesIndexLastmod)),
  "sitemap.xml main-pages-sitemap.xml entry must have a valid lastmod timestamp.");
const mainPagesText = await readFile(path.join(ROOT, "main-pages-sitemap.xml"), "utf8");
const mainPageLastmods = [...mainPagesText.matchAll(/<url>\s*[\s\S]*?<lastmod>([^<]+)<\/lastmod>[\s\S]*?<\/url>/g)]
  .map(match => Date.parse(match[1]))
  .filter(Number.isFinite);
const newestMainPageLastmod = Math.max(0, ...mainPageLastmods);
check(newestMainPageLastmod > 0 && Date.parse(mainPagesIndexLastmod) >= newestMainPageLastmod,
  "sitemap.xml main-pages-sitemap.xml lastmod is older than a URL lastmod inside main-pages-sitemap.xml.");
const jobsIndexEntries = [...sitemapIndexText.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/sitemap>/g)]
  .filter(match => match[1].trim() === SITE + "jobs-sitemap.xml");
check(jobsIndexEntries.length === 1, "sitemap.xml must contain exactly one jobs-sitemap.xml entry.");
const jobsIndexLastmod = jobsIndexEntries[0]?.[2].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] || "";
check(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(jobsIndexLastmod) && !Number.isNaN(Date.parse(jobsIndexLastmod)),
  "sitemap.xml jobs-sitemap.xml entry must have a valid UTC lastmod timestamp.");
check(sitemapUrls.length > 0, "jobs-sitemap.xml contains no URLs.");
check(sitemapSet.size === sitemapUrls.length, "jobs-sitemap.xml contains duplicate URLs.");

let schemaCount = 0;
let expiredCount = 0;
let indexableCount = 0;
const pageIds = new Set();
const noindexPageIds = new Set();
const expiredPageIds = new Set();
const canonicalByPage = new Map();

for (const dir of dirs) {
  const id = dir.name;
  const file = path.join(JOBS_DIR, id, "index.html");
  try {
    await stat(file);
    const html = await readFile(file, "utf8");
    const applyLinks = [...html.matchAll(/<a class="apply job-apply-link"([^>]*)>/gi)];
    if (applyLinks.length) {
      check(applyLinks.every(match => match[1].includes(`data-job-id="${id}"`)),
        id + ": generated Apply link must carry its job ID for GA4 tracking.");
      check(applyLinks.every(match => /data-job-title="[^"]+"/.test(match[1])),
        id + ": generated Apply link must carry its job title for GA4 tracking.");
      check(html.includes("job_apply_click"),
        id + ": generated job page is missing the apply-click GA4 event listener.");
      check((html.match(/gtag\('event', 'job_apply_click'/g) || []).length === 1,
        id + ": generated job page must contain exactly one job_apply_click GA4 listener.");
      check(!html.includes("outbound_apply_click") && !html.includes("gtag('event', 'apply_click'"),
        id + ": generated job page must not send legacy duplicate Apply-click event names.");
      check(!html.includes("link_url: applyUrl"), id + ": apply-click analytics must not send full destination URLs or query parameters.");
      check(html.includes("job_view"),
        id + ": generated job page is missing the job-view GA4 event.");
    }
    pageIds.add(id);

    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1] || "";
    canonicalByPage.set(id, canonical);
    const robots = html.match(/<meta name="robots" content="([^"]+)"/i)?.[1] || "";
    const pageTitle = html.match(/<title>([^<]*)<\/title>/i)?.[1] || "";
    const titleWithoutBrand = pageTitle.replace(/&amp;/g, "&").replace(/\s+\|\s+Free Job India$/i, "").trim();
    check(pageTitle.length > 0, id + ": SEO title is missing.");
    check(!/(?:[–—-]|\s+(?:for|to|of|and|or|with|in|on|at|by|from|the|a|an|as|via))$/i.test(titleWithoutBrand),
      id + ": SEO title ends with an incomplete phrase.");
    const metaDescription = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] || "";
    check(metaDescription.length > 0, id + ": meta description is missing.");
    check(metaDescription.length <= 160, id + ": meta description exceeds 160 characters.");
    const officialSection = html.match(/<section class="official-links">([\s\S]*?)<\/section>/i)?.[1] || "";
    if (id === "-P8sH4S0WS2zG2QC98B4") {
      check(!/andssw1\.and\.nic\.in/i.test(officialSection), id + ": retired ANIIMS recruitment host must not be published.");
      check(officialSection.includes("https://aniims.andamannicobar.gov.in/notices.html"), id + ": current ANIIMS official recruitment notice centre must be linked.");
    }
    if (id === "-P8-1gyrpvVzrdLbXHov") {
      check(!/slprbassam\.in/i.test(officialSection), id + ": Assam SLPRB must not be linked for an Andhra Pradesh recruitment.");
      check(officialSection.includes("https://slprb.ap.gov.in/"), id + ": the Andhra Pradesh official recruitment website must remain visible even when the application deadline has passed.");
    }
    if (officialSection) {
      const officialAnchors = [...officialSection.matchAll(/<a class="official-link[^"]*" href="([^"]+)"([^>]*)>([\s\S]*?)<\/a>/gi)];
      // Separate manual fields may intentionally point to the same recruiting authority URL.
      // Keep each field label visible; duplicate destinations are not a validation error.
      for (const match of officialAnchors) {
        try {
          const parsed = new URL(match[1]);
          check(["http:", "https:"].includes(parsed.protocol) && !parsed.username && !parsed.password,
            id + ": official recruitment link must use a safe HTTP(S) URL.");
          check(/target="_blank"/i.test(match[2]) && /rel="noopener noreferrer"/i.test(match[2]),
            id + ": external official recruitment links must use target=_blank and rel=noopener noreferrer.");
          const displayedHost = match[3].match(/<small class="official-link-host">(?:Source website|PDF source): ([^<]+)<\/small>/i)?.[1] || "";
          check(displayedHost === parsed.hostname.replace(/^www\./i, ""),
            id + ": displayed official-link host must match its destination hostname.");
        } catch {
          check(false, id + ": official recruitment link contains an invalid URL.");
        }
      }
    }
    if (!/noindex/i.test(robots)) {
      check(html.includes(".theme-dark .official-links") && html.includes(".theme-dark .official-link"),
        id + ": official recruitment links need explicit dark-mode contrast styles.");
      check(html.includes(".eye-protection .official-links") && html.includes(".eye-protection .official-link"),
        id + ": official recruitment links need explicit eye-protection mode styles.");
    }
    check(!/[…]/.test(metaDescription), id + ": meta description contains a clipped-word ellipsis.");
    const isNoindex = /noindex/i.test(robots);
    if (isNoindex) noindexPageIds.add(id);
    const isExpired = /class="status closed"/i.test(html);
    const expectedUrl = SITE + "jobs/" + encodeURIComponent(id) + "/";

    check(canonical.length > 0, id + ": canonical URL is missing.");
    check(canonical === expectedUrl || (isNoindex && canonical.startsWith(SITE + "jobs/")), id + ": canonical URL does not match its job page.");
    check(robots.length > 0, id + ": robots meta tag is missing.");
    if (!isNoindex) {
      for (const section of ["Latest Jobs", "Admit Card", "Results", "Answer Key", "Syllabus", "Exam Dates", "Last Date Reminder", "Jobs by Category", "Tools", "Job Archive", "Post Job", "Admin"]) {
        const expectedNavLink = 'href="' + SITE + '?fjiSection=' + encodeURIComponent(section) + '">' + section + '</a>';
        check(html.includes(expectedNavLink), id + ": main navigation link is missing or incorrect for " + section + ".");
      }
    }

    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    const parsedBlocks = [];
    for (const block of blocks) {
      try { parsedBlocks.push(JSON.parse(block[1])); }
      catch { errors.push(id + ": JSON-LD is not valid JSON."); }
    }
    const jobPostingBlocks = parsedBlocks.filter(data => data && data["@type"] === "JobPosting");
    if (isExpired) {
      expiredCount++;
      expiredPageIds.add(id);
      check(jobPostingBlocks.length === 0, id + ": expired job must not publish JobPosting JSON-LD.");
    }
    if (isNoindex) {
      check(jobPostingBlocks.length === 0, id + ": noindex duplicate must not publish JobPosting JSON-LD.");
    } else if (!isExpired) {
      check(jobPostingBlocks.length === 1, id + ": active indexable job must publish exactly one JobPosting JSON-LD block.");
    }
    check(parsedBlocks.every(data => data && ["JobPosting", "Organization"].includes(data["@type"])),
      id + ": unexpected JSON-LD type on job detail page.");
    if (isExpired) {
      check(!sitemapSet.has(expectedUrl), id + ": expired archive page must not appear in jobs-sitemap.xml.");
    } else if (!isNoindex) {
      indexableCount++;
      check(sitemapSet.has(expectedUrl), id + ": active indexable canonical page is missing from jobs-sitemap.xml.");
    } else {
      check(!sitemapSet.has(expectedUrl), id + ": noindex duplicate must not appear in jobs-sitemap.xml.");
    }

    for (const data of parsedBlocks.filter(item => item && item["@type"] === "JobPosting")) {
      check(data["@context"] === "https://schema.org", id + ": JSON-LD @context must be schema.org.");
      check(typeof data.title === "string" && data.title.trim().length > 0, id + ": JobPosting.title is required.");
      check(typeof data.description === "string" && data.description.trim().length > 0, id + ": JobPosting.description is required.");
      check(data.hiringOrganization && data.hiringOrganization["@type"] === "Organization" && typeof data.hiringOrganization.name === "string" && data.hiringOrganization.name.trim(), id + ": hiringOrganization.name is required.");
      check(data.identifier && data.identifier["@type"] === "PropertyValue" && String(data.identifier.value || "").trim(), id + ": JobPosting.identifier is required.");
      const jobLocationsForSchema = Array.isArray(data.jobLocation) ? data.jobLocation : [data.jobLocation].filter(Boolean);
      check(jobLocationsForSchema.length > 0 &&
        jobLocationsForSchema.every(place => place?.["@type"] === "Place" && place.address),
        id + ": every jobLocation must include a Place address.");
      check(jobLocationsForSchema.length > 0 &&
        jobLocationsForSchema.every(place => place.address?.addressCountry === "IN"),
        id + ": every jobLocation addressCountry must be IN.");
      check(typeof data.datePosted === "string" && !Number.isNaN(Date.parse(data.datePosted)), id + ": datePosted must be a valid date.");
      // validThrough is required only when a closing date is known; omit it when expiry is unknown or the job does not expire.
      if (data.validThrough !== undefined) check(typeof data.validThrough === "string" && !Number.isNaN(Date.parse(data.validThrough)), id + ": validThrough must be a valid date.");
      check(data.hiringOrganization && data.hiringOrganization["@type"] === "Organization" && String(data.hiringOrganization.name || "").trim(), id + ": hiringOrganization is required.");
      check(jobLocationsForSchema.length > 0 &&
        jobLocationsForSchema.every(place => place.address && place.address.addressCountry === "IN"),
        id + ": jobLocation must include Indian addresses.");
      if (data.educationRequirements !== undefined) {
        check(data.educationRequirements && typeof data.educationRequirements === "object" &&
          data.educationRequirements["@type"] === "EducationalOccupationalCredential",
          id + ": educationRequirements must be a validated EducationalOccupationalCredential, not unstructured free text.");
      }
      if (data.employmentType !== undefined) {
        check(["FULL_TIME", "PART_TIME", "CONTRACTOR", "TEMPORARY", "INTERN", "VOLUNTEER", "PER_DIEM", "OTHER"].includes(data.employmentType),
          id + ": employmentType must be a valid Schema.org JobPosting enum value.");
      }
      if (data.baseSalary) {
        check(data.baseSalary["@type"] === "MonetaryAmount" && data.baseSalary.currency === "INR", id + ": baseSalary must use INR MonetaryAmount.");
        const salaryValue = data.baseSalary.value;
        const validSingleSalary = salaryValue && Number.isFinite(Number(salaryValue.value)) && Number(salaryValue.value) > 0;
        const validSalaryRange = salaryValue &&
          Number.isFinite(Number(salaryValue.minValue)) && Number(salaryValue.minValue) > 0 &&
          Number.isFinite(Number(salaryValue.maxValue)) && Number(salaryValue.maxValue) >= Number(salaryValue.minValue);
        check(salaryValue && salaryValue["@type"] === "QuantitativeValue" && (validSingleSalary || validSalaryRange),
          id + ": baseSalary must contain a positive numeric amount or a valid minValue/maxValue range.");
      }
      if (data.datePosted && data.validThrough && Date.parse(data.datePosted) > Date.parse(data.validThrough)) {
        errors.push(id + ": datePosted is later than validThrough.");
      }
      check(data.url === canonical, id + ": JobPosting.url must match the canonical URL.");
      check(!isExpired, id + ": expired job must not publish JobPosting JSON-LD.");
      schemaCount++;
    }
    check(jobPostingBlocks.length <= 1, id + ": multiple JobPosting JSON-LD blocks found.");
  } catch (error) {
    errors.push(id + ": unable to read generated page (" + error.message + ").");
  }
}

// The JERC-JKL approved record contains a legacy HTTP root URL; generated public links
// must use the same official HTTPS host as the recruitment/vacancy page.
const jercPagePath = path.join(JOBS_DIR, "-P9kxjvrB-bYQwd0WNlG", "index.html");
try {
  const jercHtml = await readFile(jercPagePath, "utf8");
  check(!/http:\/\/jercjkl\.jk\.gov\.in/i.test(jercHtml),
    "JERC-JKL generated page must not publish insecure HTTP recruitment links.");
  check(/https:\/\/jercjkl\.jk\.gov\.in/i.test(jercHtml),
    "JERC-JKL generated page must retain its official HTTPS recruitment link.");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const latest = JSON.parse(await readFile(path.join(ROOT, "latest-jobs.json"), "utf8"));
check(Array.isArray(latest.jobs), "latest-jobs.json must contain a jobs array.");
const latestIds = new Set();
for (const entry of latest.jobs || []) {
  check(entry && typeof entry.id === "string" && entry.job && typeof entry.job === "object", "latest-jobs.json contains an invalid job entry.");
  if (!entry?.id) continue;
  check(!latestIds.has(entry.id), "latest-jobs.json contains duplicate job ID " + entry.id + ".");
  latestIds.add(entry.id);
  check(pageIds.has(entry.id), "latest-jobs.json references a missing page: " + entry.id + ".");
  check(!noindexPageIds.has(entry.id), "latest-jobs.json must not feature a noindex duplicate page: " + entry.id + ".");
  check(!/class="status closed"/i.test(await readFile(path.join(JOBS_DIR, entry.id, "index.html"), "utf8")), "latest-jobs.json must not feature an expired archive page: " + entry.id + ".");
  check(sitemapSet.has(SITE + "jobs/" + encodeURIComponent(entry.id) + "/"), "latest-jobs.json entry is missing from the active jobs sitemap: " + entry.id + ".");
}
for (const id of approvedIds) {
  check(pageIds.has(id), "Approved Firebase job is missing its generated page: " + id + ".");
}
const stalePageIds = [...pageIds].filter(id => !approvedIdSet.has(id));

// Stale folders may remain only as deliberate noindex duplicate aliases.
// Their canonical target must be a current approved, indexable page present in the sitemap.
for (const id of stalePageIds) {
  const canonical = canonicalByPage.get(id) || "";
  let targetId = "";
  try {
    const parsed = new URL(canonical);
    const siteOrigin = new URL(SITE).origin;
    const prefix = new URL(SITE).pathname + "jobs/";
    if (parsed.origin === siteOrigin && parsed.pathname.startsWith(prefix) && parsed.pathname.endsWith("/")) {
      targetId = decode(parsed.pathname.slice(prefix.length, -1));
    }
  } catch {}
  check(noindexPageIds.has(id), id + ": stale generated folder must be noindex.");
  check(Boolean(targetId) && approvedIdSet.has(targetId), id + ": stale folder canonical must target a currently approved job.");
  check(Boolean(targetId) && pageIds.has(targetId), id + ": stale folder canonical target page is missing.");
  check(Boolean(targetId) && !noindexPageIds.has(targetId), id + ": stale folder canonical target must be indexable.");
  if (targetId && expiredPageIds.has(targetId)) {
    check(!sitemapSet.has(canonical), id + ": stale folder canonical target is an expired archive and must stay out of jobs-sitemap.xml.");
  } else {
    check(Boolean(canonical) && sitemapSet.has(canonical), id + ": stale folder canonical target must be present in jobs-sitemap.xml.");
  }
}

for (const url of sitemapUrls) {
  check(url.startsWith(SITE + "jobs/"), "Sitemap contains a URL outside the job-page path: " + url);
  const id = decode(url.slice((SITE + "jobs/").length).replace(/\/$/, ""));
  check(pageIds.has(id), "Sitemap URL has no generated page: " + url);
}

console.log("SEO output validation summary:");
console.log("- Approved jobs in source manifest: " + approvedIds.length);
console.log("- Approved jobs with generated pages: " + approvedIds.filter(id => pageIds.has(id)).length);
console.log("- Stale generated folders (not in current approved data): " + stalePageIds.length);
console.log("- Generated job pages: " + dirs.length);
console.log("- Indexable pages in sitemap: " + indexableCount);
console.log("- Expired pages without JobPosting schema: " + expiredCount);
console.log("- Validated JobPosting JSON-LD blocks: " + schemaCount);
console.log("- Sitemap URLs: " + sitemapUrls.length);
console.log("- Sitemap index child files validated: " + childSitemapCount);
console.log("- Total URLs across child sitemaps: " + childSitemapUrlCount);
console.log("- Latest-job entries: " + (latest.jobs || []).length);

if (errors.length) {
  console.error("\nValidation failed (" + errors.length + " issue(s)):");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("\nAll generated SEO output checks passed.");
}
