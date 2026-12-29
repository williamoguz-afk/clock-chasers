/* ---------- telefona kurulum ---------- */
let kurE = null;
const kurulu = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true,
  elma = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform == 'MacIntel' && navigator.maxTouchPoints > 1);
/* internetsiz çalışma kaldırıldı: eski sürümden kalan kopyayı temizler */
if ('serviceWorker' in navigator && location.protocol != 'file:') {
  navigator.serviceWorker
    .getRegistrations()
    .then((l) => l.forEach((k) => k.scope.includes('/zaman-kosusu/') && k.unregister()))
    .catch(() => {});
  if (window.caches) caches.delete('zaman-kosusu-1').catch(() => {});
}
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  kurE = e;
  if (cur == 'set') redraw();
});
addEventListener('appinstalled', () => {
  kurE = null;
  toast('Clock Chasers telefonuna kuruldu');
});
const kurHtml = () =>
  kurulu()
    ? ''
    : '<h3>Telefona kur</h3>' +
      (kurE
        ? '<p>Ana ekranına kendi simgesiyle eklenir.</p><button class="sec" id="kur">Telefona kur</button>'
        : elma
          ? "<p>Safari'de Paylaş düğmesine bas, sonra Ana Ekrana Ekle'yi seç. Kurulan oyun yeni bir kayıtla başlar.</p>"
          : '<p>Tarayıcının menüsünü aç, Ana ekrana ekle veya Uygulamayı yükle seçeneğine bas.</p>');
function kur() {
  if (!kurE) return;
  kurE.prompt();
  kurE = null;
  redraw();
}
