const CACHE_NAME = 'poketab-v1';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './game.js',
    './mathmons.js',
    './assets/sprites/grass_mon.png',
    './assets/sprites/fire_mon.png',
    './assets/sprites/water_mon.png',
    './assets/sprites/electric_mon.png'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});
