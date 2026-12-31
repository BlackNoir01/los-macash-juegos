const version = '1.2.0'
const cacheName = 'macash-portal-' + version
const files = [
  './', './shelf.css?v=' + version, './portal.js?v=' + version, './versions.js?v=' + version,
  './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'
]

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll(files.map(path => new Request(path, {cache: 'reload'})))
    // Pages puede servir el HTML anterior mientras se publica una nueva edición.
    const html = await (await cache.match('./')).text()
    if (!html.includes('versions.js?v=' + version + '"')) throw Error('Publicación incompleta')
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('macash-portal-') && key !== cacheName) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  const scope = self.registration.scope
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  const path = request.url.slice(scope.length).split('?')[0]
  const home = path === '' || path === 'index.html'
  if (home && request.mode !== 'navigate') return
  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(cacheName)
    return await cache.match(home ? './' : request) || Response.error()
  }))
})
