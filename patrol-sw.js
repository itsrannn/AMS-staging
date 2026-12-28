const cacheName="ams-patrol-"+"index-Bj8I3wd6.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-D4slCo2s.css","assets/patrol-CFt5Dmdw.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CtnobN0e.css","assets/index-Bj8I3wd6.js","assets/StagingWorkspace-DEcO3x7p.js","assets/Tracker-By62I-R2.js","assets/Patrol-CbeW1A1c.js","assets/patrol-BtV8K7UK.js","assets/Internal-BJ_3TnHb.js","assets/CloudPanel-DhzZo_NT.js","assets/showcase-DH22Om7R.js","assets/report-Cj-nw1hz.js","assets/exceljs.min-D0SpaaDn.js","assets/demo-e5wGQOL4.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-BdBR72dS.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll([shell,...files].map(url=>new Request(url,{cache:"reload"})))
})()))
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith("ams-patrol-")&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener("fetch",event=>{
 const req=event.request
 if(req.method!=="GET")return
 if(req.mode==="navigate"&&new URL(req.url).pathname===new URL(shell).pathname){
  event.respondWith(fetch(req).catch(async()=>await (await caches.open(cacheName)).match(shell)||Response.error()))
 }else if(files.has(req.url)){
  event.respondWith((async()=>await (await caches.open(cacheName)).match(req.url)||fetch(req))())
 }
})
