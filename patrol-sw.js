const prefix="ams-patrol-"+self.registration.scope+"-"
const cacheName=prefix+"index-NyKt2x_X.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-CT59XimV.css","assets/Tracker-DlyC3Ln5.css","assets/patrol-CVtoKwAD.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CGnAg0B9.css","assets/index-NyKt2x_X.js","assets/StagingWorkspace-CdIn6J3j.js","assets/Tracker-Bo8qlbNx.js","assets/Patrol-Rjj2k5Oy.js","assets/chevron-right-DtwtjbeZ.js","assets/patrol-ZTVus5f5.js","assets/Internal-D4_yLYwd.js","assets/CloudPanel-CX7MNzjj.js","assets/storage-DozHADo8.js","assets/model-xjbVB7O4.js","assets/showcase-D1SrbOcr.js","assets/report-yNixbiOB.js","assets/exceljs.min-CwpyP7Oz.js","assets/demo-COoAQBJR.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-B_56o1Z8.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll([shell,...files].map(url=>new Request(url,{cache:"reload"})))
})()))
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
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
