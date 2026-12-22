import fs from 'node:fs';
import path from 'node:path';

// Refreshed audit run after Andhra Pradesh and Chhota Udepur district enrichment (22 Dec 2026).
const root = process.cwd();
const excludedRoots = new Set(['india', 'jobs']);
const pages = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.toLowerCase() === 'index.html') {
      const rel = path.relative(root, full).split(path.sep).join('/');
      const parts = rel.split('/');
      if (parts.length === 3 && !excludedRoots.has(parts[0])) pages.push({ rel, full });
    }
  }
}

function visibleMain(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let text = main ? main[1] : html;
  text = text
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(head|script|style|nav|header|footer|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');
  return text.match(/[\p{L}\p{N}]+(?:[’'._-][\p{L}\p{N}]+)*/gu) || [];
}

walk(root);
for (const page of pages) {
  const html = fs.readFileSync(page.full, 'utf8');
  page.wordCount = visibleMain(html).length;
  const robotsMeta = html.match(/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["']([^"']*)["'])[^>]*>/i);
  page.isNoindex = /noindex/i.test(robotsMeta?.[1] || "");
  page.hasOfficialSource = new RegExp("https?://(?:[a-z0-9-]+\\.)*(?:gov\\.in|nic\\.in)", "i").test(html);
  // Local employment headings are counted only where the page also contains district-specific official and state employment links.
  page.hasLocalContext = /<(?:h2|h3)\b[^>]*>[^<]*(?:economy|industry|education|healthcare|about (?:the )?district|local (?:economy|employment|context)|district profile|tourism|livelihoods|employment sectors|employment opportunities|agriculture|manufacturing|services|trade|fisheries|horticulture|mining|transport|public services|regional context|district overview)/i.test(html);
  page.hasJobsSection = /<h[23]\b[^>]*>[^<]*(?:latest|approved|government|private).{0,60}(?:jobs?|vacancies|recruitment)/i.test(html);
}
const pagesToAudit = pages.filter(page => !page.isNoindex);
const excludedNoindex = pages.length - pagesToAudit.length;
pagesToAudit.sort((a, b) => a.wordCount - b.wordCount);
const low = pagesToAudit.filter(p => p.wordCount < 180);
const medium = pagesToAudit.filter(p => p.wordCount >= 180 && p.wordCount < 250);
const healthy = pagesToAudit.filter(p => p.wordCount >= 250);
const noOfficialSource = pagesToAudit.filter(p => !p.hasOfficialSource);
const noLocalContext = pagesToAudit.filter(p => !p.hasLocalContext);
const lowAndNoSource = pagesToAudit.filter(p => p.wordCount < 180 && !p.hasOfficialSource);
const lowAndNoContext = pagesToAudit.filter(p => p.wordCount < 180 && !p.hasLocalContext);
const summary = [
  '# Location page content-depth audit',
  '',
  '| Measure | Pages |',
  '|---|---:|',
  '| Indexable district pages scanned | ' + pagesToAudit.length + ' |',
  '| Noindex district pages excluded | ' + excludedNoindex + ' |',
  '| Under 180 visible words (review first) | ' + low.length + ' |',
  '| 180–249 visible words (review) | ' + medium.length + ' |',
  '| 250+ visible words | ' + healthy.length + ' |',
  '| Pages without a detected official government source link | ' + noOfficialSource.length + ' |',
  '| Pages without a detected local-context section | ' + noLocalContext.length + ' |',
  '| Under 180 words and no official source link | ' + lowAndNoSource.length + ' |',
  '| Under 180 words and no local-context section | ' + lowAndNoContext.length + ' |',
  '',
  '> This is a static-HTML content-depth screening heuristic, not an AdSense approval test. Word count alone does not establish quality or originality; client-rendered sections are not counted, and pages still need accurate, useful district-specific information.',
  '',
  '## Pages without a detected official government source (first 100)',
  '',
  ...noOfficialSource.slice(0, 100).map(p => '| ' + p.wordCount + ' | ' + p.rel + ' |'),
  '',
  '## Pages without a detected local-context section (first 100)',
  '',
  ...noLocalContext.slice(0, 100).map(p => '| ' + p.wordCount + ' | ' + p.rel + ' |'),
  '',
  '## Lowest-content pages (first 100)',
  '',
  '| Words | Official source | Local context | Jobs section | Page |',
  '|---:|---|---|---|---|',
  ...pagesToAudit.slice(0, 100).map(p => '| ' + p.wordCount + ' | ' + (p.hasOfficialSource ? 'Detected' : 'Missing') + ' | ' + (p.hasLocalContext ? 'Detected' : 'Missing') + ' | ' + (p.hasJobsSection ? 'Detected' : 'Missing') + ' | ' + p.rel + ' |')
].join('\n');
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
