/* ---------- akış ---------- */
const show = (...a) => ['hud', 'menu', 'over', 'pau', 'sheet'].forEach((i) => ($(i).hidden = !a.includes(i)));
function start() {
  const n = sv.tut ? 0 : Math.min(sv.use, sv.cap);
  fresh(sv.tut);
  sv.cap -= n;
  sv.use = Math.min(sv.use, sv.cap);
  S.t += 15 * n;
  save();
  ucYukselt();
  mode = 'run';
  hint('');
  show('hud');
  audio();
  sfx('fever');
  if (n) pop('+' + 15 * n + ' sn kapsül', G);
}
const val = () => Math.floor(S.cr * S.mul);
function bank() {
  S.tot += val();
  sv.cr += val();
  S.cr = 0;
  sv.best = Math.max(sv.best, Math.floor(S.d));
  save();
}
function end() {
  mode = 'dead';
  S.catch = 0;
  hint('');
  sfx('dead');
  buzz([80, 60, 200]);
  setTimeout(() => {
    if (mode != 'dead') return;
    const m = Math.floor(S.d),
      nb = m > sv.best;
    $('oT').textContent = nb ? 'Yeni rekor!' : 'Süre bitti';
    $('over').classList.toggle('rk', nb);
    portrait($('oK'), who());
    $('oP').textContent = 'Zaman Avcısı seni yakaladı. Bölüm: ' + BI[S.b % 4].n + '.';
    bank();
    rekorAday();
    rekorYolla();
    if (!nb && sv.best > m) $('oP').textContent += ' Rekoruna ' + nf(sv.best - m) + ' m kaldı.';
    $('oP').textContent += rakip();
    $('dav').hidden = sunVar() && !ben;
    /* deneme koşusundan sonra karakterin paketi önerilir */
    teklif();
    overUI();
    show('over');
    girSor();
  }, 1300);
}
/* oyun sonu kartı: deneme koşusundan sonra o karakter, yoksa krediyle açılacak sıradaki karakter */
function teklif() {
  const e = $('ozp'),
    dn = trial >= 0 && !sv.own.includes(trial);
  let i = trial;
  if (!dn) {
    i = SIRA.find((q) => CH[q].p > 0 && !sv.own.includes(q));
    if (i == null) return (e.hidden = true);
  }
  const c = CH[i],
    ck = Math.round(S.tot - S.tot / OZEL),
    ac = !dn && sv.cr >= c.p;
  e.hidden = false;
  e.dataset.i = i;
  e.dataset.t = dn ? 'dene' : 'kredi';
  e.style.setProperty('--k', rgb(c.acc));
  e.innerHTML = `<canvas></canvas><span><b>${dn ? c.n + ' senin olsun' : ac ? c.n + ' açılabilir' : 'Sıradaki: ' + c.n}</b>${
    dn
      ? `<i>Bu koşuda sana ${nf(ck)} fazladan kredi kazandırdı</i>`
      : `<i>${nf(Math.min(sv.cr, c.p))} / ${nf(c.p)} kredi</i><u><s style="width:${Math.min(100, (sv.cr / c.p) * 100)}%"></s></u>`
  }</span><em>${dn ? '₺' + OZP.find((p) => p[2].ch.length == 1 && p[2].ch[0] == i)[1] : ac ? 'Aç' : 'Gör'}</em>`;
  portrait(e.firstChild, i);
}
function overUI() {
  const m = Math.floor(S.d),
    c = 2 * 2 ** S.rc;
  $('stats').innerHTML = [
    [nf(m) + ' m', 'mesafe'],
    [nf(sv.best) + ' m', 'rekor'],
    ['+' + nf(S.tot), 'kredi, ' + mulY()],
  ]
    .map((a, i) => `<div>${I(['yol', 'cup', 'coin'][i], 28)}<b class="n">${a[0]}</b><span>${a[1]}</span></div>`)
    .join('');
  $('rev').hidden = !!S.rev;
  const r = $('revC');
  r.textContent = `${c} Kronos Çipi ile +30 sn (sende ${sv.chip})`;
  r.disabled = sv.chip < c;
  const b = S.tot - S.dbl;
  $('dbl').hidden = b < 1;
  $('dbl').textContent = (sv.tk ? 'x2 bileti kullan' : 'Reklam izle') + ', +' + nf(b) + ' kredi';
}
function revive() {
  S.t = 30;
  S.inv = 2.5;
  S.near = 0;
  S.hd = 6;
  S.o = S.o.filter((o) => o.z > S.d + 28);
  mode = 'run';
  show('hud');
  sfx('fever');
  flash('#4dffa0', 0.5);
}
function kosuKaydet() {
  bank();
  const m = Math.floor(S.d);
  if (m > 0 && !S.kay) {
    S.kay = 1;
    sv.runs.push({ m, d: today() });
    sv.runs.sort((a, b) => b.m - a.m);
    sv.runs.length = Math.min(10, sv.runs.length);
    sv.n++;
    ev('kosu');
    ev('yol', m);
  }
  save();
}
function finish(cb) {
  kosuKaydet();
  rekorAday();
  rekorYolla();
  S.d = S.d || 0;
  trial = -1;
  if (!sv.noads && sv.n > 3 && sv.n % 3 == 0) ad(cb, 1);
  else cb();
}
function home() {
  mode = 'menu';
  fresh(0);
  S.o = [];
  S.rec = 0;
  lab();
  show('menu');
  place();
}
function pause(p) {
  if (p && mode == 'run') {
    mode = 'pause';
    show('hud', 'pau');
  } else if (!p && mode == 'pause') {
    mode = 'run';
    show('hud');
  }
}
const can = () => sv.own.includes(sv.who);
$('go').onclick = () => {
  const c = CH[sv.who];
  if (can()) {
    trial = -1;
    return start();
  }
  if (c.iap)
    return ad(() => {
      if (sv.dn.d != today()) sv.dn = { d: today(), l: [] };
      sv.dn.l.push(sv.who);
      trial = sv.who;
      start();
    });
  if (c.p > 0 && sv.cr >= c.p) {
    sv.cr -= c.p;
    sv.own.push(sv.who);
    save();
    audio();
    sfx('fever');
    toast(c.n + ' artık senin');
    lab();
  }
};
$('pL').onclick = () => {
  cev.a = cev.v = 0;
  sv.who = SIRA[(SIRA.indexOf(sv.who) + CH.length - 1) % CH.length];
  save();
  lab();
};
$('pR').onclick = () => {
  cev.a = cev.v = 0;
  sv.who = SIRA[(SIRA.indexOf(sv.who) + 1) % CH.length];
  save();
  lab();
};
$('rev').onclick = () =>
  ad(() => {
    S.rev = 1;
    revive();
  });
