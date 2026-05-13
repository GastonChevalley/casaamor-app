// Service worker mínimo para que Chrome considere esto un PWA instalable.
// No cachea nada. Solo existe para satisfacer el criterio "installable".

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
