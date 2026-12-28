const cacheName="ams-patrol-"+"index-BJOG-4RG.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-T5ntPlOr.css","assets/patrol-CVtoKwAD.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CtnobN0e.css","assets/index-BJOG-4RG.js","assets/StagingWorkspace-DEyBG9hs.js","assets/Tracker-Da4nrjj9.js","assets/Patrol-BFU-Ry-q.js","assets/model-nl21-jah.js","assets/patrol-ZTVus5f5.js","assets/Internal-CM27icFv.js","assets/CloudPanel-DHNBqBzo.js","assets/storage-B7gwEOAY.js","assets/showcase-DTOBeISn.js","assets/report-lpeeCXC7.js","assets/exceljs.min-CdXKmuud.js","assets/demo-BClFQZX6.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-DYNrlYxU.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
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
