/* App da Adega do Edu: guarda só a "casca" da página para abrir rápido.
   Os dados da comanda (Supabase) nunca ficam guardados aqui: vêm sempre da internet. */
const CACHE = 'adega-app-v1';
const CASCA = ['./', './index.html', './logo.jpg', './icone-192.png', './icone-512.png', './manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CASCA)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;           // Supabase, fontes, WhatsApp: direto da rede
  // página: sempre a versão mais nova quando há internet; sem internet, a última guardada
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(u.pathname.endsWith('/') ? './' : e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
