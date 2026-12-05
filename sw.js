// שומר את קבצי האפליקציה כדי שתיפתח מהר וגם בלי אינטרנט (חוץ מבדיקת הכתיבה החופשית)
const CACHE = 'kotvim-v5';
const FILES = ['./', './index.html', './css/style.css', './js/engine.js', './js/data-en.js', './js/phonics-en.js', './js/board-en.js', './js/zero-en.js', './js/data-es.js', './js/data-fr.js', './js/store.js', './js/app.js',
  './manifest.json', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// קודם רשת (כדי לקבל עדכונים), ואם אין אינטרנט, מהמטמון
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
