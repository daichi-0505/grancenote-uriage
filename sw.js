// 売上記入票 Service Worker
// 方針: キャッシュしない（常にネットワーク取得）。コード変更時は必ず下のバージョンを上げること。
const CACHE_NAME = 'uriage-v9';

self.addEventListener('install', e => { self.skipWaiting(); });

self.addEventListener('activate', e => {
  // 同じドメインのカルテ・予約帳のキャッシュは消さない（uriage- で始まる古い版だけ）
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('uriage-') && k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 自分のサイトのファイルだけ、常にネットワークから取得する。
// Supabase への通信（読み書き・ログイン）や CDN には関わらない（通信エラーを 504 に変えてしまうため）。
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).catch(() => new Response('', { status: 504 })));
});
