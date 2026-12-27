const C='qivo-5258369817',F=["./", "manifest.webmanifest", "fonts/fonts.css", "fonts/golos-text-cyrillic-ext-wght-normal.woff2", "fonts/golos-text-cyrillic-wght-normal.woff2", "fonts/golos-text-latin-ext-wght-normal.woff2", "fonts/golos-text-latin-wght-normal.woff2", "icons/icon-192.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qivo-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate')return e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',y)))}return x}).catch(()=>caches.match('./')));
  e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
