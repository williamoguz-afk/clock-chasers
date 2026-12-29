/* ---------- görevler ---------- */
const TK = [
  [
    ['sh', 250, 'Zaman Parçası topla'],
    ['jump', 15, 'kez zıpla'],
    ['shield', 1, 'Kalkan kullan'],
  ],
  [
    ['q', 3, "Kumar Kapısı'ndan geç"],
    ['slide', 20, 'kez eğil'],
    ['freeze', 2, 'Kronos Dondurucusu kullan'],
  ],
  [
    ['panic', 5, 'sn boyunca 10 sn altında yaşa'],
    ['worm', 1, "Solucan Deliği'ne gir"],
    ['clean', 500, 'm çarpmadan koş'],
  ],
];
const tasks = () => TK[sv.ts.g % 3].map((t) => [t[0], t[1] * (1 + Math.floor(sv.ts.g / 3)), t[2]]),
  SKIP = [1000, 1500, 2500];
function ev(k, n = 1, mx) {
  const i = tasks().findIndex((t) => t[0] == k);
  if (i < 0) return;
  const q = tasks()[i],
    p = sv.ts.p;
  if (p[i] >= q[1]) return;
  p[i] = Math.min(q[1], mx ? Math.max(p[i], n) : p[i] + n);
  if (p[i] >= q[1]) done(q);
}
function done(q) {
  toast('Görev tamam: ' + nf(q[1]) + ' ' + q[2]);
  if (tasks().every((t, i) => sv.ts.p[i] >= t[1])) {
    sv.ts = { g: sv.ts.g + 1, p: [0, 0, 0] };
    setTimeout(() => toast('Üç görev bitti. Kredi çarpanın artık x' + mul()), 1500);
  }
  save();
}
