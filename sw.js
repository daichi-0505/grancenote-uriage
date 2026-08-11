// 売上記入票 Service Worker
// 方針: キャッシュしない（常にネットワーク取得）。コード変更時は必ず下のバージョンを上げること。
const CACHE_NAME = 'uriage-v6';

self.addEventListener('install', e => { self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 常にネットワークから取得（オフライン時のみ何もしない）
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => new Response('', { status: 504 })));
});