$('revC').onclick = () => {
  const c = 2 * 2 ** S.rc;
  if (sv.chip < c) return;
  sv.chip -= c;
  S.rc++;
  save();
  revive();
};
$('dbl').onclick = () => {
  const b = S.tot - S.dbl,
    f = () => {
      sv.cr += b;
      S.tot += b;
      S.dbl = S.tot;
      save();
      sfx('gate');
      toast('+' + nf(b) + ' kredi');
      overUI();
    };
  if (sv.tk) {
    sv.tk--;
    f();
  } else ad(f);
};
$('again').onclick = () =>
  finish(() => {
    if (!can()) sv.who = 0;
    start();
  });
$('home').onclick = () => finish(home);
$('quit').onclick = () => (S.tut ? ogrBitir(home) : finish(home));
$('ogrG').onclick = () => S.tut && mode == 'run' && ogrBitir(ogrKos);
$('ozp').onclick = () => {
  const i = +$('ozp').dataset.i,
    d = $('ozp').dataset.t == 'dene';
  finish(() => {
    if (d) {
      const p = OZP.find((q) => q[2].ch.length == 1 && q[2].ch[0] == i);
      open('shop', 2);
      pay(p[0], p[1], p[2]);
    } else {
      sv.who = i;
      save();
      home();
    }
  });
};
$('dav').onclick = () => davetEt();
$('pause').onclick = () => pause(1);
$('res').onclick = () => pause(0);
$('bS').onclick = () => pow('s');
$('bF').onclick = () => pow('f');
$('bM').onclick = () => pow('m');
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pause(1);
    ac && ac.suspend();
  } else ac && (sv.ms || sv.fx) && ac.resume();
});
