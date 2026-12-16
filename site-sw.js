/* Local-first public portfolio cache. Large videos/PDFs stay on demand. */
importScripts('site-cache-manifest.js');
const CACHE = 'djw-site-' + self.SITE_CACHE_VERSION;
const MAX_ENTRIES = 220;
const inflight = new Map();
const queued = new Set();
const queue = [];
let warming;
const root = new URL(self.registration.scope);
function keyFor(input) {
  const url = new URL(typeof input === 'string' ? input : input.url, root);
  if (url.pathname === root.pathname) url.pathname += 'index.html';
  url.hash = '';
  return url.href;
}
async function store(key, response) {
  if (!response.ok || response.status !== 200 || response.type === 'opaque') return;
  const size = Number(response.headers.get('content-length'));
  if (size > 8 * 1024 * 1024) return;
  try {
    const cache = await caches.open(CACHE);
    await cache.put(key, response.clone());
    const keys = await cache.keys();
    // Keep page documents and small critical assets; evict old pictures first.
    if (keys.length > MAX_ENTRIES) {
      const pictures = keys.filter(k => /\.(?:webp|png|jpe?g|gif)(?:\?|$)/i.test(k.url));
      await Promise.all(pictures.slice(0, keys.length - MAX_ENTRIES).map(k => cache.delete(k)));
    }
  } catch { /* Quota/private browsing must never prevent navigation. */ }
}
function network(key) {
  if (!inflight.has(key)) {
    const task = fetch(key).then(response => {
      const saved = store(key, response);
      return {response, saved};
    }).finally(() => inflight.delete(key));
    inflight.set(key, task);
  }
  return inflight.get(key).then(({response, saved}) => ({response: response.clone(), saved}));
}
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  // Every publish changes the manifest version, so replacements cannot stick forever.
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('djw-site-') && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== root.origin || request.headers.has('range')) return;
  const page = request.mode === 'navigate' || /\.html$/.test(url.pathname) || url.pathname === root.pathname;
  const asset = /\.(?:css|js|webp|png|jpe?g|gif|svg|ico|woff2?|ttf)$/.test(url.pathname);
  if ((!page && !asset) || /\/site-(?:sw|cache-manifest)\.js$/.test(url.pathname)) return;
  const key = keyFor(request);
  // Attach the complete lifetime synchronously. Cache hits return before refresh finishes.
  let finish;
  event.waitUntil(new Promise(resolve => { finish = resolve; }));
  event.respondWith((async () => {
    let cached;
    try { cached = await (await caches.open(CACHE)).match(key); } catch {}
    if (cached) {
      if (page) network(key).then(result => result.saved).catch(() => {}).finally(finish);
      else finish();
      return cached;
    }
    try {
      const result = await network(key);
      result.saved.finally(finish);
      return result.response;
    } catch (error) { finish(); throw error; }
  })());
});
async function drain() {
  while (queue.length) {
    const key = queue.shift();
    try {
      const cached = await (await caches.open(CACHE)).match(key);
      if (!cached) await (await network(key)).saved;
    } catch {}
  }
}
self.addEventListener('message', event => {
  if (event.data?.type !== 'WARM_PAGE') return;
  const path = event.data.path;
  if (typeof path !== 'string' || !self.SITE_CACHE_PAGES[path.slice(root.pathname.length)]) return;
  const name = path.slice(root.pathname.length);
  const resources = [name, ...self.SITE_CACHE_PAGES[name]].map(keyFor);
  for (const key of (event.data.priority ? resources.reverse() : resources)) {
    const existing = queue.indexOf(key);
    if (existing >= 0 && event.data.priority) queue.splice(existing, 1);
    else if (queued.has(key)) continue;
    queued.add(key);
    // Documents get ahead of speculative dependencies, and intent wins over both.
    if (event.data.priority || /\.html$/.test(key)) queue.unshift(key);
    else queue.push(key);
  }
  if (!warming) {
    warming = Promise.all([drain(), drain()]).finally(() => { warming = null; });
  }
  event.waitUntil(warming);
});
