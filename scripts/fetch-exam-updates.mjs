// Fetch public exam notices from official recruiting/exam authorities.
// This is a best-effort public-page monitor; every item links back to its official source.
import { writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

const sources = [
  { name: "Staff Selection Commission (SSC)", url: "https://ssc.gov.in/", host: "ssc.gov.in" },
  { name: "Union Public Service Commission (UPSC)", url: "https://cms.upsc.gov.in/active-examinations/", host: "cms.upsc.gov.in" },
  { name: "National Testing Agency (NTA)", url: "https://www.nta.gov.in/NoticeBoardArchive", host: "nta.gov.in" },
  { name: "Odisha Staff Selection Commission (OSSC)", url: "https://www.ossc.gov.in/Public/OSSC/Default.aspx", host: "ossc.gov.in" },
  { name: "Odisha Sub-ordinate Staff Selection Commission (OSSSC)", url: "https://www.osssc.gov.in/Applicant/Default.aspx", host: "www.osssc.gov.in", manualOnly: true },
  { name: "Odisha Public Service Commission (OPSC)", url: "https://opsc.gov.in/Public/OPSC/Default.aspx", host: "opsc.gov.in" },
  { name: "Institute of Banking Personnel Selection (IBPS)", url: "https://www.ibps.in/crp-updates/", host: "ibps.in" },
  { name: "State Bank of India (SBI)", url: "https://sbi.bank.in/web/careers/current-Openings", host: "sbi.bank.in" },
  { name: "Railway Recruitment Boards (RRB) — Unified Official Portal", url: "https://rrb.indianrailways.gov.in/", host: "rrb.indianrailways.gov.in", manualOnly: true }
];
const categories = [
  ["Admit Card", /admit\s*card|admission\s*(?:letter|certificate)|hall\s*ticket|e-admit|e-call\s*letter|call\s*letter/i],
  ["Results", /\bresult\b|selection\s*list|merit\s*list|score\s*card|scores?\s+of\s+(?:online\s+)?(?:main|preliminary)?\s*exam|shortlisted/i],
  ["Answer Key", /answer\s*key|response\s*sheet|objection\s*(?:tracker|to\s*the\s*question)/i],
  ["Syllabus", /syllabus|scheme\s*of\s*examination/i],
  ["Exam Dates", /exam(?:ination)?\s*(?:date|calendar|schedule|programme)|test\s*schedule|date\s*of\s*exam|upcoming\s*exam|interview\s*schedule/i]
];
const decode = s => String(s).replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n)));
const clean = s => decode(String(s).replace(/<script\b[\s\S]*?<\/script>/gi," ").replace(/<style\b[\s\S]*?<\/style>/gi," ").replace(/<[^>]*>/g," ")).replace(/\s+/g," ").trim();
const generic = /^(read more|see more|view pdf|download|click here|more|details|view|link|download now|new|click)$/i;
// Reject labels that identify only a notice type, not the exam/recruitment.
const genericNoticeTitle = /^(?:upcoming\s+exam|download\s+admit\s*card|objection\s+tracker|preliminary\s+exam\s+result|main\s+exam\s+result|interview\s+schedule|final\s+result|provisional\s+result|written\s+result|exam(?:ination)?\s+schedule|admit\s*card|answer\s*key|result|syllabus)$/i;
const MAX_SOURCE_BYTES = 5_000_000;
async function readResponseLimited(response, limit = MAX_SOURCE_BYTES) {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit) {
        await reader.cancel("Official source page exceeded size limit");
        throw new Error("Official source page exceeded 5 MB limit");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder("utf-8").decode(bytes);
}
function isOfficialHost(hostname, expectedHost) {
  return hostname === expectedHost || hostname.endsWith("." + expectedHost);
}
// Some official portals append a Unix timestamp to document URLs (often as ?t=...).
// Treat it only as a source-file timestamp, never as the notice publication date.
function getSourceFileDate(url) {
  const raw = url.searchParams.get("t");
  if (!raw || !/^(?:\d{10}|\d{13})$/.test(raw)) return null;
  const value = Number(raw);
  const millis = raw.length === 10 ? value * 1000 : value;
  const date = new Date(millis);
  if (!Number.isFinite(date.getTime()) || date.getTime() < Date.UTC(2000, 0, 1) || date.getTime() > Date.now() + 86400000) return null;
  return date.toISOString();
}

