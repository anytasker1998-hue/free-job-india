import fs from "node:fs";

const pages = ["career-guides.html", "free-mock-tests.html"];
const required = [
  "G-9BD370Z2PW",
  "allow_google_signals: false",
  "allow_ad_personalization_signals: false",
  "fji_lighthouse",
  "window.__fjiAnalyticsLoaded",
  "window.setTimeout(loadAnalytics, 5000)",
  "https://www.googletagmanager.com/gtag/js?id=G-9BD370Z2PW"
];

for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  for (const token of required) {
    if (!html.includes(token)) throw new Error(page + " missing GA4 requirement: " + token);
  }
  if (!/<\/head>/i.test(html)) throw new Error(page + " has no closing head tag");
  console.log("PASS deferred GA4: " + page);
}
console.log("PASS: resource-page GA4 coverage, privacy flags and Lighthouse opt-out");
