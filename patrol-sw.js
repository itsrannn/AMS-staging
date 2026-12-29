const prefix="ams-patrol-"+self.registration.scope+"-"
const cacheName=prefix+"index-C40-MGpj.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-CT59XimV.css","assets/Tracker-DlyC3Ln5.css","assets/patrol-CVtoKwAD.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CGnAg0B9.css","assets/index-C40-MGpj.js","assets/StagingWorkspace-B1CfBbhX.js","assets/Tracker-BGlkqpaf.js","assets/Patrol-DyL-sy3R.js","assets/chevron-right-Bv7j_B2T.js","assets/patrol-ZTVus5f5.js","assets/Internal-C8qhxSnT.js","assets/CloudPanel-Cmy6DwVm.js","assets/storage-CgxHO2Nc.js","assets/model-xjbVB7O4.js","assets/showcase-BrpbMEIh.js","assets/report-UxosViwJ.js","assets/exceljs.min-CEPIomDy.js","assets/demo-qBuWdQWy.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-DqzH2Yxp.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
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
