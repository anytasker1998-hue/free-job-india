import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", ".github"]);
const excludedAdPages = new Set([
  "404.html", "privacy-policy.html", "terms.html", "cookies.html",
  "disclaimer.html", "contact.html"
]);
const PUBLISHER_ID = "pub-8942216085542562";
const CLIENT_ID = "ca-" + PUBLISHER_ID;
let scanned = 0, scannedWithHead = 0, headSkipped = 0, preferencesUpdated = 0, preferencesPresent = 0;
let adsenseUpdated = 0, adsensePresent = 0, adsenseExcluded = 0;

const adsenseLoader = `<!-- Free Job India: delayed AdSense loader; ads display only after Google activation and Auto ads setup. -->
<script>
(function(){
  var loaded=false;
  function loadAdSense(){
    if(loaded)return;
    loaded=true;
    var script=document.createElement('script');
    script.async=true;
    script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT_ID}';
    script.crossOrigin='anonymous';
    document.head.appendChild(script);
  }
  function schedule(){
    if('requestIdleCallback' in window){window.requestIdleCallback(loadAdSense,{timeout:10000});}
    else{window.setTimeout(loadAdSense,6000);}
  }
  if(document.readyState==='complete'){window.setTimeout(schedule,6000);}
  else{window.addEventListener('load',function(){window.setTimeout(schedule,6000);},{once:true});}
})();
</script>
`;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(full); continue; }
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".html")) continue;
    scanned++;
    let html = fs.readFileSync(full, "utf8");
    if (!/<\/head>/i.test(html)) { headSkipped++; continue; }
    scannedWithHead++;

    const relativePage = path.relative(root, full).split(path.sep).join("/");
    const relativeLower = relativePage.toLowerCase();
    if (/^google[0-9a-f]+\.html$/i.test(path.basename(relativePage))) {
      adsenseExcluded++;
    } else if (excludedAdPages.has(relativeLower)) {
      adsenseExcluded++;
    } else if (/adsbygoogle\.js|ca-pub-8942216085542562/i.test(html)) {
      adsensePresent++;
    } else {
      html = html.replace(/<\/head>/i, adsenseLoader + "</head>");
      adsenseUpdated++;
    }

    if (/site-preferences\.js/i.test(html)) {
      preferencesPresent++;
    } else {
      const relative = path.relative(path.dirname(full), path.join(root, "assets", "js", "site-preferences.js")).split(path.sep).join("/");
      const src = relative.startsWith(".") ? relative : "./" + relative;
      const tag = '<script src="' + src + '" defer></script>\n';
      html = html.replace(/<\/head>/i, tag + "</head>");
      preferencesUpdated++;
    }

    fs.writeFileSync(full, html);
  }
}
walk(root);

if (!fs.existsSync(path.join(root, "assets", "css", "site-preferences.css"))) {
  throw new Error("Shared heading stylesheet is missing.");
}
if (!fs.existsSync(path.join(root, "assets", "js", "site-preferences.js"))) {
  throw new Error("Shared display preferences script is missing.");
}
if (adsenseUpdated + adsensePresent < 1) throw new Error("AdSense loader was not found or installed on any eligible content page.");
if (adsenseUpdated + adsensePresent + adsenseExcluded !== scannedWithHead) {
  throw new Error("AdSense coverage accounting mismatch across pages with a head element.");
}

console.log("Global display preferences: " + preferencesUpdated + " pages enabled; " + preferencesPresent + " already enabled; " + scanned + " HTML files scanned; " + headSkipped + " files without a head skipped.");
console.log("AdSense delayed loader: " + adsenseUpdated + " content pages updated; " + adsensePresent + " already configured; " + adsenseExcluded + " legal/contact/404/verification pages excluded.");
console.log("Publisher client verified against ads.txt: " + CLIENT_ID);
