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
  // Network first so users always get the latest version.
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
