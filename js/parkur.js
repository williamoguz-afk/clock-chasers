/* ---------- parkur üretici ---------- */
const shuf = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = ri(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const ob = () => (Math.random() < 0.5 ? 'low' : 'high');
function rowOf(z, hard) {
  const n = hard > 0.6 ? 3 : 2 + (Math.random() < hard ? 1 : 0);
  shuf([0, 1, 2])
    .slice(0, n)
    .forEach((l, i) => add(i == 0 && Math.random() < 0.45 ? 'red' : ob(), l, z));
}
/* engel araları, saniye: ard arda sıralar, iki bölüm arası (başta, uzakta) */
const ARA = { sira: 1.15, bas: 1.4, son: 1.2 };
function gen() {
  while (S.nz < S.d + 150) {
    const z = S.nz,
      v = vel(),
      h = cl(S.d / 2200),
      st = v * ARA.sira;
    let k,
      len = 0;
    S.since++;
    if (z > S.nw) {
      k = 'worm';
      S.nw = z + rnd(440, 560);
    } else if (S.since >= 4) {
      k = 'gates';
      S.since = 0;
    } else
      do {
        k = ['shards', 'rows', 'gamble', 'tax', 'drone', 'arc'][
          [0, 0, 1, 1, 1, 1, 1, 2, 3, 3, 4, 5, 5][ri(13)]
        ];
        /* saat temalı hareketli engeller: dişli 60 m, sarkaç 200 m sonrasında, mesafeyle sıklaşır ve hızlanır */
        if (S.d > 60 && Math.random() < 0.2 + 0.16 * h) k = S.d > 200 && Math.random() < 0.5 ? 'sarkac' : 'disli';
      } while (k == S.last);
    S.last = k;
    const L = shuf([0, 1, 2]);
    if (k == 'worm') {
      add('worm', L[0], z);
      add(ob(), L[1], z);
      if (h > 0.4) add('red', L[2], z);
    }
    if (k == 'shards') {
      add(ob(), L[1], z);
      if (h > 0.3) add('red', L[2], z);
      if (Math.random() < 0.4 + h * 0.5) {
        add(ob(), L[0], z + st);
        len = st;
      }
    }
    if (k == 'rows') {
      const n = 1 + ri(2 + Math.round(h));
      for (let i = 0; i < n; i++) rowOf(z + i * st, h);
      len = (n - 1) * st;
    }
    if (k == 'gates') {
      const on = Math.random() < 0.35 + h * 0.4 ? st : 0;
      if (on) add('low', L[0], z);
      add('green', L[0], z + on);
      add('red', L[1], z + on);
      add(Math.random() < 0.4 ? 'q' : 'red', L[2], z + on);
      len = on;
    }
    if (k == 'gamble') {
      add('q', L[0], z);
      add(ob(), L[1], z);
      add(ob(), L[2], z);
    }
    if (k == 'tax') {
      const n = 3,
        l = (n - 1) * st + v * 0.5;
      add('tax', L[0], z, { len: l });
      for (let i = 0; i < n; i++) {
        add(i % 2 ? 'low' : 'high', L[1], z + v * 0.3 + i * st);
        add(i == 1 ? 'red' : 'low', L[2], z + v * 0.3 + i * st);
      }
      len = l;
    }
    if (k == 'drone') {
      if (!S.o.some((o) => o.k == 'dr')) add('dr', L[0], z + 10, { y: 1.3, ht: 0 });
      len = v * 0.3;
    }
    if (k == 'disli' || k == 'sarkac') {
      const n = 1 + (Math.random() < h ? 1 : 0) + (Math.random() < h - 0.5 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        /* hareketli engel iki komşu şeritte gezer, üçüncüde sabit engel durur: iç içe geçmezler */
        const sol = Math.random() < 0.5 ? 0 : 1,
          a = (k == 'disli') == (i % 2 == 0) ? 'dis' : 'sar',
          zz = z + v * 0.3 + i * st * 1.1;
        add(a, sol + ri(2), zz, { sol, yon: Math.random() < 0.5 ? -1 : 1, hiz: 0.14 + 0.1 * h });
        add(Math.random() < 0.3 + 0.4 * h ? 'red' : a == 'dis' ? 'high' : 'low', sol ? 0 : 2, zz);
      }
      len = v * 0.3 + (n - 1) * st * 1.1;
    }
    if (k == 'arc') {
      const zz = z + v * 0.36;
      add('low', L[0], zz);
      add('high', L[1], zz);
      if (h > 0.4) add('red', L[2], zz);
      len = v * 0.72;
    }
    S.nz += len + v * lerp(ARA.bas, ARA.son, h);
    if (S.nz > S.nc) {
      add('chip', ri(3), S.nz - v * 0.65);
      S.nc = S.nz + rnd(2700, 3300);
    }
    if (S.nz > S.nm) {
      add('mag', ri(3), S.nz - v * 0.65);
      S.nm = S.nz + rnd(600, 900);
    }
  }
  dizi();
}
/* Zaman parçası dizileri: boş şeridi izler, alçak engelin üstünden kavis çizer, kırmızı kapıya götürmez */
function dizi() {
  const v = vel(),
    dolu = (l, z) =>
      S.o.some(
        (o) =>
          o.l == l &&
          (o.k == 'red' || o.k == 'q' || o.k == 'worm' || o.k == 'tax' || o.k == 'dis' || o.k == 'sar') &&
          z > o.z - 4 &&
          z < o.z + (o.len || 0) + 2,
      );
  while (S.cz < S.nz - 6) {
    if (S.cn <= 0) {
      S.cz += v * rnd(0.7, 0.35);
      const b = shuf([0, 1, 2]).filter((l) => Math.abs(l - S.cl) < 2 && !dolu(l, S.cz));
      if (!b.length) continue;
      S.cl = b[0];
      S.cn = 6 + ri(6);
    }
    if (dolu(S.cl, S.cz)) {
      S.cn = 0;
      continue;
    }
    const e = S.o.find((o) => o.k == 'low' && o.l == S.cl && Math.abs(o.z - S.cz) < v * 0.36),
      u = e ? (e.z - S.cz) / (v * 0.36) : 1;
    add('sh', S.cl, S.cz, { y: 0.9 + 1.6 * (1 - u * u) });
    S.cz += PAR.ara;
    S.cn--;
  }
}
/* dişli ve sarkaç iki komşu şerit arasında gezer (sol: soldaki şerit), oyuncu yanlarına vardığında tam o.l şeridinde olurlar */
const enine = (o) => {
  const s = o.sol ?? Math.min(o.l, 1);
  return LW * (s - 0.5 + (o.l == s ? -0.5 : 0.5) * Math.cos(o.yon * Math.max(0, o.z - S.d) * (o.hiz || 0.14)));
};
/* koşu hızlı başlar, 1.900 m'ye kadar çabuk, sonra 6.500 m'ye kadar yavaş yavaş artar; öğretici koşu 13'ten başlayıp ısınır */
const vel = () => {
  const v = 19 + Math.min(6, S.d / 320) + cl((S.d - 1920) / 4600) * 6;
  return ((S.ogr ? Math.min(v, 13 + Math.max(0, S.d - 128) / 12) : v) * sv.cfg.speed) / 100;
};
/* süre 1.700 m'ye kadar eskisi gibi hızlanır, sonra daha yavaş hızlanır: iyi oyuncunun koşusunu saat değil hataları bitirir */
const drain = () => ((1 + cl((S.d - 200) / 1500) * 1.5 + Math.max(0, S.d - 1700) / 4000) * sv.cfg.drain) / 100;
