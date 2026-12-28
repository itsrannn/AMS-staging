const cacheName="ams-patrol-"+"index-8XWXCTiy.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-T5ntPlOr.css","assets/patrol-CLuXcEP3.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CtnobN0e.css","assets/index-8XWXCTiy.js","assets/StagingWorkspace-Ext_aU4Z.js","assets/Tracker-DlbjO4t4.js","assets/Patrol-DtdE8jUi.js","assets/model-SjidJvy-.js","assets/patrol-B518sPBG.js","assets/Internal-C8BM6O_8.js","assets/CloudPanel-DKF_jV3b.js","assets/storage-Cm80saWr.js","assets/showcase-QrIE-feK.js","assets/report-Bv1uMGI_.js","assets/exceljs.min-CQxZG2hu.js","assets/demo-DW9XHjZA.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-X4M7yZ_o.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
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
