// Dartduellen. © 2026 Crister Forslund · dartduellen.se. Alla rättigheter förbehållna.
// Service worker: byt VERSION vid varje uppdatering så hämtar enheterna den nya versionen.
const VERSION='dartduellen-2026-12-03.12';
const FILES=[
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./logo.png",
 "./vendor/qrcode.js",
 "./vendor/jsQR.js",
 "./vendor/jspdf.umd.min.js",
 "./fonts/BarlowCondensed-79f19b.woff2",
 "./fonts/BarlowCondensed-b57619.woff2",
 "./fonts/BarlowCondensed-f60870.woff2",
 "./fonts/Inter-567244.woff2",
 "./fonts/fonts.css",
 "./icons/apple-touch-icon.png",
 "./icons/favicon-32.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/icon-maskable-512.png"
];
// cache:'reload' hämtar varje fil från servern, så att webbläsarens egen cache inte ger gamla filer till en ny version.
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==self.location.origin)return;
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).catch(()=>req.mode==='navigate'?caches.match('./index.html'):undefined)));
});
