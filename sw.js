/* GTD service worker — makes the app installable and fully usable offline.
 *
 * App shell (HTML, scripts, CDN React + icons) is precached on install and
 * served cache-first, the page included: a device runs one whole version until
 * the next one is completely here, never a new page with old scripts. */

const CACHE = "gtd-v72";

const SHELL = [
  "./",
  "core.js",
  "adapters.js",
  "workout.js",
  "feed.js",
  "app.js",
  "manifest.webmanifest",
  "static/icons/icon.svg",
  "static/icons/icon-192.png",
  "static/icons/icon-512.png",
  "static/icons/icon-maskable-512.png",
  "https://unpkg.com/react@18.3.1/umd/react.production.min.js",
  "https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js",
  "https://unpkg.com/@azure/msal-browser@2.38.4/lib/msal-browser.min.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // The app's own files: all of them, straight from the server (the browser may still hold the last
    // version's copies for ten minutes), or the install fails and the running version stays.
    // The CDN ones may fail: they never change, and the page fetches them itself.
    const own = SHELL.filter((u) => !u.startsWith("https:")), cdn = SHELL.filter((u) => u.startsWith("https:"));
    await Promise.all(own.map((u) => c.add(new Request(u, { cache: "reload" }))));
    // GitHub's servers don't all change at the same moment: the scripts must be this version's too.
    const app = await (await c.match("app.js")).text();
    if (!app.includes(`const APP_VERSION = "${CACHE.replace("gtd-", "")}"`)) throw new Error("app.js is from another version");
    await Promise.allSettled(cdn.map((u) => c.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const [win] = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    return win ? win.focus() : self.clients.openWindow("./");
  })());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Only the app's own files and its CDN are ever cached. Everything else (OneDrive, sign-in, Claude,
  // the feed, a calendar) goes straight to the network: a copy here would be stale, and personal.
  if (url.origin !== self.location.origin && url.origin !== "https://unpkg.com") return;
  // Same-origin unified server API calls (auth, state sync, training feed) must never be cached.
  if (url.pathname.startsWith("/api/")) return;

  if (req.mode === "navigate") {
    const home = new URL("./", self.location).pathname;
    if (url.pathname === home || url.pathname === home + "index.html")   // the page, from the same version as the scripts
      e.respondWith((async () => (await caches.match("./")) || fetch(req))());
    return;
  }

  // assets (icons, CDN libs): cache-first, then network (and cache the result)
  e.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && (res.ok || res.type === "opaque")) {
        const c = await caches.open(CACHE);
        c.put(req, res.clone());
      }
      return res;
    } catch {
      return cached || Response.error();
    }
  })());
});
