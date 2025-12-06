importScripts('/lumi/vu/bundle.js');
importScripts('/lumi/vu/config.js');
importScripts('/lumi/vu/sw.js');
importScripts('https://arc.io/arc-sw-core.js');

const sw = new UVServiceWorker();

self.addEventListener('fetch', (event) => event.respondWith(sw.fetch(event)));
