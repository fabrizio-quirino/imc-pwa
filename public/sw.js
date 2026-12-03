/**
 * Service worker: fica entre o app e a rede, como no diagrama de PWA da aula.
 * VERSAO e ARQUIVOS são preenchidos no build (ver vite.config.js).
 */
const VERSAO = '__VERSAO__';
const ARQUIVOS = /* __ARQUIVOS__ */ [];
const CACHE = `faixa-${VERSAO}`;

// 1. Instalação: guarda todos os arquivos do app antes de ele ficar ativo.
self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ARQUIVOS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

// 2. Ativação: apaga os caches de versões anteriores e assume as abas abertas.
self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(
        nomes.filter((n) => n.startsWith('faixa-') && n !== CACHE).map((n) => caches.delete(n)),
      ))
      .then(() => self.clients.claim()),
  );
});

// 3. Requisições: arquivos do app saem do cache; a API sempre vai para a rede.
self.addEventListener('fetch', (evento) => {
  const { request } = evento;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  const chave = request.mode === 'navigate' ? '/index.html' : request;
  evento.respondWith(
    caches.open(CACHE)
      .then((cache) => cache.match(chave, { ignoreVary: true }))
      .then((guardado) => guardado ?? fetch(request)),
  );
});
