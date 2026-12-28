/* ---------- ödüller ---------- */
const RN = {
    cr: 'kredi',
    chip: 'Kronos Çipi',
    sh: 'Kalkan',
    cap: 'Kapsül',
    fz: 'Dondurucu',
    tk: 'x2 bileti',
  },
  RI = { cr: 'coin', chip: 'bolt', sh: 'shield', cap: 'caps', fz: 'ice', tk: 'tick' };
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
    toast('Kazandın: ' + rs(o));
  }
  lab();
  redraw();
}
let adT;
function ad(cb) {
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
  $('dlg').hidden = false;
  $('dY').onclick = () => {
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
