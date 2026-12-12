// Service worker: deixa o app instalável e guarda a página para abrir mais rápido.
// Os dados do GBIF e os mapas externos sempre vêm direto da rede.
const VERSAO = "araras-v1";
const ARQUIVOS = [
  "./",
  "index.html",
  "css/style.css",
  "js/config.js",
  "js/especies.js",
  "js/gbif.js",
  "js/app.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", evento => {
  evento.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", evento => {
  evento.waitUntil(
    caches.keys()
      .then(chaves => Promise.all(chaves.filter(k => k !== VERSAO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", evento => {
  const url = new URL(evento.request.url);
  if (evento.request.method !== "GET" || url.origin !== self.location.origin) return;

  // Rede primeiro; se estiver offline, usa a cópia guardada.
  evento.respondWith(
    fetch(evento.request)
      .then(resposta => {
        const copia = resposta.clone();
        caches.open(VERSAO).then(c => c.put(evento.request, copia));
        return resposta;
      })
      .catch(() => caches.match(evento.request).then(r => r || caches.match("index.html")))
  );
});
