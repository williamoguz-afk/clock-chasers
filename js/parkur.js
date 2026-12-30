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
const ARA = { sira: 1.15, bas: 1.15, son: 0.85, siraSon: 0.82 },
  /* 10. ve 20. hız kademesinde sıralar %10 sıklaşır. Daha fazlası olmaz: zıplayıp inmek 0,72 sn sürer, art arda alçak engele yetişilemez */
  sik = () => 1 + 0.1 * Math.min(2, Math.floor(kademe() / 10)),
  araS = () => lerp(ARA.sira, ARA.siraSon, zor()) / sik();
/* ara sıralardaki yeşil panel payı ve uzaklaştıkça azalması */
const PANEL = { yesil: 0.24, azal: 0.12 };
function gen() {
  while (S.nz < S.d + 150) {
    /* usta bölgesi: 10.000 m'den sonra her 2.500 m'de bir üst üste dolu sıralar gelir */
    if (S.nz > S.dl) {
      const n = Math.min(8, 5 + Math.floor((S.dl - 10000) / 7500)),
        a = vel() * 0.76;
      for (let i = 0; i < n; i++) rowOf(S.nz + i * a, 1);
      S.nz += (n + 0.6) * a;
      S.dl += 2500;
      pop('Zor dalga!', R, 1.2);
      sfx('hit');
    }
    const z = S.nz,
      v = vel(),
      h = cl(S.d / 2200),
      st = v * araS();
    let k,
      len = 0;
    S.since++;
    if (z > S.nw) {
      k = 'worm';
      S.nw = z + rnd(440, 560);
    } else if (S.since >= 4 + Math.round(Math.min(14, S.d / 560) + (azal() - 1) * 6)) {
      k = 'gates';
      S.since = 0;
    } else
      do {
        k = ['shards', 'rows', 'gamble', 'tax', 'drone', 'arc'][
          [0, 0, 1, 1, 1, 1, 1, 2, 3, 3, 4, 5, 5][ri(13)]
        ];
        /* uzaklaştıkça süre veren bölümler seyrekleşir */
        if (k == 'drone' && Math.random() < 0.35 + zor() * 0.5) k = 'rows';
        /* saat temalı hareketli engeller: dişli 60 m, sarkaç 200 m sonrasında, mesafeyle sıklaşır ve hızlanır */
        if (S.d > 60 && Math.random() < 0.2 + 0.16 * h + 0.12 * usta()) k = S.d > 200 && Math.random() < 0.5 ? 'sarkac' : 'disli';
      } while (k == S.last);
    S.last = k;
    const L = shuf([0, 1, 2]);
    if (k == 'worm') {
      /* beş delikten ikisi yerdedir: düşen gökyüzünden iner (eski 2B çizimde yoktur) */
      add(uc.ok && Math.random() < 0.4 ? 'cuk' : 'worm', L[0], z);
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
    /* turbo: turuncu panel 5 sn hız ve kırma gücü verir (yeşil süre verir) */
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
          sr = a == 'sar',
          zz = z + v * 0.55 + i * st * 1.35;
        /* sarkaç yolun üç şeridinde birden ve daha hızlı sallanır, yanına sabit engel konmaz */
        add(a, sr ? ri(3) : sol + ri(2), zz, { sol, yon: Math.random() < 0.5 ? -1 : 1, hiz: ((sr ? 4.8 : 2.9) + (sr ? 1.55 : 1.3) * zor() + (sr ? 1 : 0.6) * usta()) / v });
        /* kaçış payı: üçüncü şerit çoğu zaman boş; sarkacın yanına kırmızı kapı konmaz */
        if (!sr && Math.random() < 0.3 + 0.25 * zor()) add(Math.random() < 0.3 + 0.3 * h ? 'red' : 'high', sol ? 0 : 2, zz);
      }
      len = v * 0.7 + (n - 1) * st * 1.35;
    }
    if (k == 'arc') {
      const zz = z + v * 0.36;
      add('low', L[0], zz);
      add('high', L[1], zz);
      if (h > 0.4) add('red', L[2], zz);
      len = v * 0.72;
    }
    /* boş kalan aralara bizim panellerden bir sıra: kırmızı, yanında yeşil, mor ya da turbo; en az bir şerit açık kalır */
    if (k != 'gates' && k != 'worm' && Math.random() < 0.85) {
      const p = shuf([0, 1, 2]),
        y = z + len + st,
        q = Math.random(),
        ye = (PANEL.yesil - zor() * PANEL.azal) / azal();
      add('red', p[0], y);
      if (q < ye) add('green', p[1], y);
      else if (q < ye + 0.2) add('q', p[1], y);
      else if (q < ye + 0.28 && k != 'tax') add('tax', p[1], y, { len: v * 0.5 });
      else if (q < 0.8) add('red', p[1], y);
      len += st;
    }
    S.nz += len + (v * lerp(ARA.bas, ARA.son, zor())) / sik();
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
          (o.k == 'red' || o.k == 'q' || o.k == 'worm' || o.k == 'cuk' || o.k == 'tax' || o.k == 'dis' || o.k == 'sar') &&
          z > o.z - 4 &&
          z < o.z + (o.len || 0) + 2,
      );
  while (S.cz < S.nz - 6) {
    if (S.cn <= 0) {
      S.cz += v * rnd(0.7, 0.35) * (1 + Math.min(9, S.d / 850)) * azal();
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
    S.cz += (PAR.ara * v) / 19;
    S.cn--;
  }
}
/* panel yazısı uzaktan görünür; yalnız ekranda önüne yakındaki bir kapı geliyorsa bekler, geçilen panelde kalkar.
   Böylece iki sıranın yazısı üst üste binmez. kx: kameranın yeri, kz: koşucuya uzaklığı */