// Give known general-purpose authority pages explicit labels so they are not
// mistaken for a newly issued, exam-specific notice.
function clarifyOfficialResourceTitle(url, sourceName, title) {
  const path = url.pathname.toLowerCase();
  const id = url.searchParams.get("id") || "";
  if (sourceName.startsWith("State Bank of India")) {
    if (path.includes("sbipo2026-prelims-wtresult")) return "SBI PO 2026 Preliminary Examination Result (official PDF)";
    if (path.includes("sbipo2026-main-wtresult")) return "SBI PO 2026 Main Examination Result (official PDF)";
  }
  if (sourceName.startsWith("Odisha Public Service Commission")) {
    if (id.startsWith("5b9HSNplj2JDUafP")) return "OPSC official examination syllabus page (check current syllabus notices)";
    if (id === "VO/uz97buK3DBoFIVkTEOw==") return "OPSC official admission certificate download page (check current availability)";
  }
  if (sourceName.startsWith("National Testing Agency")) {
    if (url.searchParams.get("type") === "syllabus") return "NTA official syllabus and marking-scheme document listing";
    if (url.searchParams.get("type") === "answer-key") return "NTA official previous papers and answer-key listing";
  }
  if (sourceName.startsWith("Union Public Service Commission")) {
    if (path.includes("/status-of-lateral-recruitment-cases-advertisement-wise/") && path.endsWith("/interview-schedules/")) return "UPSC lateral-recruitment interview schedule listing";
    if (path.includes("/status-of-recruitment-cases-advertisement-wise/") && path.endsWith("/interview-schedules/")) return "UPSC recruitment-case interview schedule listing";
    if (path.endsWith("/recruitment-tests/result-details/")) return "UPSC recruitment-test result details listing";
    if (path.endsWith("/recruitment-tests/provisional-answer-key/")) return "UPSC recruitment-test provisional answer-key listing";
    if (path.endsWith("/examination-calendar/")) return "UPSC official examination calendar page";
  }
  return title;
}

