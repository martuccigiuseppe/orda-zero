const C='ordazero-57ab570d',F=['./','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ordazero-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* prima la copia salvata: la rete serve solo per il primo avvio e gli aggiornamenti */
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith((e.request.mode=='navigate'?caches.match('./'):caches.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
