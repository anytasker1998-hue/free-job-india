export const MAX_ATTEMPTS = 5;
export const MAX_DAILY_NOTIFICATIONS = 200;
export const RETRY_BACKOFF_MS = [15 * 60_000, 60 * 60_000, 4 * 60 * 60_000, 12 * 60 * 60_000];

export function extractJobUrls(xml, sitePrefix) {
  return [...xml.matchAll(/<loc>\s*(https:\/\/[^<]+)\s*<\/loc>/g)]
    .map(match => match[1].trim())
    .filter(url => url.startsWith(sitePrefix + "jobs/"));
}

export function extractJobEntries(xml, sitePrefix) {
  return [...xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)]
    .map(match => {
      const block = match[1];
      const url = block.match(/<loc>\s*(https:\/\/[^<]+)\s*<\/loc>/i)?.[1]?.trim() || "";
      const lastmod = block.match(/<lastmod>\s*([^<]+)\s*<\/lastmod>/i)?.[1]?.trim() || "";
      return { url, lastmod };
    })
    .filter(entry => entry.url.startsWith(sitePrefix + "jobs/"));
}

export function normalizeSentHistory(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value)
    .filter(([url, lastmod]) => /^https:\/\//.test(url) && typeof lastmod === "string")
    .map(([url, lastmod]) => [url, lastmod.slice(0, 40)]));
}

export function selectUrlsToNotify(entries, history, queuedUrls = [], newOnly = false) {
  const queued = new Set(queuedUrls);
  const changed = entries.filter(entry => {
    if (queued.has(entry.url)) return false;
    if (!Object.prototype.hasOwnProperty.call(history, entry.url)) return true;
    return Boolean(entry.lastmod) && entry.lastmod !== history[entry.url];
  }).map(entry => entry.url);
  return newOnly ? changed : [...new Set([...queuedUrls, ...changed])];
}

export function hasJobPostingSchema(html) {
  const blocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const block of blocks) {
    try {
      const data = JSON.parse(block[1].trim());
      const nodes = Array.isArray(data) ? data : [data];
      const containsJobPosting = node => {
        if (!node || typeof node !== "object") return false;
        const type = node["@type"];
        if (type === "JobPosting" || (Array.isArray(type) && type.includes("JobPosting"))) return true;
        return Array.isArray(node["@graph"]) && node["@graph"].some(containsJobPosting);
      };
      if (nodes.some(containsJobPosting)) return true;
    } catch { /* Ignore malformed JSON-LD blocks. */ }
  }
  return false;
}

export function inspectJobPage(html, url) {
  const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1]
    || html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i)?.[1];
  if (!canonical || canonical.replace(/\/$/, "") !== url.replace(/\/$/, "")) return "canonical-mismatch";
  if (/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) return "noindex";
  if (!hasJobPostingSchema(html)) return "missing-jobposting";
  return "eligible";
}

export function normalizeQueue(value) {
  if (!Array.isArray(value)) return [];
  const byUrl = new Map();
  for (const item of value) {
    if (!item || typeof item.url !== "string" || !item.url.startsWith("https://")) continue;
    const attempts = Number.isInteger(item.attempts) && item.attempts >= 0 ? item.attempts : 0;
    if (attempts >= MAX_ATTEMPTS) continue;
    byUrl.set(item.url, { url: item.url, attempts, lastStatus: item.lastStatus ?? null, lastError: String(item.lastError ?? "").slice(0, 500), nextAttemptAt: typeof item.nextAttemptAt === "string" && !Number.isNaN(Date.parse(item.nextAttemptAt)) ? item.nextAttemptAt : null });
  }
  return [...byUrl.values()];
}

export function updateRetryQueue(queue, url, { status = null, error = "Temporary failure", now = Date.now() } = {}) {
  const current = normalizeQueue(queue);
  const previous = current.find(item => item.url === url);
  const attempts = (previous?.attempts ?? 0) + 1;
  const next = current.filter(item => item.url !== url);
  if (attempts < MAX_ATTEMPTS) next.push({ url, attempts, lastStatus: status, lastError: String(error).slice(0, 500), nextAttemptAt: new Date(now + RETRY_BACKOFF_MS[Math.min(attempts - 1, RETRY_BACKOFF_MS.length - 1)]).toISOString() });
  return next;
}

export function removeFromRetryQueue(queue, url) {
  return normalizeQueue(queue).filter(item => item.url !== url);
}

export function isTransientStatus(status) {
  return status === 408 || status === 429 || status >= 500;
}


export function isDailyQuotaExceeded(status, body) {
  const message = typeof body === "string"
    ? body
    : String(body?.error?.message ?? body?.error?.status ?? body?.message ?? "");
  return status === 429 && /quota exceeded|publish requests per day|resource_exhausted/i.test(message);
}

// Remember permanent ineligibility for the current sitemap revision so expired or
// non-JobPosting pages do not occupy every run's new-URL batch. A changed lastmod
// makes the URL eligible for another inspection automatically.
export function recordProcessedUrl(history, url, lastmod = "") {
  return { ...normalizeSentHistory(history), [url]: String(lastmod || "").slice(0, 40) };
}

export function getDueRetryUrls(queue, now = Date.now()) {
  return normalizeQueue(queue).filter(item => !item.nextAttemptAt || Date.parse(item.nextAttemptAt) <= now).map(item => item.url);
}
