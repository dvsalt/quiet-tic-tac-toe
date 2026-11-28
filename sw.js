// Offline support: pages are fetched fresh when online, everything falls back to the cache.
const CACHE = "qttt-v1";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const sameOrigin = new URL(e.request.url).origin === self.location.origin;
  const save = (res) => {
    if (res && (res.ok || res.type === "opaque")) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
    }
    return res;
  };
  if (sameOrigin) {
    // network first, so a new version shows up as soon as you are online
    e.respondWith(fetch(e.request).then(save).catch(() => caches.match(e.request).then((r) => r || caches.match("index.html"))));
  } else {
    // fonts: cache first
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(save)));
  }
});
