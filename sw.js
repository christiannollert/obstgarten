// Automatisch erzeugt von tools/build.mjs – nicht von Hand ändern.
const CACHE="obstgarten-427b04fb64";
const ASSETS=["./","bildnachweis.html","datenschutz.html","fonts/Alegreya-latin-500.woff2","fonts/Alegreya-latin-ext-500.woff2","fonts/AlegreyaSans-latin-400.woff2","fonts/AlegreyaSans-latin-500.woff2","fonts/AlegreyaSans-latin-700.woff2","fonts/AlegreyaSans-latin-ext-400.woff2","fonts/AlegreyaSans-latin-ext-500.woff2","fonts/AlegreyaSans-latin-ext-700.woff2","fonts/fonts.css","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","icons/maskable-512.png","img/apfel.jpg","img/aprikose.jpg","img/birne.jpg","img/brombeere.jpg","img/erdbeere.jpg","img/hasel.jpg","img/heidel.jpg","img/himbeere.jpg","img/kiwi.jpg","img/kiwibeere.jpg","img/mirabelle.jpg","img/pfirsich.jpg","img/quitte.jpg","img/reneklode.jpg","img/rjoh.jpg","img/sauerkirsche.jpg","img/sjoh.jpg","img/stachel.jpg","img/suesskirsche.jpg","img/traube.jpg","img/walnuss.jpg","img/zwetschge.jpg","impressum.html","index.html","legal.css","manifest.webmanifest","quellen.html"];
// cache:"reload": am Browser-Zwischenspeicher vorbei, sonst landet bei kurz aufeinander folgenden Versionen die alte Seite im neuen Speicher
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("obstgarten-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return; // Online-Ortssuche geht direkt ins Netz
  // Nur Dateien dieser App: Saisonobst auf derselben Domain hat einen eigenen Service Worker
  if(!new URL(r.url).pathname.startsWith(new URL("./",self.registration.scope).pathname))return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).catch(()=>r.mode==="navigate"?caches.match("index.html"):Response.error())));
});
