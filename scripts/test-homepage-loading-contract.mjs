import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

function requireMatch(pattern, message) {
  assert.match(html, pattern, message);
}

// Keep the fast first paint path intact: the static approved-jobs snapshot
// must be rendered before the optional Worker refresh is scheduled.
requireMatch(/function applyStaticLatestJobs\(payload\)/, 'Static approved-jobs bootstrap function is missing.');
requireMatch(/window\.__fjiStaticJobsCache\s*=\s*cache/, 'Static jobs cache is not populated.');
requireMatch(/window\.addEventListener\('fji-static-jobs-ready'/, 'Static jobs ready event listener is missing.');
requireMatch(/if\(window\.__fjiStaticJobsBootstrap\)\s*\{\s*applyStaticLatestJobs\(window\.__fjiStaticJobsBootstrap\)/, 'Existing static snapshot is not applied immediately when already available.');

// The network refresh must remain background/idle work and retain a fallback
// for browsers without requestIdleCallback.
requireMatch(/function schedulePublicApprovedJobsRefresh\(\)/, 'Background jobs refresh scheduler is missing.');
requireMatch(/window\.setTimeout\(\(\)=>\{[\s\S]*?window\.requestIdleCallback\(run,\{timeout:30000\}\)[\s\S]*?\},30000\)/, 'Large Worker refresh must wait at least 30 seconds and then use an idle browser slot.');
requireMatch(/window\.setTimeout\(run,10000\)/, 'Delayed Worker refresh fallback timer is missing.');
requireMatch(/if\(publicJobsRefreshPromise\)return publicJobsRefreshPromise/, 'Concurrent public jobs refreshes are not deduplicated.');

// Load the large mock-test/resource engine only when a visitor opens a free resource.
assert.ok(!html.includes('<script src="assets/js/main.js" defer></script>'), 'Resource engine must not run on the initial homepage.');
assert.ok(!html.includes('rel="preload" as="script" href="assets/js/main.js"'), 'Resource engine must not be preloaded on the homepage.');
requireMatch(/function fjiEnsureMainJs\(\)[\s\S]*?script\.src='assets\/js\/main\.js'[\s\S]*?await fjiEnsureMainJs\(\)/, 'Free resources must load the engine on first use.');
// Guardrails for the coupled admin/security module: performance work must not
// silently remove authentication, App Check, or the admin-only pending read.
requireMatch(/initializeAppCheck\(app,\{provider:new ReCaptchaEnterpriseProvider\(/, 'Firebase App Check initialization is missing.');
requireMatch(/getToken\(ensureAppCheck\(\)\)/, 'App Check token retrieval for protected requests is missing.');
requireMatch(/getAuth\(app\)/, 'Firebase Authentication initialization is missing.');
requireMatch(/signInWithEmailAndPassword\(auth,/, 'Admin sign-in handler is missing.');
requireMatch(/user\.uid!==ADMIN_UID/, 'Admin UID authorization check for pending jobs is missing.');
requireMatch(/pendingJobs\.json\?auth=/, 'Authenticated pending-jobs REST read is missing.');
requireMatch(/function initAdminTools\(\)[\s\S]*?adminToolsInitialized=true[\s\S]*?startAdminAuthObserver = function\(/, 'Admin-only event handlers must be initialized lazily when the Admin page is opened.');
requireMatch(/if\(name==='admin'\)\{[\s\S]*?initAdminTools\(\);[\s\S]*?ensureFirebase\(\)\.then\(startAdminAuthObserver\)/, 'Opening Admin must initialize its controls before starting the authenticated observer.');
requireMatch(/let pendingListenerStarted=false;[\s\S]*?document\.addEventListener\('fji-language-change',[\s\S]*?if\(pendingListenerStarted\)renderPending/, 'Admin Pending translations must be refreshed from within the lazy Admin initializer.');
assert.ok(!html.slice(html.lastIndexOf("document.addEventListener('fji-language-change'"), html.indexOf('</script>',html.lastIndexOf("document.addEventListener('fji-language-change'"))).includes('pendingListenerStarted'), 'The public language-change handler must not reference Admin-only state.');

// AdSense stays enabled but starts well after the initial render on mobile.
assert.ok(html.includes('window.requestIdleCallback(loadAdSense, { timeout: 10000 })'), 'AdSense must wait for browser idle after its delayed start.');
assert.ok(html.includes('window.setTimeout(scheduleAdSense, 6000)'), 'AdSense must remain delayed after page load.');

 
// Preserve the original brand asset and apply saved display preferences before
// first paint, including dark mode and eye-care mode on homepage and job pages.
const preferences = readFileSync(new URL('../assets/js/site-preferences.js', import.meta.url), 'utf8');
requireMatch(/<link rel="preload" as="image" href="assets\/free-job-india-logo\.svg" fetchpriority="high">/, 'Original Free Job India logo must remain prioritized.');
requireMatch(/<script src="assets\/js\/site-preferences\.js"><\/script>/, 'Shared display preferences must load in the document head.');
assert.match(preferences, /const modes=\['light','dark','eye'\]/, 'Light, dark and eye-care display modes must remain available.');
assert.match(preferences, /applyMode\(readMode\(\),false\)/, 'Saved display mode must be restored before DOMContentLoaded.');
assert.match(preferences, /root\.classList\.toggle\('theme-dark',mode==='dark'\)/, 'Dark mode class must remain applied.');
assert.match(preferences, /root\.classList\.toggle\('eye-protection',mode==='eye'\)/, 'Eye-care overlay class must remain applied.');
assert.match(preferences, /aria-pressed/, 'Display controls must expose their active state accessibly.');


console.log('PASS homepage loading contract: static jobs first, idle Worker refresh, deduplicated refresh, Firebase Auth and App Check guardrails.');


// Keep the large Hindi/English dictionary out of the parser-blocking path.
// Saved English loads it after first paint; explicit choices load it immediately.
assert.ok(!html.includes('const translations = {'), 'Large translation dictionaries must not execute inline in the homepage.');
requireMatch(/function loadHomeTranslations\(\)[\s\S]*?assets\/js\/home-translations\.js[\s\S]*?script\.onerror/, 'Shared language bundle loader and retryable failure handling are missing.');
requireMatch(/function setLanguage\(lang\)[\s\S]*?if\(initialLanguageSetup\)[\s\S]*?setTimeout\(loadHomeTranslations,5000\)[\s\S]*?addEventListener\('load',loadAfterFirstPaint[\s\S]*?loadHomeTranslations\(\)/, 'Saved English must delay the shared dictionary until after the first-load interaction window while explicit language choices still load it immediately.');
requireMatch(/setLanguage\(savedLanguage\)/, 'Initial language setup must be distinguished from an explicit language selection.');
assert.equal((html.match(/closest\('#langEn,#langHi'\)/g)||[]).length,1,'Language buttons must have exactly one delegated click handler to avoid duplicate full-page translations.');
requireMatch(/catch\(workerError\)[\s\S]*?__fjiStaticJobsCache[\s\S]*?renderPagedJobs\(livePageItems\)[\s\S]*?Retry loading jobs/, 'A transient live-jobs Worker failure must preserve cached static jobs and offer retry.');
const homeTranslations = readFileSync(new URL('../assets/js/home-translations.js', import.meta.url), 'utf8');
assert.match(homeTranslations, /window\.setLanguage=applyLanguageNow/, 'Lazy translation engine must expose the language handler.');
assert.match(homeTranslations, /window\.__fjiTranslationsReady=true/, 'Lazy translation engine readiness flag is missing.');
assert.match(homeTranslations, /languageObserver\.observe\(document\.body/, 'Dynamic job-card translation observer must remain enabled.');

 
// Homepage job cards must be appended in small animation-frame batches so
// rendering the first page does not monopolize the mobile main thread.
assert.ok(html.includes('const end=Math.min(index+2,visible.length);') && html.includes('requestAnimationFrame(appendNextJobBatch)'), 'Homepage job cards must render in small animation-frame batches.');
requireMatch(/window\.__fjiJobRenderToken/, 'A newer page render must cancel stale queued card batches.');

// If the small first-page feed fails, load the validated full static snapshot immediately.
requireMatch(/async function loadStaticJobsBootstrap\(\)[\s\S]*?latest-jobs\.json[\s\S]*?approved-jobs-snapshot\.json[\s\S]*?generatedAt[\s\S]*?fji-static-jobs-ready/, 'The homepage must fall back to the full generated jobs snapshot when latest-jobs.json fails.');
