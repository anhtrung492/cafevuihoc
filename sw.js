/* Service Worker – giúp Bé Vui Học chạy offline trên máy tính bảng */
const CACHE_NAME = 'bevuihoc-ghpages-v5';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './audio/manifest.js',
  './js/core.js',
  './js/data.js',
  './js/album.js',
  './js/gamification.js',
  './js/engines.js',
  './js/engines-art.js',
  './js/packs/pack-toan.js',
  './js/packs/pack-english.js',
  './js/packs/pack-tuduy.js',
  './js/packs/pack-sangtao.js',
  './js/packs/pack-khoahoc.js',
  './js/packs/pack-phanxa.js',
  './js/packs/pack-laptrinh.js',
  './js/packs/pack-kynang.js',
  './js/app.js',
  './js/games/the-chu.js',
  './js/games/bong-bay-chu.js',
  './js/games/to-chu.js',
  './js/games/hoa-thuong.js',
  './js/games/ghep-van.js',
  './js/games/them-dau.js',
  './js/games/dem-ca.js',
  './js/games/cho-tho-an.js',
  './js/games/noi-so.js',
  './js/games/doan-tau-so.js',
  './js/games/so-con-thieu.js',
  './js/games/hinh-gi.js',
  './js/games/to-nho.js',
  './js/games/nhieu-it.js',
  './js/games/quy-luat.js',
  './js/games/cong-tru.js',
  './js/games/ban-phim.js',
  './js/games/bat-buom.js',
  './js/games/bong-bong.js',
  './js/games/dua-thu.js',
  './js/games/lai-xe.js',
  './js/games/mua-chu.js',
  './js/games/nut-quen-thuoc.js',
  './assets/images/background.jpg',
  './assets/images/mascot.jpg',
  './assets/images/mascot-cheer.jpg',
  './assets/images/island-letters.jpg',
  './assets/images/island-counting.jpg',
  './assets/images/island-math.jpg',
  './assets/images/island-computer.jpg',
  './assets/images/icon-192.png',
  './assets/images/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
    })
  );
});