const items = [];
const archivedItems = [];
const errors = [];
// Fetch official authorities concurrently so one slow portal cannot delay all others.
await Promise.all(sources.map(async source => {
  if (source.manualOnly) return; // Keep the official portal visible; its host is not reachable from the Actions runner.
  try {
    // Government portals occasionally return transient gateway/network errors.
    // Retry twice with a short delay; never substitute a non-official mirror.
    let response, lastFetchError;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        response = await fetch(source.url, {
          headers: {
            "user-agent": "Mozilla/5.0 (compatible; FreeJobIndia-OfficialNoticeMonitor/1.1; +https://anytasker1998-hue.github.io/free-job-india/)",
            "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "accept-language": "en-IN,en;q=0.9"
          },
          redirect: "follow",
          signal: AbortSignal.timeout(25000)
        });
        if (response.ok) break;
        lastFetchError = new Error("HTTP " + response.status);
        if (response.status < 500 && response.status !== 429) break;
      } catch (error) {
        lastFetchError = error;
      }
      if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 900 * (attempt + 1)));
    }
    let html = "";
    if (response?.ok) {
      try {
        const finalUrl = new URL(response.url || source.url);
        if (!isOfficialHost(finalUrl.hostname, source.host) || finalUrl.protocol !== "https:") {
          throw new Error("Official source redirected outside its HTTPS host allowlist");
        }
        html = await readResponseLimited(response);
      } catch (error) { lastFetchError = error; }
    }
    // Curl is a transport fallback for older government portals whose TLS or
    // redirect handling is incompatible with Node's fetch implementation.
    // It still requests only the configured official source URL.
    if (!html) {
      try {
        const marker = "__FJI_FINAL_URL__:"
        const output = execFileSync("curl", [
          "--location", "--fail", "--silent", "--show-error", "--compressed",
          "--connect-timeout", "15", "--max-time", "45", "--max-redirs", "5", "--retry", "2", "--retry-delay", "2", "--retry-max-time", "90", "--retry-connrefused", "--max-filesize", String(MAX_SOURCE_BYTES),
          "--proto", "=https", "--proto-redir", "=https",
          "--write-out", marker + "%{url_effective}",
          "--user-agent", "Mozilla/5.0 (compatible; FreeJobIndia-OfficialNoticeMonitor/1.1)",
          "--header", "Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          source.url
        ], { encoding: "utf8", maxBuffer: 6 * 1024 * 1024 });
        const markerAt = output.lastIndexOf(marker);
        if (markerAt < 0) throw new Error("Could not verify final URL from official source fallback");
        html = output.slice(0, markerAt);
        const finalUrl = new URL(output.slice(markerAt + marker.length).trim());
        if (finalUrl.protocol !== "https:" || !isOfficialHost(finalUrl.hostname, source.host)) {
          throw new Error("Fallback redirect left the configured official HTTPS host");
        }
        if (Buffer.byteLength(html, "utf8") > MAX_SOURCE_BYTES) {
          throw new Error("Official source page exceeded 5 MB limit");
        }
      } catch (error) {
        throw error instanceof Error && /official|5 MB|final URL|redirect/i.test(error.message)
          ? error
          : (lastFetchError || new Error("Official source request failed through fetch and curl"));
      }
    }
    if (!html.trim()) throw lastFetchError || new Error("Official source returned an empty page");
    const anchors = /<a\b([^>]*?)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/gi;
    let match, added = 0;
    while ((match = anchors.exec(html)) && added < 35) {
      let url;
      try { url = new URL(decode(match[2]), source.url); } catch { continue; }
      // Normalize same-host legacy HTTP links to HTTPS; never publish plaintext links.
      if (url.protocol === "http:") url.protocol = "https:";
      if (url.protocol !== "https:" || !(url.hostname === source.host || url.hostname.endsWith("." + source.host))) continue;
      if (url.href === source.url || url.hash && url.pathname === new URL(source.url).pathname) continue;
      const anchorText = clean(match[4]);
      const context = clean(html.slice(Math.max(0, match.index - 650), Math.min(html.length, anchors.lastIndex + 350)));
      const title = clean((!anchorText || generic.test(anchorText)) ? context.slice(-260) : anchorText);
      // Some recruiting portals expose broken HTML fragments as link text.
      // Do not publish attribute fragments or markup debris as public notice titles.
      if (title.length < 12 || title.length > 180 || /["<>]|-->|(?:href|class|style)\s*=|<\/?(?:a|div|span)\b/i.test(title)) continue;
      if (genericNoticeTitle.test(title)) continue;
      const matchText = (!anchorText || generic.test(anchorText)) ? context : anchorText;
      const found = categories.find(([, pattern]) => pattern.test(matchText));
      if (!found) continue;
      if (/login|sign.?in|registration|apply online/i.test(title) && !/admit|result|answer key|syllabus|exam/i.test(title)) continue;
      const displayTitle = clarifyOfficialResourceTitle(url, source.name, title);
      const item = { id: createHash("sha256").update(url.href).digest("hex").slice(0, 24), title: displayTitle, resourceListing: /\\b(?:listing|official .* page)\\b/i.test(displayTitle), category: found[0], source: source.name, sourceUrl: source.url, url: url.href, sourceFileDate: getSourceFileDate(url), checkedAt: new Date().toISOString() };
      if (!items.some(x => x.url === item.url) && !archivedItems.some(x => x.url === item.url)) {
        const sourceAge = item.sourceFileDate ? Date.now() - new Date(item.sourceFileDate).getTime() : null;
        // Keep timestamped documents older than 365 days out of the current update feed.
        // Untimestamped notices remain visible but the UI explicitly says their date is unverified.
        if (sourceAge !== null && sourceAge > 365 * 24 * 60 * 60 * 1000) archivedItems.push(item);
        else { items.push(item); added++; }
      }
    }
  } catch (error) {
    errors.push({ source: source.name, message: String(error.message || error) });
  }
}));
items.sort((a,b) => (b.sourceFileDate || b.checkedAt).localeCompare(a.sourceFileDate || a.checkedAt));
archivedItems.sort((a,b) => (b.sourceFileDate || b.checkedAt).localeCompare(a.sourceFileDate || a.checkedAt));
await mkdir("data", { recursive: true });
await writeFile("data/exam-updates.json", JSON.stringify({
  generatedAt: new Date().toISOString(),
  note: "Automatically collected links from official public websites. Always verify dates and instructions on the linked authority website.",
  sources: sources.map(({name,url}) => ({name,url})),
  errors,
  items: items.slice(0, 200),
  archivedItems: archivedItems.slice(0, 200),
  archivedCount: archivedItems.length
}, null, 2) + "\n", "utf8");
console.log(`Collected ${items.length} official exam links; ${errors.length} source fetch errors.`);
if (!items.length) throw new Error("No matching official notices found; check source page formats before publishing.");
