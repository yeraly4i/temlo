// При каждом изменении сайта увеличьте номер версии, иначе у людей останется старая
const C = 'temlo-2',
  F = [
    './',
    'style.css',
    'manifest.webmanifest',
    'fonts/fonts.css',
    'js/storage.js',
    'js/steps.js',
    'js/i18n.js',
    'js/places.js',
    'js/app.js',
    'fonts/golos-text-cyrillic-ext-wght-normal.woff2',
    'fonts/golos-text-cyrillic-wght-normal.woff2',
    'fonts/golos-text-latin-ext-wght-normal.woff2',
    'fonts/golos-text-latin-wght-normal.woff2',
    'icons/icon-192.png',
  ];
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(C)
      .then((c) => c.addAll(F.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((k) => Promise.all(k.filter((x) => /^(temlo|qivo)-/.test(x) && x !== C).map((x) => caches.delete(x))))
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // сначала сеть, чтобы файлы всегда были одной версии; без интернета берём сохранённые
  e.respondWith(
    fetch(r)
      .then((x) => {
        if (x.ok) {
          const y = x.clone();
          e.waitUntil(caches.open(C).then((c) => c.put(r.mode === 'navigate' ? './' : r, y)));
        }
        return x;
      })
      .catch(() => caches.match(r.mode === 'navigate' ? './' : r)),
  );
});
