const cacheName="ams-patrol-"+"index-DmVo630R.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-D4slCo2s.css","assets/patrol-CLuXcEP3.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CtnobN0e.css","assets/index-DmVo630R.js","assets/StagingWorkspace-Ckw-Y-nE.js","assets/Tracker-D0Phlnrf.js","assets/Patrol-hAk3tTZR.js","assets/patrol-B518sPBG.js","assets/Internal-DgijL1vQ.js","assets/CloudPanel-zHmeUarZ.js","assets/showcase-CT5Zswnq.js","assets/report-J3a5g0Eu.js","assets/exceljs.min-vpjVoEhD.js","assets/demo-CrADcICT.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-D1ywr6-2.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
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
