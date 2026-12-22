/* Network first, then cache, so a later lesson file arrives and the last copy still opens offline. */
const CACHE = "jp-hausaufgaben-v6";
const ASSETS = [
  "./",
  "./index.html",
  "./css/app.css",
  "./js/engine.js",
  "./js/content-rules.js",
  "./js/review.js",
  "./js/storage.js",
  "./js/sync-merge.js",
  "./js/firebase-sync.js",
  "./js/app.js",
  "./data/lessons.js",
  "./manifest.webmanifest",
  "./favicon.svg",
];

function isFirebaseRequest(url) {
  const host = url.hostname || "";
  return (
    host === "www.gstatic.com" ||
    host.endsWith(".gstatic.com") ||
    host === "www.googleapis.com" ||
    host.endsWith(".googleapis.com") ||
    host.endsWith(".firebaseapp.com") ||
    host.endsWith(".firebaseio.com") ||
    host.endsWith(".firebasestorage.app") ||
    host.indexOf("firebase") !== -1 ||
    host.indexOf("firestore") !== -1
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.indexOf("jp-hausaufgaben-") === 0 && key !== CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (isFirebaseRequest(url)) return;
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
  );
});
