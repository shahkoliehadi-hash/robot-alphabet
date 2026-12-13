const CACHE_NAME = "robot-alphabet-v7";
const FILES = ["./","./index.html","./manifest.webmanifest","./icon.svg","./alphabet-song.mp3",...Array.from({length:33},(_,i)=>i+1).filter(n=>n!==2).map(n=>"./l"+String(n).padStart(2,"0")+".mp3")];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE_NAME).map(x => caches.delete(x))))); self.clients.claim(); });
// اول از اینترنت می‌گیرد (تا نسخه‌ی جدید زود برسد)، اگر نبود از حافظه آفلاین
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE_NAME).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(m => m || caches.match("./index.html"))));
});
