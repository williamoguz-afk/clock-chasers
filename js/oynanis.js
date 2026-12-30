/* ---------- hareket ---------- */
function act(a) {
  if (mode != 'run' || S.wt > 0 || (S.dus && a != 'l' && a != 'r')) return;
  if ((a == 'l' && S.lane > 0) || (a == 'r' && S.lane < 2)) {
    S.lane += a == 'l' ? -1 : 1;
    sfx('sw');
  }
  if (a == 'u') {
    if (S.y <= 0) {
      S.vy = 9.7;
      S.y = 0.01;
      S.sl = 0;
      sfx('jump');
      ev('jump');
    } else S.buf = 0.28;
  }
  if (a == 'd') {
    if (S.y > 0) {
      S.vy = -24;
      S.dive = 1;
    } else {
      if (S.sl <= 0) ev('slide');
      S.sl = 0.68;
      sfx('slide');
    }
  }
}
function gain(n, why) {
  S.t = Math.max(0, S.t + n);
  pop((n > 0 ? '+' : '−') + Math.abs(n) + (why ? ' ' + why : ' sn'), n > 0 ? G : R, n > 0 ? 1 : 1.35);
}
function pop(s, c, k = 1) {
  for (const f of floats) if (!f.sh) f.a = Math.max(f.a, 0.5);
  floats.push({ s, c, k, a: 0, x: S.x });
}
function burst(x, y, z, c, n = 14) {
  for (let i = 0; i < n; i++)
    parts.push({ x, y, z, vx: rnd(-4, 4), vy: rnd(-1, 7), vz: rnd(2, 12), c, a: rnd(0.4, 0.9) });
}
/* havai fişek: 1,8 saniyeye yayılan yedi patlama, koşucunun önünde gökyüzünde açılır */
function havai() {
  S.fz2 = 0;
  S.fis = Array.from({ length: calm ? 2 : 7 }, (_, i) => [i * 0.3, (i % 2 ? 1 : -1) * rnd(5, 2), rnd(9.4, 6.6), [G, Y, V, C, R][(i + ri(2)) % 5]]);
}
function fisek([, x, y, c]) {
  /* iki halka: dışta renkli büyük küre, içte beyaz parıltı */
  const z = S.d + rnd(17, 12),
    n = 56,
    pr = c.map((v) => v * 1.08);
  for (let i = 0; i < n; i++) {
    const u = 1 - (2 * (i + 0.5)) / n,
      q = Math.sqrt(1 - u * u),
      a = i * 2.39996,
      ic = i % 4 == 0,
      h = ic ? rnd(4, 2) : rnd(9.5, 8);
    parts.push({ x: x + Math.cos(a) * q * h * 0.13, y: y + u * h * 0.13, z, vx: Math.cos(a) * q * h, vy: u * h + 1.5, vz: S.v * 0.3 + Math.sin(a) * q * h * 0.4, c: ic ? [215, 205, 185] : pr, a: rnd(1.1, 0.7), g: 6, b: ic ? 1.1 : 1.95 });
  }
  sfx('fisek');
}
function buzz(p) {
  try {
    navigator.vibrate && navigator.vibrate(p);
  } catch (e) {}
}
function hurt(o) {
  if (S.fv > 0) {
    burst(o.x, 1, o.z, Y, 18);
    S.cr += 5;
    sfx('smash');
    o.dead = 1;
    return;
  }
  if (S.inv > 0) return;
  if (S.sh > 0) {
    S.sh = 0;
    S.inv = 1;
    pop('Kalkan kırıldı', C);
    burst(o.x, 1, o.z, C, 20);
    sfx('smash');
    o.dead = 1;
    return;
  }
  gain(-sv.cfg.hit);
  S.hits++;
  S.clean = 0;
  S.seri = 0;
  S.sk = 0;
  S.hurt = 0.9;
  S.inv = 1.1;
  S.near = 2.6;
  shake = 1;
  burst(S.x, 1, S.d, R, 20);
  sfx('hit');
  buzz(120);
  flash('#ff2038', 0.45);
  o.dead = 1;
}
function flash(c, a) {
  if (calm) a *= 0.3;
  const e = $('flash');
  e.style.transition = 'none';
  e.style.background = c;
  e.style.opacity = a;
  requestAnimationFrame(() => {
    e.style.transition = 'opacity .4s';
    e.style.opacity = 0;
  });
}
/* 90 zaman parçası toplayınca açılan güç. Panellerle karışmasın: yanında bir panel varken bekler, yeşil panel bunu açmaz */
function combo() {
  if (S.dus || S.fv > 0 || S.sk < PAR.asiri || S.d - S.pan < S.v) return;
  if (S.o.some((o) => ['green', 'red', 'q', 'tax', 'worm'].includes(o.k) && Math.abs(o.z - S.d) < S.v * 0.9)) return;
  S.fv = 5;
  S.sk = 0;
  pop('AŞIRI YÜKLENME', Y, 1.2);
  flash('#ffd566', 0.5);
  sfx('fever');
  buzz(60);
}
function touch(o) {
  /* yarım şeritten uzaksa değmez: iki panele aynı anda girilmez */
  if (Math.abs(S.x - o.x) >= LW * (o.k == 'sar' || o.k == 'dis' ? 0.36 : 0.5)) return;
  if ((o.k == 'low' || o.k == 'dis') && S.y < 0.5) hurt(o);
  if ((o.k == 'high' || o.k == 'sar') && !(S.sl > 0 && S.y < 0.4)) hurt(o);
  if (['green', 'red', 'q', 'tax', 'worm'].includes(o.k)) S.pan = S.d;
  if (o.k == 'red') hurt(o);
  if (o.k == 'green') {
    gain(10);
    ev('gate');
    o.dead = 1;
    burst(o.x, 1.5, o.z, G, 22);
    sfx('gate');
  }
  if (o.k == 'q') {
    o.dead = 1;
    ev('q');
    const w = Math.random() < 0.5;
    gain(w ? 25 : -20);
    burst(o.x, 1.5, o.z, V, 26);
    sfx(w ? 'gate' : 'hit');
    flash(w ? '#4dffa0' : '#ff2038', 0.4);
    if (!w) shake = 0.7;
  }
  if (o.k == 'tax') {
    /* turbo: süre vermez; 5 sn boyunca hızlanır, engelleri kırar, kredi iki katı */
    S.fv = 5;
    S.itme = 1;
    burst(o.x, 1.5, o.z, Y, 34);
    flash('#ffcf52', 0.35);
    sfx('fever');
    buzz(40);
  }
  if (o.k == 'dr') {
    gain(10, 'çaldın');
    o.dead = 1;
    burst(o.x, 1.4, o.z, G, 24);
    sfx('gate');
  }
  if (o.k == 'worm') worm();
  if (o.k == 'cuk' && S.y < 0.5) dusBas();
}
/* Solucan Deliği: %60 +300 m, %40 +150 m ve ceza */
function worm() {
  const w = S.tut || Math.random() < 0.6;
  S.win = w;
  S.wt = 1.7;
  S.wv = (w ? 300 : 150) / 1.7;
  S.o = [];
  S.nz = S.d + (w ? 300 : 150) + vel() * 2;
  S.cz = S.nz;
  S.cn = 0;
  S.nw = Math.max(S.nw, S.nz + 380);
  S.y = 0;
  S.sl = 0;
  ev('worm');
  sfx('worm');
  buzz(200);
  flash('#c9a6ff', 0.7);
}
/* ---------- yerdeki delik: içine düş, gökyüzünden çık, kum saati toplayarak in ---------- */
const DUS = { sure: 3.6, boy: 52, ic: 0.5 };
function dusBas() {
  S.dus = { t: 0, v: 9 };
  S.sl = S.vy = S.y = 0;
  ev('worm');
  sfx('worm');
  buzz(120);
  flash('#7fe4ff', 0.5);
}
/* yükseklik: hızla başlar, yere yaklaşınca yavaşlar */
const dusY = (q) => DUS.boy * (1 - q) ** 1.25;
function dusGok() {
  const v = vel(),
    yol = [S.lane];
  /* kum saatleri komşu şeritler arasında kıvrılarak iner */
  while (yol.length < 12) {
    const l = yol[yol.length - 1];
    yol.push(yol.length % 2 ? l : l == 1 ? (Math.random() < 0.5 ? 0 : 2) : 1);
  }
  S.dus = { t: 0, v, u: 1 };
  S.y = DUS.boy;
  S.o = [];
  S.nz = S.cz = S.d + v * (DUS.sure + 1.5);
  S.cn = 0;
  S.nw = Math.max(S.nw, S.nz + 380);
  /* usta bölgesinde gökyüzündeki kum saatleri de seyrekleşir */
  const adet = Math.max(14, Math.round(34 / azal()));
  for (let i = 0; i < adet; i++) {
    const q = (4 + (i * 34) / adet) / 39,
      f = q * (yol.length - 1),
      a = Math.floor(f),
      o = add('sh', yol[a], S.d + v * DUS.sure * q, { y: dusY(q) + 0.9 });
    o.x = lerp(lx(yol[a]), lx(yol[a + 1] ?? yol[a]), f - a);
  }
  flash('#ffffff', 0.9);
  pop('AAAAA!', C, 1.5);
  sfx('dus');
}
function dus(dt) {
  const D = S.dus;
  D.t += dt;
  S.vy = 0;
  if (!D.u) {
    S.y = -4.5 * (D.t / DUS.ic) ** 2;
    if (D.t >= DUS.ic) dusGok();
    return;
  }
  const q = Math.min(1, D.t / DUS.sure);
  S.y = dusY(q);
  /* yukarı akan rüzgâr çizgileri */
  if (S.y > 5 && !calm) for (let i = 0; i < 2; i++) parts.push({ x: S.x + rnd(7, -7), y: S.y + rnd(1, -9), z: S.d + rnd(9, -2), vx: 0, vy: rnd(30, 18), vz: 0, g: 0, c: i ? [255, 255, 255] : [127, 228, 255], a: 0.5, b: 0.5 });
  if (q >= 1) {
    S.y = 0;
    S.dus = null;
    S.sl = 0.35;
    S.inv = 1;
    shake = 0.8;
    burst(S.x, 0.3, S.d, [127, 228, 255], 34);
    sfx('smash');
    buzz(80);
  }
}
function wormOut() {
  S.inv = 1.2;
  flash('#fff', 0.6);
  if (S.win) {
    S.cr += 50;
    pop('+300 m', G, 1.3);
    sfx('fever');
  } else if (Math.random() < 0.5) {
    gain(-10);
    sfx('hit');
    shake = 0.7;
  } else {
    pop('Zor dalga!', R, 1.2);
    sfx('hit');
    const v = vel();
    for (let i = 0; i < 4; i++) rowOf(S.nz + i * v * araS(), 1);
    S.nz += 5 * v * araS();
  }
}

