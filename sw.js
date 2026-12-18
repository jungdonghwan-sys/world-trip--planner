/* 어디든 여행 플래너 — 설치 가능한 웹앱용 서비스 워커.
   캐시하지 않고 네트워크로 그대로 넘겨서, 페이지를 고치면 바로 반영됩니다. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* 네트워크 그대로 사용 */ });
