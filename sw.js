const CACHE_NAME = "load-trim-offline-v1.1.10-fix1";
const APP_CACHE_PREFIX = "load-trim-offline-";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./version.json"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(APP_CACHE_PREFIX) && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestURL = new URL(request.url);
  const scopeURL = new URL(self.registration.scope);
  if (requestURL.origin !== scopeURL.origin || !requestURL.pathname.startsWith(scopeURL.pathname)) return;

  // Always check version.json against the server while online. Fall back to
  // the version file saved in this release's cache when offline.
  if (requestURL.pathname.endsWith("/version.json")) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response.ok) await cache.put("./version.json", response.clone());
        return response;
      } catch (error) {
        return (await cache.match("./version.json")) || Response.error();
      }
    })());
    return;
  }

  // HTML is network-first so an installed home-screen app gets the newly
  // deployed page when online, while retaining a reliable offline fallback.
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response.ok) {
          await cache.put("./index.html", response.clone());
          return response;
        }
        throw new Error(`Navigation request failed: ${response.status}`);
      } catch (error) {
        return (await cache.match("./index.html")) ||
          (await cache.match("./")) || Response.error();
      }
    })());
    return;
  }

  // Other same-origin assets use this release's cache only (never a cache
  // belonging to an older release), then fall back to the network.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
