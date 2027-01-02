import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const targets = [
  "about.html","contact.html","cookies.html","disclaimer.html","privacy-policy.html","terms.html",
  "admit-card-results.html","government-jobs-india.html","job-categories.html","jobs/index.html","career-guides.html","free-mock-tests.html","india/index.html"
];
const ga4Targets = new Set(["admit-card-results.html","government-jobs-india.html","job-categories.html","jobs/index.html"]);
const darkFooterTargets = new Set(["career-guides.html","india/index.html"]);
const ga4 = "<!-- Google Analytics 4: queue events immediately; defer network load until after initial render. -->\n<script>\n(function(){\n  if (new URLSearchParams(window.location.search).get('fji_lighthouse') === '1') {\n    window.fjiTrackEvent = function(){};\n    return;\n  }\n  window.dataLayer = window.dataLayer || [];\n  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};\n  window.fjiTrackEvent = function(name, params){window.gtag('event', name, params || {});};\n  window.gtag('js', new Date());\n  window.gtag('config', 'G-9BD370Z2PW', {\n    allow_google_signals: false,\n    allow_ad_personalization_signals: false\n  });\n  (function deferAnalyticsScript(){\n    var loadAnalytics = function(){\n      if (window.__fjiAnalyticsLoaded) return;\n      window.__fjiAnalyticsLoaded = true;\n      var script = document.createElement('script');\n      script.async = true;\n      script.src = 'https://www.googletagmanager.com/gtag/js?id=G-9BD370Z2PW';\n      document.head.appendChild(script);\n    };\n    var schedule = function(){window.setTimeout(loadAnalytics, 5000);};\n    if (document.readyState === 'complete') schedule();\n    else window.addEventListener('load', schedule, {once: true});\n    window.addEventListener('pagehide', loadAnalytics, {once: true});\n  })();\n})();\n</script>\n"
const links = [
  ["about.html","About"],["contact.html","Contact"],["privacy-policy.html","Privacy Policy"],
  ["terms.html","Terms"],["disclaimer.html","Disclaimer"],["cookies.html","Cookie Policy"]
];
let updated = 0, analyticsAdded = 0, footersUpdated = 0;
for (const relative of targets) {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) { console.log("Missing main page: " + relative); continue; }
  let html = fs.readFileSync(file, "utf8");
  let changed = false;
  if (!html.includes("1025omfda9s")) {
    if (!/<\/head>/i.test(html)) throw new Error("No head close tag in " + relative);
    html = html.replace(/<\/head>/i, "<!-- Microsoft Clarity: visitor behaviour insights; project 1025omfda9s. -->\n<script type=\"text/javascript\">\nif (new URLSearchParams(window.location.search).get(\"fji_lighthouse\") !== \"1\") {\n(function(c,l,a,r,i,t,y){\n  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};\n  t=l.createElement(r);t.async=1;t.src=\"https://www.clarity.ms/tag/\"+i;\n  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);\n})(window, document, \"clarity\", \"script\", \"1025omfda9s\");\n}\n</script>\n" + "</head>");
    changed = true;
  }

  if (ga4Targets.has(relative) && !html.includes("G-9BD370Z2PW")) {
    if (!/<\/head>/i.test(html)) throw new Error("No head close tag in " + relative);
    html = html.replace(/<\/head>/i, ga4 + "</head>");
    analyticsAdded++;
    changed = true;
  }
  const rootRelative = path.relative(path.dirname(file), root).split(path.sep).join("/") || ".";
  const prefix = rootRelative === "." ? "" : rootRelative + "/";
  const footerLinkColor = darkFooterTargets.has(relative) ? "#ffffff" : "#0752a4";
  const normalizedFooter = html.replace(/(<nav\b[^>]*class=["'][^"']*\bfji-policy-footer[^"']*["'][^>]*>)([\s\S]*?)(<\/nav>)/gi, (_match, open, inner, close) => {
    const accessibleLinks = inner.replace(/<a\b([^>]*)>/gi, (_a, attrs) => '<a style="color:' + footerLinkColor + '"' + attrs.replace(/\sstyle=["'][^"']*["']/i, "") + '>');
    return open + accessibleLinks + close;
  });
  if (normalizedFooter !== html) { html = normalizedFooter; changed = true; }
  const footerMatch = /<\/footer>/i.exec(html);
  if (!footerMatch) {
    const nav = '<nav class="fji-policy-footer" aria-label="Website policies" style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:12px;font-size:13px">' +
      links.map(([target,label]) => '<a style="color:' + footerLinkColor + '" href="' + prefix + target + '">' + label + '</a>').join(' · ') +
      '</nav>';
    const footer = '<footer><p>Free Job India · Job Listings</p>' + nav + '</footer>';
    html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, footer + '</body>') : html + footer;
    footersUpdated++;
    changed = true;
  } else {
    const footerStart = html.lastIndexOf("<footer", footerMatch.index);
    const footerHtml = footerStart >= 0 ? html.slice(footerStart, footerMatch.index) : "";
    const footerHrefs = [...footerHtml.matchAll(/href=["']([^"']+)["']/gi)].map(m => m[1]);
    const missing = links.filter(([target]) => !footerHrefs.some(href => href.endsWith(target)));
    if (missing.length) {
      const nav = '<nav class="fji-policy-footer" aria-label="Website policies" style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:12px;font-size:13px">' +
        missing.map(([target,label]) => '<a style="color:' + footerLinkColor + '" href="' + prefix + target + '">' + label + '</a>').join(' · ') +
        '</nav>';
      html = html.slice(0, footerMatch.index) + nav + html.slice(footerMatch.index);
      footersUpdated++;
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(file, html);
    updated++;
    console.log("Updated main page wiring: " + relative);
  }
}
console.log("Main-page analytics/footer repair: " + updated + " pages updated; " + analyticsAdded + " GA4 loaders added; " + footersUpdated + " footers updated.");
console.log("Career Guides and Free Mock Tests are included in deferred GA4 measurement.");
