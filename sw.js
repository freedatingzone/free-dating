// DatingSpark service worker: private push alerts.
// Only a ring/vibration and a minimal bell — never the message,
// never the sender, never where it came from.
self.addEventListener("push", (event) => {
  event.waitUntil(
    self.registration.showNotification("🔔", {
      body: "",
      tag: "datingspark-alert",
      renotify: true,
      silent: false,
      vibrate: [250, 120, 250],
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) return client.focus();
      }
      return clients.openWindow("./");
    })
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.open("datingspark-v2").then(async (cache) => {
      const cached = await cache.match(event.request);
      const network = fetch(event.request).then((res) => {
        if (res && res.ok && new URL(event.request.url).origin === location.origin) cache.put(event.request, res.clone());
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
