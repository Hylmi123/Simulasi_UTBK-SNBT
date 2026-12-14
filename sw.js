const CACHE_PREFIX = "utbk-snbt-pwa-";
const CACHE_NAME = `${CACHE_PREFIX}v1.4.0`;
const APP_SHELL = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./manifest.json",
  "./icons/utbk-192.svg",
  "./icons/utbk-512.svg",
  "./js/materi.js",
  "./js/soal-minggu1.js",
  "./js/minggu1/pu.js",
  "./js/minggu1/ppu.js",
  "./js/minggu1/pbm.js",
  "./js/minggu1/pk.js",
  "./js/minggu1/lbi.js",
  "./js/minggu1/lbe.js",
  "./js/minggu1/pm.js",
  "./js/soal-generator.js",
  "./js/soal-minggu2.js",
  "./js/soal-minggu3.js",
  "./js/soal-minggu4.js",
  "./js/scoring.js",
  "./js/api-client.js",
  "./js/errors.js",
  "./js/schema-validator.js",
  "./js/app.js",
  "./js/ui-exam.js",
  "./js/ui-duel.js"
];
const EXTERNAL_SHELL = ["https://cdn.tailwindcss.com/"];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);

    await Promise.all(EXTERNAL_SHELL.map(async (url) => {
      try {
        const request = new Request(url, { mode: "no-cors" });
        const response = await fetch(request, { signal: AbortSignal.timeout(8000) });
        if (response.ok || response.type === "opaque") {
          await cache.put(request, response);
        } else {
          console.warn(`Offline cache skipped an unavailable external asset: ${url}`);
        }
      } catch (error) {
        console.warn(`Offline cache could not fetch an external asset (${url}):`, error);
      }
    }));

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    const hasOutdatedAppCache = cacheNames.some((name) =>
      name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME
    );
    await Promise.all(cacheNames
      .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();

    if (hasOutdatedAppCache) {
      const windows = await self.clients.matchAll({ type: "window" });
      windows.forEach((client) => {
        client.navigate(client.url).catch((error) => {
          console.warn("Updated app could not reload an open page:", error);
        });
      });
    }
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    if (url.href !== EXTERNAL_SHELL[0]) return;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) {
        fetch(request).then((response) => {
          if (response.ok || response.type === "opaque") return cache.put(request, response);
          return undefined;
        }).catch((error) => console.warn("Offline asset refresh skipped:", error));
        return cached;
      }
      const response = await fetch(request);
      if (response.ok || response.type === "opaque") await cache.put(request, response.clone());
      return response;
    })());
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request) || await cache.match("./index.html");
      if (cached) return cached;

      const response = await fetch(request);
      if (response.ok) {
        await cache.put("./index.html", response.clone());
      }
      return response;
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
