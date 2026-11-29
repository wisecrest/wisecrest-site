// BB Admin service worker: shows a notification when new drafts are ready.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  event.waitUntil((async () => {
    let n = 0;
    try {
      const r = await fetch("/api/admin/push/summary", { cache: "no-store" });
      n = (await r.json()).pending || 0;
    } catch (e) {}
    const body = n === 1 ? "1 new post is ready to review." : n > 1 ? n + " posts are ready to review." : "New posts are ready to review.";
    try { if (self.navigator.setAppBadge) await self.navigator.setAppBadge(n || 1); } catch (e) {}
    await self.registration.showNotification("BB Admin", {
      body,
      icon: "/admin/icon-192.png",
      badge: "/admin/icon-192.png",
      tag: "bb-new-posts",
      renotify: true,
      data: { url: "/admin/" },
    });
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) {
      if (c.url.includes("/admin/")) { await c.focus(); c.postMessage("refresh"); return; }
    }
    await self.clients.openWindow("/admin/");
  })());
});
