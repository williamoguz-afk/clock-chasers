/* ---------- ödüller ---------- */
const RN = {
    cr: 'kredi',
    chip: 'Kronos Çipi',
    sh: 'Kalkan',
    cap: 'Kapsül',
    fz: 'Dondurucu',
    tk: 'x2 bileti',
    at: 'Zaman Atlatıcı',
  },
  RI = { cr: 'coin', chip: 'bolt', sh: 'shield', cap: 'caps', fz: 'ice', tk: 'tick', at: 'atla' };
const rs = (o) =>
  [
    ...(o.ch || []).map((i) => CH[i].n),
    ...Object.keys(RN)
      .filter((k) => o[k])
      .map((k) => nf(o[k]) + ' ' + RN[k]),
    ...(o.trail ? ['Neon koşu izi'] : []),
    ...(o.noads ? ['Reklamsız'] : []),
  ].join(', ');
function give(o, quiet) {
  for (const k in RN) if (o[k]) sv[k] += o[k];
  for (const i of o.ch || []) if (!sv.own.includes(i)) sv.own.push(i);
  if (o.noads) sv.noads = 1;
  if (o.trail) sv.trail = 1;
  save();
  if (!quiet) {
    audio();
    sfx('fever');
    odulGoster(o);
  }
  lab();
  redraw();
}
/* küçük ödül çipleri: simge ve sayı */
const cip = (o, b = 18) =>
  Object.keys(RN)
    .filter((k) => o[k])
    .map((k) => `<span title="${RN[k]}">${I(RI[k], b)}${nf(o[k])}</span>`)
    .join('') + (o.noads ? `<span>${I('film', b)}Reklamsız</span>` : '');
/* kazanılan ödül: ışık demeti, simgeler ve konfeti; dokunmayı engellemez, kendi kapanır */
let ogT;
function odulGoster(o) {
  let e = $('odul');
  if (!e) {
    e = document.createElement('div');
    e.id = 'odul';
    e.setAttribute('role', 'status');
    document.body.append(e);
  }
  const l = Object.keys(RN).filter((k) => o[k]),
    ch = (o.ch || []).slice(0, 5),
    rk = ['#ffcf52', '#ff5fb4', '#4fd4ff', '#4dffa0', '#b98bff'];
  e.innerHTML =
    `<div class="isk"></div>${calm ? '' : Array.from({ length: 34 }, (_, i) => `<i style="--x:${rnd(46, -46).toFixed(1)}vw;--y:${rnd(12, -40).toFixed(1)}vh;--d:${rnd(720, -720).toFixed(0)}deg;--g:${(i % 6) * 0.03}s;background:${rk[i % 5]}"></i>`).join('')}` +
    `<b class="num">Kazandın</b><div class="og">${ch.map((i) => `<canvas data-o="${i}"></canvas>`).join('')}${ch.length > 1 ? '' : l.map((k) => `<div>${I(RI[k], l.length + ch.length > 2 ? 44 : 84)}</div>`).join('') || (ch.length ? '' : `<div>${I(o.noads ? 'film' : 'tac', 84)}</div>`)}</div><p>${rs(o)}</p>`;
  e.querySelectorAll('[data-o]').forEach((c) => portrait(c, +c.dataset.o));
  e.className = '';
  void e.offsetWidth;
  e.className = 'on';
  clearTimeout(ogT);
  ogT = setTimeout(() => (e.className = ''), 2300);
}
let adT;
/* ödül reklamı: Zaman Atlatıcısı olan reklam izlemeden geçebilir. zor: koşu arasındaki zorunlu reklam, sorulmaz */
function ad(cb, zor) {
  if (zor || sv.at < 1) return reklam(cb);
  ask('Reklamı atla?', `Reklam izlemek yerine bir Zaman Atlatıcı harcayabilirsin. Sende ${sv.at} tane var.`, 'Zaman Atlatıcı kullan', () => {
    sv.at--;
    save();
    audio();
    sfx('gate');
    cb();
    redraw();
  });
  $('dN').textContent = 'Reklam izle';
  $('dN').onclick = () => {
    $('dlg').hidden = true;
    reklam(cb);
  };
}
function reklam(cb) {
  const e = $('ad');
  e.hidden = false;
  let n = 2;
  $('adN').textContent = n;
  clearInterval(adT);
  adT = setInterval(() => {
    if (--n > 0) $('adN').textContent = n;
    else {
      clearInterval(adT);
      e.hidden = true;
      cb();
    }
  }, 800);
}
function ask(t, p, y, cb) {
  $('dT').textContent = t;
  $('dP').textContent = p;
  $('dY').textContent = y;
  $('dN').textContent = 'Vazgeç';
  $('dN').onclick = () => ($('dlg').hidden = true);
  $('dlg').hidden = false;
  $('dY').onclick = () => {
    /* hızlı çift basışta ikinci kez satın almasın */
    if ($('dlg').hidden) return;
    $('dlg').hidden = true;
    cb();
  };
}
$('dN').onclick = () => ($('dlg').hidden = true);
const pay = (t, tl, o, cb) =>
  ask(
    t,
    `Oyundaki fiyatı ₺${tl}. Bu prototipte ödeme alınmaz, kart istenmez. İçeriğini denemek için ücretsiz ekleyebilirsin: ${rs(o)}.`,
    'Deneme olarak ekle',
    () => {
      give(o);
      cb && cb();
    },
  );
