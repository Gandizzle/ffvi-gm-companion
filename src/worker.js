// Install the complete build atomically. Wait until old tabs close or the GM opts in.
const prefix = "ffvi-shell-";
const key = prefix + version;
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(key)
      .then((cache) =>
        cache.addAll(
          files.map(
            (path) =>
              new Request(new URL(path, self.registration.scope), {
                cache: "reload",
              }),
          ),
        ),
      ),
  ),
);
self.addEventListener("message", (event) => {
  if (event.data === "activate") self.skipWaiting();
});
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const old of await caches.keys())
        if (old.startsWith(prefix) && old !== key) await caches.delete(old);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (
    request.method !== "GET" ||
    !request.url.startsWith(self.registration.scope)
  )
    return;
  // This cache contains only our static build. Preloads can differ in Origin from module requests.
  event.respondWith(
    caches
      .open(key)
      .then(
        async (cache) =>
          (await cache.match(
            request.mode === "navigate" ? "index.html" : request,
            { ignoreVary: true },
          )) || fetch(request),
      ),
  );
});
