/* ---------- ana ekran ---------- */
const wheelFree = () => sv.wd != today(),
  dayN = () => today() - sv.day0 + 1,
  calOpen = () => {
    const d = dayN();
    return d <= 30 && !sv.cl.includes(d) && (d < 30 || sv.cl.length >= 29);
  };
const left = () => Math.max(0, sv.tr0 + 1728e5 - Date.now()),
  hm = (ms) => Math.floor(ms / 36e5) + ' sa ' + Math.floor((ms % 36e5) / 6e4) + ' dk';
/* özel karakter günde bir kez reklamla denenir */
const denedi = (i) => sv.dn.d == today() && sv.dn.l.includes(i);
$('pkt').onclick = () => open('shop', 2);
function lab() {
  const c = CH[sv.who],
    own = can(),
    go = $('go');
  $('bar').innerHTML =
    `<button data-s="shop:0" aria-label="Kronos Çipi">${I('bolt', 21)}${nf(sv.chip)}</button><button data-s="shop:0" aria-label="Kredi">${I('coin', 21)}${sv.cr >= 1e6 ? (sv.cr / 1e6).toFixed(1).replace('.', ',') + ' Mn' : nf(sv.cr)}</button><button data-s="shop:1" aria-label="Kalkan">${I('shield', 21)}${sv.sh}</button><span class="sp"></span><button data-s="task" class="mx" aria-label="Kredi çarpanı">${mulY()}</button><button data-s="set" class="${yeniVar() ? 'dot' : ''}" aria-label="Ayarlar">${I('gear', 24)}</button>`;
  $('mL').innerHTML =
    `<button data-s="lig">${I('cup', 34)}Rekor<small>${nf(sv.best)} m</small></button><button data-s="cal" class="${calOpen() ? 'dot' : ''}">${I('cal', 34)}30 Gün<small>${sv.cl.length}/30</small></button><button data-s="wheel" class="${wheelFree() ? 'dot' : ''}">${I('wheel', 34)}Çark<small>${wheelFree() ? 'Ücretsiz' : 'Reklamla'}</small></button>`;
  $('mR').innerHTML =
    `<button id="adR">${I('film', 34)}Ödül al<small>${sv.ads % 3 == 2 ? '+1 Çip' : '+500 kredi'}</small></button><button data-s="iz" class="${(left() || sv.trs > 3) && sv.trs < 10 && sv.trs != 3 ? 'dot' : ''}">${I('glass', 34)}Zaman İzi<small>${sv.trs > 9 ? 'Bitti' : sv.trs > 3 ? sv.trs + ' / 10' : left() ? hm(left()).replace(/ \d+ dk/, ' kaldı') : 'Bitti'}</small></button><button id="cpB">${I('caps', 34)}+15 sn<small>${sv.use} / ${Math.min(3, sv.cap)} seçili</small></button>`;
  $('nav').innerHTML = [
    ['task', 'list', 'Görev'],
    ['me', 'man', 'Ben'],
    ['shop:2', 'cart', 'Mağaza'],
    ['lig', 'cup', 'Lig'],
  ]
    .map((a) => `<button data-s="${a[0]}">${I(a[1], 30)}${a[2]}</button>`)
    .join('');
  $('adR').onclick = () =>
    ad(() => {
      const o = sv.ads % 3 == 2 ? { chip: 1 } : { cr: 500 };
      sv.ads++;
      give(o);
    });
  $('cpB').onclick = () => {
    const m = Math.min(3, sv.cap);
    if (!m) return toast('Kapsülün yok. Mağaza, Takviyeler bölümünde var.');
    sv.use = (sv.use + 1) % (m + 1);
    save();
    lab();
  };
  $('who').innerHTML =
    c.n +
    `<span>${own ? (c.iap ? 'Özel, +%25 kredi' : 'Hazır') : c.iap ? 'Özel karakter, +%25 kredi' : c.p < 0 ? '30 gün girişle açılır' : nf(c.p) + ' kredi'}</span>`;
  go.textContent = own
    ? 'Koş'
    : c.iap
      ? denedi(sv.who)
        ? 'Bugünkü denemeni yaptın'
        : 'Reklam izle, bu koşuda dene'
      : c.p < 0
        ? 'Takvimde ' + sv.cl.length + ' / 30 gün'
        : sv.cr >= c.p
          ? nf(c.p) + ' krediye aç'
          : nf(c.p - sv.cr) + ' kredi daha gerek';
  const pb = $('pkt');
  pb.hidden = own || !c.iap;
  if (!pb.hidden) pb.textContent = 'Paketi gör, ₺' + OZP.find((p) => p[2].ch.length == 1 && p[2].ch[0] == sv.who)[1];
  go.className = 'go' + (own ? '' : c.iap ? ' ad' : ' buy');
  go.disabled = !own && (c.iap ? denedi(sv.who) : c.p < 0 || sv.cr < c.p);
  /* günün denemesi: üçüncü koşudan sonra, günde bir kez; çarpıyla o gün kapanır */
  const g = gunKar(),
    gv = sv.n >= 3 && own && ucHak() && sv.ucx != today();
  $('gun').hidden = !gv;
  if (gv && $('gun').dataset.i != g) {
    $('gun').dataset.i = g;
    $('gunT').innerHTML = `Bugün <b>${CH[g].n}</b> ile ücretsiz koş`;
    $('gun').style.setProperty('--k', rgb(CH[g].acc));
    portrait($('gunK'), g);
  }
  place();
}
$('gunD').onclick = () => ucDene();
$('gunX').onclick = () => {
  sv.ucx = today();
  save();
  lab();
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-s]');
  if (b) {
    const [a, t] = b.dataset.s.split(':');
    open(a, +t || 0);
  }
});
