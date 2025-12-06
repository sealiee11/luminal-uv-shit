importScripts("/lumi/vu/sw.js");

const sw = new UVServiceWorker();

// Listen for SKIP_WAITING message
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Activate immediately and claim all clients
self.addEventListener('activate', (event) => {
  event.waitUntil(
    self.clients.claim()
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  
  // CRITICAL: Only handle UV proxy requests, NOT your main site files!
  // Check if the request is for a UV proxied URL
  if (url.pathname.startsWith(__uv$config.prefix)) {
    // This is a proxied request, let UV handle it
    event.respondWith(sw.fetch(event));
  } else {
    // This is a normal request for your site files - let it pass through normally
    // DON'T intercept it, let the browser handle it naturally
    return;
  }
});