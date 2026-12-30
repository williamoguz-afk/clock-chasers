/* ---------- kayıt ---------- */
const DEF = { start: 60, hit: 15, speed: 100, drain: 100 },
  KEY = 'zaman-kosusu';
/* yoldaki zaman parçaları: verdiği süre, verdiği kredi, aşırı yüklenme için gereken adet, aralarındaki metre */
const PAR = { sn: 0.2, kr: 0.2, asiri: 90, ara: 4.2 },
  MAXMUL = 3,
  ADIM = 0.25,
  OZEL = 1.25;
const NEW = () => ({
  cr: 0,
  best: 0,
  own: [0],
  who: 0,
  tut: 1,
  /* müzik ve ses efektleri düzeyi, 0 kapalı */
  ms: 100,
  fx: 100,
  /* dil boşsa telefonun dili; ülke iki harfli kod, boşsa seçilmemiş */
  dil: '',
  ulke: '',
  /* okunan son yenilik sürümü */
  yg: 0,
  cfg: { ...DEF },
  chip: 0,
  sh: 2,
  cap: 1,
  fz: 1,
  tk: 0,
  /* Zaman Atlatıcı adedi, kasanın reklamla açıldığı son gün */
  at: 1,
  kg: -1,
  noads: 0,
  trail: 0,
  up: { m: 1, k: 1 },
  ts: { g: 0, p: [0, 0, 0] },
  day0: 0,
  off: 0,
  cl: [],
  wd: -1,
  tr0: 0,
  trs: 0,
  runs: [],
  n: 0,
  use: 0,
  ads: 0,
  pk: [],
  v2: 1,
  atla: 0,
  cvr: 0,
  kd: 0,
  /* sunucusuz arkadaş listesi: takma ad, rastgele kimlik, arkadaşlar {k,ad,m,d} */
  ad: '',
  kim: '',
  ark: [],
  /* günün ücretsiz denemesi: kullanıldığı ve kapatıldığı gün */
  ucd: 0,
  ucx: 0,
  dn: { d: 0, l: [] },
  gn: { d: 0, p: [0, 0, 0], b: 0 },
});
/* kaydı açar: denge ayarları kalktı, herkes aynı değerlerle oynar; eski tek ses düğmesi iki düzeye taşınır */
const kayitAc = (o) => {
  const ilk = NEW(),
    y = { ...ilk, ...o, cfg: { ...DEF } };
  /* bozulmuş bir kayıt oyunu açılmaz hale getirmesin: türü tutmayan alan başlangıç değerine döner */
  for (const k in ilk) {
    const a = ilk[k],
      b = y[k];
    if (typeof a != typeof b || b === null || Array.isArray(a) != Array.isArray(b) || (typeof a == 'number' && !Number.isFinite(b))) y[k] = a;
    else if (typeof a == 'number' && a >= 0 && b < 0 && k != 'off') y[k] = 0;
  }
  for (const k of ['ts', 'gn', 'dn', 'up']) for (const q in ilk[k]) if (typeof y[k][q] != typeof ilk[k][q] || y[k][q] === null) y[k] = ilk[k];
  if (o.snd === 0 && o.ms == null) y.ms = y.fx = 0;
  delete y.snd;
  return y;
};
let sv = NEW();
try {
  const o = JSON.parse(localStorage.getItem(KEY) || '{}');
  sv = kayitAc(o);
  /* parça görevi 50'den 250'ye çıktı: eski kayıttaki ilerleme aynı oranda taşınır */
  if (o.ts && !o.v2 && sv.ts.g % 3 == 0) sv.ts.p[0] *= 5;
  sv.v2 = 1;
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(sv));
  } catch (e) {}
};
/* oyun iki sekmede açıksa: geride kalan sekme, yenisinin kaydının üstüne yazmadan önce son kaydı alır */
const kayitAl = () => {
  try {
    const y = localStorage.getItem(KEY);
    if (!y || y == JSON.stringify(sv)) return;
    const o = JSON.parse(y);
    sv = kayitAc(o);
    karDuz();
    if (mode == 'menu') $('sheet').hidden ? lab() : redraw();
  } catch (e) {}
};
addEventListener('storage', (e) => e.key == KEY && kayitAl());
addEventListener('pageshow', (e) => e.persisted && kayitAl());
document.addEventListener('visibilitychange', () => document.hidden || kayitAl());
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) + sv.off;
if (!sv.day0) sv.day0 = today();
if (!sv.tr0) sv.tr0 = Date.now();
/* her görev üçlüsü çarpanı ADIM kadar artırır; özel karakter krediyi ayrıca OZEL ile çarpar */
const mul = () => Math.min(MAXMUL, 1 + sv.ts.g * ADIM),
  mulY = (n = mul()) => 'x' + String(n).replace('.', ',');
