const C="takhmin-v7",F=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET")return;
e.respondWith((async()=>{const c=await caches.open(C);
const net=fetch(r).then(x=>{if(x&&x.ok&&new URL(r.url).origin==location.origin)c.put(r,x.clone());return x});net.catch(()=>{});
const cached=async()=>(await c.match(r,{ignoreSearch:true}))||(r.mode=="navigate"?await c.match("./index.html"):undefined);
try{return await Promise.race([net,new Promise((_,j)=>setTimeout(j,3000))])}catch(_){return(await cached())||net.catch(()=>Response.error())}})())});