const yaziGor = (o, kx, kz) => {
  if (o.z <= S.d) return false;
  const a = o.z - S.d + kz;
  return !S.o.some((q) => {
    if (q.z <= S.d || q.z > o.z - 2 || !['red', 'green', 'q', 'tax', 'high'].includes(q.k)) return false;
    const b = q.z - S.d + kz;
    return Math.abs((o.x - kx) / a - (q.x - kx) / b) < 0.9 / a + 1 / b;
  });
};
/* sarkaç üç şeridi birden, dişli iki komşu şeridi gezer (sol: soldaki şerit), oyuncu yanlarına vardığında tam o.l şeridinde olurlar */
const enine = (o) => {
  if (o.k == 'sar') return LW * Math.sin(Math.asin(o.l - 1) + o.yon * Math.max(0, o.z - S.d) * (o.hiz || 0.2));
  const s = o.sol ?? Math.min(o.l, 1);
  return LW * (s - 0.5 + (o.l == s ? -0.5 : 0.5) * Math.cos(o.yon * Math.max(0, o.z - S.d) * (o.hiz || 0.12)));
};
/* hız kademeleri: her KD metrede bir belirgin adımla hızlanır, geçiş ilk 45 metrede olur; öğretici koşu 13'ten başlayıp ısınır.
   Süre hep normal akar; oyunu zorlaştıran hız, sıklaşan engeller ve seyrekleşen zaman parçalarıdır */
const KD = 350,
  KH = Array.from({ length: 24 }, (_, i) => 19 + 31 * (1 - Math.pow(0.915, i)) + i * 0.15);
/* 24. kademeden sonra durmaz: her KU metrede bir kademe daha, hız giderek azalan adımlarla artar */
const KU = 600,
  UB = 24 * KD;
const kademe = () => (S.d < UB ? Math.floor(S.d / KD) + 1 : 25 + Math.floor((S.d - UB) / KU));
const kHiz = (k) => (k <= 24 ? KH[k - 1] : KH[23] + 13 * (1 - Math.pow(0.94, k - 24)));
const vel = () => {
  const k = kademe(),
    v = k > 1 ? lerp(kHiz(k - 1), kHiz(k), cl((S.d - (k <= 24 ? (k - 1) * KD : UB + (k - 25) * KU)) / 45)) : KH[0];
  if (S.tut) return 14;
  return ((S.ogr ? Math.min(v, 13 + Math.max(0, S.d - 128) / 12) : v) * sv.cfg.speed) / 100;
};
/* süre her zaman normal akar (saniyede 1 sn); yalnız denge ayarındaki yüzde değiştirir */
const drain = () => sv.cfg.drain / 100;
/* zorluk: 0 başlangıç, 1 yaklaşık 14. kademe */
const zor = () => cl(S.d / 4800);
/* usta bölgesi (8.400 m sonrası): hareketli engeller 0'dan 1'e sıklaşır; süre kazandıranlar azal() kadar seyrekleşir ve bu hiç durmaz */
const usta = () => cl((S.d - UB) / 16000),
  azal = () => 1 + Math.max(0, S.d - UB) / 18000;
