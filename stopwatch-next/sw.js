const CACHE_PREFIX = `stopwatch:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}1.2.0.1`;

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key)),
      );

      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;
  if (!request.url.startsWith(self.registration.scope)) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, copy);
          });
        }
        return response;
      })
      .catch(async () => {
        return (
          (await caches.match(request, { cacheName: CACHE_NAME })) ||
          (request.mode === "navigate"
            ? await caches.match(self.registration.scope, {
                cacheName: CACHE_NAME,
              })
            : Response.error())
        );
      }),
  );
});
