/* İnternetsiz çalışma: önce ağdan en yeni sürüm, ağ yoksa son kaydedilen kopya.
   Yeni bir dosya eklersen listeye de ekle. */
const DEPO = 'zaman-kosusu-1',
  LISTE = [
    './',
    'css/style.css',
    'manifest.json',
    'ikon/180.png',
    'ikon/192.png',
    'ikon/512.png',
    'js/araclar.js',
    'js/ayarlar.js',
    'js/veri.js',
    'js/durum.js',
    'js/parkur.js',
    'js/gorevler.js',
    'js/oynanis.js',
    'js/akis.js',
    'js/kontroller.js',
    'js/ses.js',
    'js/izdusum.js',
    'js/cevre.js',
    'js/nesneler.js',
    'js/karakterler.js',
    'js/avci.js',
    'js/simgeler.js',
    'js/oduller.js',
    'js/ana-ekran.js',
    'js/ekranlar.js',
    'js/uygulama.js',
    'js/sunucu-ayar.js',
    'js/sunucu.js',
    'js/dongu.js',
  ];
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(DEPO)
      .then((c) => c.addAll(LISTE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((k) => Promise.all(k.filter((n) => n.startsWith('zaman-kosusu-') && n != DEPO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const r = e.request,
    u = new URL(r.url),
    yazi = u.hostname == 'fonts.googleapis.com' || u.hostname == 'fonts.gstatic.com';
  if (r.method != 'GET' || (u.origin != location.origin && !yazi)) return;
  const sakla = (y) => {
      if (y.ok || y.type == 'opaque') {
        const k = y.clone();
        e.waitUntil(caches.open(DEPO).then((c) => c.put(yazi ? r : u.origin + u.pathname, k)));
      }
      return y;
    },
    eski = () => caches.match(yazi ? r : u.origin + u.pathname);
  e.respondWith(
    yazi
      ? eski().then((y) => y || fetch(r).then(sakla))
      : fetch(r.url, { cache: 'no-cache' })
          .then(sakla)
          .catch(() => eski().then((y) => y || Response.error())),
  );
});
