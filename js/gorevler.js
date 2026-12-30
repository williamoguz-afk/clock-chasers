/* ---------- görevler ---------- */
const TK = [
  [
    ['sh', 250, 'Zaman Parçası topla'],
    ['jump', 15, 'kez zıpla'],
    ['shield', 1, 'Kalkan kullan'],
  ],
  [
    ['q', 3, "Şans Kapısı'ndan # kez geç"],
    ['slide', 20, 'kez eğil'],
    ['freeze', 2, 'Kronos Dondurucusu kullan'],
  ],
  [
    ['panic', 5, 'sn boyunca 10 sn altında yaşa'],
    ['worm', 1, "Solucan Deliği'ne # kez gir"],
    ['clean', 500, 'm çarpmadan koş'],
  ],
];
/* görev yazısı: sayı # yerine, yoksa başa gelir */
const gyaz = (t) => (t[2].includes('#') ? t[2].replace('#', nf(t[1])) : nf(t[1]) + ' ' + t[2]);
const tasks = () => TK[sv.ts.g % 3].map((t) => [t[0], t[1] * Math.min(t[0] == 'panic' || t[0] == 'clean' ? 2 : 6, 1 + Math.floor(sv.ts.g / 3)), t[2]]);
/* ---------- günlük görevler: her gün havuzdan 3 tane, herkese aynı ---------- */
const GH = [
    [
      ['sh', 150, 'Zaman Parçası topla'],
      ['gate', 6, "Yeşil Kapı'dan # kez geç"],
      ['kosu', 3, 'koşu bitir'],
      ['mag', 2, 'mıknatıs topla'],
    ],
    [
      ['jump', 30, 'kez zıpla'],
      ['slide', 25, 'kez eğil'],
      ['q', 2, "Şans Kapısı'ndan # kez geç"],
    ],
    [
      ['yol', 3000, 'm koş, bütün koşuların toplamı'],
      ['worm', 2, "Solucan Deliği'ne # kez gir"],
      ['clean', 400, 'm çarpmadan koş'],
    ],
  ],
  GO = [300, 400, 500];
let gnG = -1,
  gnL = [];
function gunluk() {
  const d = today();
  if (gnG != d) {
    gnG = d;
    gnL = GH.map((h, i) => h[(d + i) % h.length]);
  }
  if (sv.gn.d != d) sv.gn = { d, p: [0, 0, 0], b: 0 };
  return gnL;
}
function evGun(k, n, mx) {
  const q = gunluk(),
    p = sv.gn.p,
    i = q.findIndex((t) => t[0] == k);
  if (i < 0 || p[i] >= q[i][1]) return;
  p[i] = Math.min(q[i][1], mx ? Math.max(p[i], n) : p[i] + n);
  if (p[i] < q[i][1]) return;
  sv.cr += GO[i];
  toast('Günlük görev tamam: +' + nf(GO[i]) + ' kredi');
  if (!sv.gn.b && q.every((t, j) => p[j] >= t[1])) {
    sv.gn.b = 1;
    sv.chip++;
    setTimeout(() => toast('Bugünün üç görevi bitti: +1 Kronos Çipi'), 2500);
  }
  save();
}
function ev(k, n = 1, mx) {
  if (S && S.tut) return;
  evGun(k, n, mx);
  const i = tasks().findIndex((t) => t[0] == k);
  if (i < 0) return;
  const q = tasks()[i],
    p = sv.ts.p;
  if (p[i] >= q[1]) return;
  p[i] = Math.min(q[1], mx ? Math.max(p[i], n) : p[i] + n);
  if (p[i] >= q[1]) done(q);
}
/* büyük ödül: SOVG görev üçlüsünü bitirene Sonsuzluk Şövalyesi bedava açılır */
const SOV = 18,
  SOVG = 25;
function sovalye() {
  if (sv.ts.g < SOVG || sv.own.includes(SOV)) return false;
  sv.own.push(SOV);
  return true;
}
if (sovalye()) save();
/* hedefler küçültülünce eski kayıtta üçü de dolmuş kalmışsa sıradaki üçlüye geç */
if (tasks().every((t, i) => sv.ts.p[i] >= t[1])) {
  sv.ts = { g: sv.ts.g + 1, p: [0, 0, 0] };
  save();
}
function done(q) {
  toast('Görev tamam: ' + gyaz(q));
  if (tasks().every((t, i) => sv.ts.p[i] >= t[1])) {
    sv.ts = { g: sv.ts.g + 1, p: [0, 0, 0] };
    setTimeout(() => toast('Üç görev bitti. Kredi çarpanın ' + mulY()), 1500);
    if (sovalye()) setTimeout(() => toast('Büyük ödül: Sonsuzluk Şövalyesi artık senin!'), 4500);
  }
  save();
}
