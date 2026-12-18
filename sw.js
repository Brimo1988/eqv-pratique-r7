/* Service worker : fonctionnement hors connexion (y compris la lecture des vidéos sur iPhone, qui demande des réponses partielles « Range »). */
const CACHE = 'ecc-equin-v7';
const SHELL = ['./','index.html','app.css','app.js','tech.js','diagrams.js','manifest.webmanifest','data/content.js','data/images.js','data/qcm.js','data/anat.js','data/videos.js','data/tech_s1.js','data/tech_s2.js','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ecc-equin-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

async function rangeResponse(req, cached){
  const buf = await cached.arrayBuffer(); const size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  let start = m && m[1] ? parseInt(m[1], 10) : 0, end = m && m[2] ? parseInt(m[2], 10) : size - 1;
  if (m && !m[1] && m[2]) { start = size - parseInt(m[2], 10); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
    'Content-Type': cached.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  const isVideo = /\.mp4$/i.test(url.pathname);
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(url.origin + url.pathname, { ignoreSearch: true, ignoreVary: true });
    if (hit) { if (isVideo && req.headers.has('range')) return rangeResponse(req, hit); return hit; }
    try {
      const res = await fetch(req);
      if (res.ok && res.status === 200 && !isVideo) cache.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') { const shell = await cache.match('index.html'); if (shell) return shell; }
      throw err;
    }
  })());
});
