const C='calm-v1',F=['./','index.html','manifest.json','icon.png','scan5.mp3','scan10.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith((async()=>{
const r=e.request,hit=await caches.match(r.url,{ignoreSearch:true});
if(!hit)return fetch(r);
const m=/bytes=(\d+)-(\d*)/.exec(r.headers.get('range')||'');
if(!m)return hit;
const b=await hit.arrayBuffer(),s=+m[1],end=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
return new Response(b.slice(s,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${s}-${end}/${b.byteLength}`,'Content-Length':end-s+1}})})()));
