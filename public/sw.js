// la versione nuova sostituisce subito la vecchia
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("push", (e) => {
  const { titolo, testo, url } = e.data.json();
  e.waitUntil(Promise.all([
    self.registration.showNotification(titolo, { body: testo, icon: "/icona-192.png", data: url }),
    // le pagine aperte si aggiornano da sole
    self.clients.matchAll({ type: "window" }).then((finestre) => finestre.forEach((f) => f.postMessage("aggiorna"))),
  ]));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow(e.notification.data));
});
