// Fetch public exam notices from official recruiting/exam authorities.
// This is a best-effort public-page monitor; every item links back to its official source.
import { writeFile, mkdir } from "node:fs/promises";

const sources = [
  { name: "Staff Selection Commission (SSC)", url: "https://ssc.gov.in/", host: "ssc.gov.in" },
  { name: "Union Public Service Commission (UPSC)", url: "https://upsc.gov.in/", host: "upsc.gov.in" },
  { name: "National Testing Agency (NTA)", url: "https://www.nta.ac.in/NoticeBoardArchive", host: "nta.ac.in" },
  { name: "Odisha Staff Selection Commission (OSSC)", url: "https://www.ossc.gov.in/Public/OSSC/Default.aspx", host: "ossc.gov.in" },
  { name: "Odisha Sub-ordinate Staff Selection Commission (OSSSC)", url: "https://www.osssc.gov.in/Public/OSSSC/Default.aspx", host: "osssc.gov.in" },
  { name: "Odisha Public Service Commission (OPSC)", url: "https://opsc.gov.in/Public/OPSC/Default.aspx", host: "opsc.gov.in" }
];
const categories = [
  ["Admit Card", /admit\s*card|admission\s*(?:letter|certificate)|hall\s*ticket|e-admit/i],
  ["Results", /\bresult\b|selection\s*list|merit\s*list|score\s*card|shortlisted/i],
  ["Answer Key", /answer\s*key|response\s*sheet|objection\s*(?:tracker|to\s*the\s*question)/i],
  ["Syllabus", /syllabus|scheme\s*of\s*examination/i],
  ["Exam Dates", /exam(?:ination)?\s*(?:date|calendar|schedule|programme)|test\s*schedule|date\s*of\s*exam|upcoming\s*exam/i]
];
const decode = s => String(s).replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n)));
const clean = s => decode(String(s).replace(/<script\b[\s\S]*?<\/script>/gi," ").replace(/<style\b[\s\S]*?<\/style>/gi," ").replace(/<[^>]*>/g," ")).replace(/\s+/g," ").trim();
const generic = /^(read more|see more|view pdf|download|click here|more|details|view|link|download now)$/i;
const items = [];
const errors = [];
for (const source of sources) {
  try {
    const response = await fetch(source.url, {
      headers: { "user-agent": "FreeJobIndia-OfficialNoticeMonitor/1.0 (+https://anytasker1998-hue.github.io/free-job-india/)", "accept": "text/html" },
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const html = (await response.text()).slice(0, 5_000_000);
    const anchors = /<a\b([^>]*?)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/gi;
    let match, added = 0;
    while ((match = anchors.exec(html)) && added < 35) {
      let url;
      try { url = new URL(decode(match[2]), source.url); } catch { continue; }
      if (!["http:", "https:"].includes(url.protocol) || !(url.hostname === source.host || url.hostname.endsWith("." + source.host))) continue;
      if (url.href === source.url || url.hash && url.pathname === new URL(source.url).pathname) continue;
      const anchorText = clean(match[4]);
      const context = clean(html.slice(Math.max(0, match.index - 650), Math.min(html.length, anchors.lastIndex + 350)));
      const title = (!anchorText || generic.test(anchorText)) ? context.slice(-260) : anchorText;
      if (title.length < 12 || title.length > 260) continue;
      const matchText = (!anchorText || generic.test(anchorText)) ? context : anchorText;\n      const found = categories.find(([, pattern]) => pattern.test(matchText));
      if (!found) continue;
      if (/login|sign.?in|registration|apply online/i.test(title) && !/admit|result|answer key|syllabus|exam/i.test(title)) continue;
      const item = { id: Buffer.from(url.href).toString("base64url").slice(0, 28), title, category: found[0], source: source.name, sourceUrl: source.url, url: url.href, checkedAt: new Date().toISOString() };
      if (!items.some(x => x.url === item.url)) { items.push(item); added++; }
    }
  } catch (error) {
    errors.push({ source: source.name, message: String(error.message || error) });
  }
}
items.sort((a,b) => b.checkedAt.localeCompare(a.checkedAt));
await mkdir("data", { recursive: true });
await writeFile("data/exam-updates.json", JSON.stringify({
  generatedAt: new Date().toISOString(),
  note: "Automatically collected links from official public websites. Always verify dates and instructions on the linked authority website.",
  sources: sources.map(({name,url}) => ({name,url})),
  errors,
  items: items.slice(0, 200)
}, null, 2) + "\n", "utf8");
console.log(`Collected ${items.length} official exam links; ${errors.length} source fetch errors.`);
if (!items.length) throw new Error("No matching official notices found; check source page formats before publishing.");