/* drone yolundaki kapı ve engellerin içinden geçmez, üstlerinden aşar */
function droneY(o) {
  let y = 1.3;
  for (const e of S.o) {
    const m = e.z - o.z;
    if (m > -2.5 && m < 8 && Math.abs(e.x - o.x) < 1.9 && !e.dead)
      if (['low', 'dis', 'mag', 'chip'].includes(e.k)) y = Math.max(y, 2.5);
      else if (['red', 'green', 'high', 'q', 'tax', 'worm', 'sar'].includes(e.k)) y = 3.75;
  }
  return y;
}
function step(dt) {
  S.sn += dt;
  if (S.tut) {
    tutor(dt);
    if (!S.tut) return;
  } else S.slow = 1;
  if (S.wt > 0) {
    S.wt -= dt;
    S.d += S.wv * dt;
    S.cr += S.wv * dt * 0.45;
    S.v = vel();
    S.x += (lx(S.lane) - S.x) * 0.2;
    S.ph += dt * 9;
    S.hd = 6.6;
    if (S.wt <= 0) {
      S.wt = 0;
      S.b = Math.floor(S.d / BL);
      wormOut();
    }
    return;
  }
  dt *= S.slow;
  for (const k of ['hurt', 'inv', 'buf', 'mg', 'sh', 'fz']) S[k] = Math.max(0, S[k] - dt);
  const wasF = S.fv > 0;
  S.fv = Math.max(0, S.fv - dt);
  if (wasF && !S.fv) S.inv = Math.max(S.inv, 0.8);
  const v = S.dus ? S.dus.v : vel() * (S.fv > 0 ? 1.45 : 1) * (1 - (0.3 * S.hurt) / 0.9);
  S.v = v;
  const d0 = S.d;
  S.d += v * dt;
  /* kredi koşulan süreye göredir: hız arttıkça karakterler çabucak açılmasın */
  S.cr += (v / vel()) * 12 * dt * (S.fv > 0 ? 2 : 1);
  S.ph += v * dt * 0.78;
  S.clean += v * dt;
  ev('clean', Math.floor(S.clean), 1);
  /* temiz koşu: çarpmadan geçen her bölümde süre ödülü; bölüm her seferinde uzar */
  if (S.clean >= S.seri * 150 * (S.seri + 3) + 300) {
    S.seri++;
    gain(5, 'temiz koşu');
    sfx('gate');
  }
  S.x += cl(lx(S.lane) - S.x, -1, 1) * Math.min(1, dt * 17);
  if (S.dus) dus(dt);
  else if (S.y > 0) {
    S.vy -= 27 * dt;
    S.y += S.vy * dt;
    if (S.y <= 0) {
      S.y = 0;
      S.vy = 0;
      if (S.dive) {
        S.sl = 0.55;
        sfx('slide');
        ev('slide');
      }
      S.dive = 0;
      if (S.buf > 0) act('u');
    }
  }
  S.sl = Math.max(0, S.sl - dt);
  for (const o of S.o) {
    if (o.k == 'dr') {
      o.z += v * 0.5 * dt;
      o.ht += dt;
      if (o.ht > 1.1 && o.z - S.d > 9) {
        o.ht = 0;
        o.l = cl(o.l + (Math.random() < 0.5 ? -1 : 1), 0, 2);
      }
      o.x += (lx(o.l) - o.x) * Math.min(1, dt * 7);
      o.y += (droneY(o) - o.y) * Math.min(1, dt * 7);
    }
    if ((o.k == 'sh' || o.k == 'chip') && S.mg > 0 && o.z - S.d < 13 && o.z > S.d - 1) {
      const q = Math.min(1, dt * 9);
      o.x += (S.x - o.x) * q;
      o.y += (S.y + 0.9 - o.y) * q;
    }
    if (o.k == 'dis' || o.k == 'sar') o.x = enine(o);
    if (o.dead) continue;
    if (o.k == 'sh' || o.k == 'chip' || o.k == 'mag') {
      if (Math.abs(o.z - S.d) < 0.9 && Math.abs(o.x - S.x) < 1.05 && Math.abs(o.y - 0.9 - S.y) < 1.15) {
        o.dead = 1;
        burst(o.x, o.y, o.z, o.k == 'sh' ? G : o.k == 'mag' ? R : C, o.k == 'sh' ? 5 : 24);
        if (o.k == 'sh') {
          S.t += PAR.sn;
          S.cr += PAR.kr;
          S.sk++;
          ev('sh');
          const es = floats.find((f) => f.sh && f.a < 0.5),
            tp = (es ? es.sh : 0) + PAR.sn;
          floats = floats.filter((f) => !f.sh);
          floats.push({ s: '+' + tp.toFixed(1).replace('.', ','), c: G, k: 0.7, a: 0, x: S.x, sh: tp });
          sfx('sh');
          combo();
        } else if (o.k == 'mag') {
          S.mg = MAGT[sv.up.m - 1];
          pop('Mıknatıs!', C, 1.1);
          ev('mag');
          sfx('gate');
          buzz(40);
        } else {
          sv.chip++;
          save();
          pop('+1 Kronos Çipi', C);
          sfx('fever');
        }
      }
    } else if (!o.done && o.z <= S.d && (o.z > d0 - 0.01 || o.k == 'dr')) {
      o.done = 1;
      touch(o);
      if (S.wt > 0) return;
    }
  }
  combo();
  S.o = S.o.filter((o) => !o.dead && o.z + (o.len || 0) > S.d - 7);
  if (!S.tut) gen();
  if (S.rec && !S.rd && S.d > S.rec) {
    S.rd = 1;
    pop('Yeni rekor!', Y, 1.3);
    for (const c of [G, Y, V, C]) burst(S.x, 2.4, S.d + 3, c, 16);
    sfx('fever');
  }
  /* yeni hız kademesi */
  S.itme = Math.max(0, S.itme - dt * 0.7);
  if (!S.tut && kademe() > S.hk) {
    S.hk = kademe();
    S.itme = 1;
    pop('HIZ ' + S.hk, C, 1.25);
    flash('#4fd4ff', 0.22);
    sfx('hiz');
  }
  if (!S.tut) arkGec();
  /* sıradaki havai fişekler */
  if (S.fis.length) {
    S.fz2 = (S.fz2 || 0) + dt;
    while (S.fis.length && S.fz2 >= S.fis[0][0]) fisek(S.fis.shift());
  }
  const b = Math.floor(S.d / BL);
  if (b != S.b && !S.tut) {
    S.b = b;
    pop(BI[b % 4].n, [255, 255, 255], 0.8);
  }
  if (S.fz <= 0 && !S.tut) S.t -= drain() * dt;
  /* havadayken yakalanılmaz */
  if (S.dus) S.t = Math.max(S.t, 1);
  S.near = Math.max(0, S.near - dt);
  if (S.t < 10 && S.t > 0) {
    S.pt += dt;
    ev('panic', Math.floor(S.pt), 1);
  } else S.pt = 0;
  const want = S.t < 15 ? lerp(1.9, 3.1, cl(S.t / 15)) : S.near > 0 ? 3.1 : 6.6;
  S.hd = lerp(S.hd, want, Math.min(1, dt * 1.8));
  S.hs = lerp(S.hs, S.x > 0.6 ? -1.7 : 1.7, Math.min(1, dt * 4));
  if (S.t <= 0) {
    S.t = 0;
    end();
  }
}
/* ---------- öğretici: yalnız ilk açılışta, dersler tek tek gelir ----------
   b: başlık, y: açıklama, r: renkli etiket [yazı, renk], ok: el hareketi, kur(z): dersin nesneleri, hedef şeridi döndürebilir
   gerek: engelin önünde beklenen hareket, bitti: ders tamam mı. Yanlış yapan ceza almaz, ders yeniden gelir */
