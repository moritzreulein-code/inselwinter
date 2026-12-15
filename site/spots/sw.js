// Offline: App-Dateien netz-zuerst, angesehene Kartenkacheln aus dem Speicher.
const A='spots-app-6',T='spots-tiles-1',F=['./','index.html','leaflet.js','leaflet.css','data.js','islands.js','engine.js','light.js','app.js','icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(A).then(c=>c.addAll(F.map(x=>new Request(x,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('spots-')&&x!==A&&x!==T).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/tile\.(openstreetmap|opentopomap)\.org$/.test(u.hostname))e.respondWith(caches.open(T).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok||r.type==='opaque'){c.put(e.request,r.clone()).then(async()=>{const k=await c.keys();if(k.length>1200)await c.delete(k[0])}).catch(()=>{})}return r}));
  else if(u.origin===location.origin)e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(A).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
