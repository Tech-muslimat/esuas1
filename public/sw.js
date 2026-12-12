const CACHE_NAME = "eswas-pwa-v7";
const PRECACHE_URLS = [
  "/",
  "/recipes",
  "/login",
  "/register",
  "/dashboard",
  "/learning-path",
  "/ai-tutor",
  "/help-support",
  "/rights-laws",
  "/parent-educator",
  "/settings",
  "/accessibility",
  "/admin",
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon.svg",
  "/images/recipes/injera-platter.jpg",
  "/images/recipes/shiro-stew.jpg",
  "/images/recipes/misir-wot.jpg",
  "/images/recipes/besso-breakfast.svg",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(PRECACHE_URLS.map((url) => cache.add(url)))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Never cache dynamic API endpoints (Hasab AI STT/TTS/Translate/Chat)
  if (url.pathname.startsWith("/api/")) return;

  // Network-first for page navigations so HTML stays fresh while offline fallback works
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(event.request);
          return cached || (await caches.match("/")) || Response.error();
        })
    );
    return;
  }

  // Network-first with cache fallback for static JS/CSS/images/icons
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
