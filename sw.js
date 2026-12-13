/* Service worker mínimo: permite instalar la app. No guarda datos del alumno. */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
