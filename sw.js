const V='balitung-v5', CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url);
  if(u.origin===location.origin){ // halaman sendiri: cache dulu, perbarui di latar belakang
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>{ const net=fetch(r).then(x=>{ if(x.ok) caches.open(V).then(ch=>ch.put(r,x.clone())); return x; }).catch(()=>c); return c||net; })); return; }
  // Twemoji & font Google: simpan saat pertama kali online, dipakai saat offline
  if(/jsdelivr|googleapis|gstatic/.test(u.host)){
    e.respondWith(caches.match(r).then(c=>c||fetch(r).then(x=>{ if(x.ok||x.type==='opaque') caches.open(V).then(ch=>ch.put(r,x.clone())); return x; })));
  }
});