const yanSerit = () => (S.lane == 1 ? (Math.random() < 0.5 ? 0 : 2) : 1);
const DERS = [
  { b: 'Sola kaydır', y: 'Parmağını sola kaydır, şerit değiştir', ok: 'l', bitti: () => S.lane < 1 },
  { b: 'Sağa kaydır', y: 'Şimdi de sağa', ok: 'r', bitti: () => S.lane > 0 },
  {
    b: 'Kum saatlerini topla',
    y: 'Her biri süreni uzatır',
    kur(z) {
      const l = yanSerit();
      for (let i = 0; i < 8; i++) add('sh', l, z + i * 2.4);
      S.dz = z + 18;
      return l;
    },
    once: 25,
    bitti: () => S.sk > 3,
  },
  {
    b: 'Zıpla',
    y: 'Alçak engelde yukarı kaydır',
    ok: 'u',
    kur(z) {
      for (let l = 0; l < 3; l++) add('low', l, z);
    },
    gerek: () => S.y > 0,
  },
  {
    b: 'Eğil',
    y: 'Yüksek engelde aşağı kaydır',
    ok: 'd',
    kur(z) {
      for (let l = 0; l < 3; l++) add('high', l, z);
    },
    gerek: () => S.sl > 0,
  },
  {
    b: 'Dişli',
    y: 'Üstünden zıpla ya da boş şeride geç',
    ok: 'u',
    kur(z) {
      add('dis', S.lane, z, { sol: Math.min(S.lane, 1), yon: 1, hiz: 0.2 });
    },
    gerek: (o) => S.y > 0 || S.lane != o.l,
  },
  {
    b: 'Sarkaç',
    y: 'Altından eğil ya da boş şeride geç',
    ok: 'd',
    kur(z) {
      add('sar', S.lane, z, { yon: 1, hiz: 0.2 });
    },
    gerek: (o) => S.sl > 0 || S.lane != o.l,
  },
  {
    b: 'Yeşil iyi, kırmızı kötü',
    y: 'Yeşil süre verir, kırmızı süre alır',
    r: [
      ['+10', '#2fe08d'],
      ['−15', '#ff3850'],
    ],
    kur(z) {
      const y = yanSerit();
      for (let l = 0; l < 3; l++) add(l == y ? 'green' : 'red', l, z);
      return y;
    },
  },
  {
    b: 'Turbo paneli',
    y: '5 saniye hızlanır, her şeyi kırarsın',
    r: [['TURBO', '#ffb52e']],
    kur(z) {
      const l = yanSerit();
      add('tax', l, z, { len: 12 });
      for (let i = 0; i < 3; i++) for (let q = 0; q < 3; q++) add((i + q) % 2 ? 'low' : 'high', q, z + 20 + i * 15);
      S.dz = z + 52;
      return l;
    },
    bitti: () => S.d > S.dz,
  },
  {
    b: 'Soru işareti',
    y: 'Şansına: +25 ya da −20 saniye',
    r: [['?', '#b260ff']],
    kur(z) {
      const l = yanSerit();
      add('q', l, z);
      return l;
    },
  },
  {
    b: 'Solucan Deliği',
    y: 'Seni ileri ışınlar, bazen de ceza çıkar',
    kur(z) {
      const l = yanSerit();
      add('worm', l, z);
      return l;
    },
    bitti: () => S.solu && S.wt <= 0,
  },
  {
    uc: 1,
    b: 'Yerdeki solucan deliği',
    y: 'İçine düş, gökyüzünden kum saati toplayarak in',
    kur(z) {
      const l = yanSerit();
      add('cuk', l, z);
      return l;
    },
    bitti: () => S.solu && !S.dus,
  },
  { b: 'Hazırsın!', y: 'Süren biterse Zaman Avcısı yakalar. Şimdi gerçek koşu!', son: 3 },
];
/* yerdeki delik yalnız 3B çizimde var */
const dersler = () => DERS.filter((q) => !q.uc || uc.ok);
function ogrBitir(f) {
  sv.tut = 0;
  save();
  hint('');
  f();
}
/* öğretici biter bitmez gerçek koşu sıfırdan başlar, ilk koşu biraz ağırdan ısınır */
function ogrKos() {
  start();
  S.ogr = 1;
}
function dersKur() {
  const D = dersler()[S.step];
  S.o = [];
  S.dz = S.d + 34;
  S.dh = S.hits;
  S.solu = 0;
  S.sk = 0;
  S.hedef = D.kur ? (D.kur(S.dz) ?? -1) : -1;
  S.kuruldu = 1;
  S.ds = 0;
}
function tutor(dt) {
  const D = dersler()[S.step];
  S.slow = 1;
  /* öğreticide süre akmaz, ceza birikmez */
  S.t = Math.max(S.t, 40);
  S.clean = 0;
  if (S.ara > 0) {
    S.ara -= dt;
    if (S.ara > 0) return;
    if (S.gecti) S.step++;
    S.gecti = 0;
    dersKur();
    return;
  }
  if (!S.kuruldu) dersKur();
  S.ds += dt;
  if (D.son) {
    hint('son', dersKart(D));
    if (S.ds > D.son) ogrBitir(ogrKos);
    return;
  }
  if (S.wt > 0 || S.dus) {
    S.solu = 1;
    return hint('');
  }
  const o = S.o.find((q) => !q.done && !q.dead && q.k != 'sh'),
    m = o ? o.z - S.d : 99,
    ys = S.hedef >= 0 && !S.fv && S.lane != S.hedef && S.d < S.dz,
    ok = ys ? (S.hedef < S.lane ? 'l' : 'r') : S.hedef >= 0 ? '' : D.ok || '';
  hint(S.step + ok, dersKart(D, ok));
  /* doğru hareket gelene kadar engelin önünde neredeyse durur */
  if (o && ((D.gerek && m < 5.2 && !D.gerek(o)) || (ys && m < 8))) S.slow = 0.03;
  if (ys && D.once && S.d > S.dz - D.once) S.slow = 0.03;
  const vur = S.hits > S.dh,
    gec = D.bitti ? D.bitti() : !!D.kur && S.d > S.dz + 1.5;
  if (gec && !vur) {
    S.gecti = 1;
    S.ara = 1;
    S.fv = 0;
    sfx('gate');
    hint('ok', '<div class="dk iyi"><b>Harika!</b></div>');
  } else if (vur || (D.kur && S.d > S.dz + 3 && !S.solu && S.o.length < 1)) {
    S.ara = 1.2;
    hint('yine', '<div class="dk"><b>Olsun, bir daha!</b></div>');
  }
}
/* ders kartı: kaçıncı ders, el hareketi, renkli etiketler, başlık ve açıklama */
const dersKart = (D, ok = '') =>
  `<div class="dk"><small>${S.step + 1} / ${dersler().length}</small>` +
  (ok ? `<svg class="ok ${ok}" width="64" height="40" viewBox="0 0 64 40"><g transform="rotate(${{ l: 180, r: 0, u: -90, d: 90 }[ok]} 32 20)"><path d="M14 14h20V4l18 16-18 16V26H14z" fill="#4dffa0"/></g></svg>` : '') +
  (D.r ? `<p>${D.r.map((q) => `<i style="--k:${q[1]}">${q[0]}</i>`).join('')}</p>` : '') +
  `<b>${D.b}</b><span>${D.y}</span></div>`;
let hh = '';
function hint(h, ic = '') {
  $('ogrG').hidden = !S.tut || !h;
  if (h == hh) return;
  hh = h;
  const e = $('hint');
  e.hidden = !h;
  e.innerHTML = ic;
}
function pow(k) {
  if (mode != 'run' || S.tut || S.wt > 0) return;
  if (k == 's') {
    if (S.sh > 0 || sv.sh < 1) return;
    sv.sh--;
    S.sh = SHT[sv.up.k - 1];
    pop('Kalkan', C);
    ev('shield');
  }
  if (k == 'f') {
    if (S.fz > 0 || sv.fz < 1) return;
    sv.fz--;
    S.fz = 10;
    pop('Süre dondu', C, 1.1);
    flash('#8fe4ff', 0.4);
    ev('freeze');
  }
  if (k == 'm') {
    if (S.t <= 11 || S.mg > 0) return;
    gain(-10, 'mıknatıs');
    S.mg = MAGT[sv.up.m - 1];
  }
  save();
  sfx('gate');
}
