export const MAX_ATTEMPTS = 5;
export const MAX_DAILY_NOTIFICATIONS = 200;

export function extractJobUrls(xml, sitePrefix) {
  return [...xml.matchAll(/<loc>\s*(https:\/\/[^<]+)\s*<\/loc>/g)]
    .map(match => match[1].trim())
    .filter(url => url.startsWith(sitePrefix + "jobs/"));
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
    byUrl.set(item.url, { url: item.url, attempts, lastStatus: item.lastStatus ?? null, lastError: String(item.lastError ?? "").slice(0, 500) });
  }
  return [...byUrl.values()];
}

export function updateRetryQueue(queue, url, { status = null, error = "Temporary failure" } = {}) {
  const current = normalizeQueue(queue);
  const previous = current.find(item => item.url === url);
  const attempts = (previous?.attempts ?? 0) + 1;
  const next = current.filter(item => item.url !== url);
  if (attempts < MAX_ATTEMPTS) next.push({ url, attempts, lastStatus: status, lastError: String(error).slice(0, 500) });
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
