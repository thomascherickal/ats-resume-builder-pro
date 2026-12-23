/* Offline support for ATS Resume Builder Pro: the app shell is cached on install, pages load network-first, assets stale-while-revalidate. */
const CACHE = 'ats-resume-v3';
const SHELL = ["./", "index.html", "manifest.webmanifest", "pwa-register.js", "js/score/report.js", "js/engine/base.js", "js/engine/tech-keywords.js", "js/engine/jd-stopwords.js", "js/engine/verbs.js", "js/engine/contact.js", "js/engine/metrics.js", "js/engine/skills.js", "js/engine/hygiene.js", "js/engine/jd.js", "js/engine/keywords.js", "js/score/internship.js", "js/score/fresher-parts.js", "js/score/fresher.js", "js/score/professional.js", "js/score/exec-keywords.js", "js/score/exec-parts.js", "js/score/executive.js", "js/resume/helpers.js", "js/resume/contact.js", "js/resume/sections.js", "js/resume/entries.js", "js/resume/doc.js", "js/resume/build-student.js", "js/resume/build-senior.js", "js/resume/build.js", "js/app/pdf-styles.js", "js/app/pdf-export.js", "js/app/state.js", "js/app/fields.js", "js/app/form.js", "js/app/collect.js", "js/app/entry-specs.js", "js/app/entries.js", "js/app/storage.js", "js/app/files.js", "js/app/tabs.js", "js/app/reset.js", "js/app/preview.js", "js/app/ats-breakdown.js", "js/app/ats-view.js", "js/app/actions.js", "js/app/init.js", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"];
const STATIC_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'cdn.tailwindcss.com', 'unpkg.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

/** Fresh page when online; the cached page, or the cached app shell, when offline. */
async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch {
    return (await cache.match(request)) || (await cache.match('./index.html')) || Response.error();
  }
}

/** Cached copy at once, refreshed in the background for next time. */
async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  const fresh = fetch(request)
    .then(async (response) => {
      if (response.ok || response.type === 'opaque') await cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached || Response.error());
  return cached || fresh;
}

/** Only same-origin files and well-known static CDNs are cached; API calls always go to the network. */
function strategyFor(request, origin) {
  if (request.method !== 'GET') return null;
  if (request.mode === 'navigate') return networkFirst;
  const url = new URL(request.url);
  return url.origin === origin || STATIC_HOSTS.includes(url.hostname) ? staleWhileRevalidate : null;
}

self.addEventListener('fetch', (event) => {
  const strategy = strategyFor(event.request, self.location.origin);
  if (strategy) event.respondWith(strategy(event.request));
});
