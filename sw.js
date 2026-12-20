/* オフラインで動かすための仕組み。更新した時は CACHE の番号を1つ上げる */
const CACHE = 'kanbotsu3d-v1';
const FILES = [
  './', './index.html', './scene3d.html', './scenario_v2.js', './scene_data.js', './summary_v2.html',
  './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './sc010_from_arrival.jpg', './sc010_from_arrival_2.jpg', './sc010_depth.jpg',
  './sc010_wall.jpg', './sc010_water.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// ファイル名の後ろの ?v=… は無視して、しまってある物を出す。無い物だけ取りに行く
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
