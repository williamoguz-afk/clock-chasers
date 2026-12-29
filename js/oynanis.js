/* ---------- hareket ---------- */
function act(a) {
  if (mode != 'run' || S.wt > 0) return;
  if ((a == 'l' && S.lane > 0) || (a == 'r' && S.lane < 2)) {
    S.lane += a == 'l' ? -1 : 1;
    sfx('sw');
    if (S.step == 0) S.did = 1;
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
  if (S.fv > 0 || S.sk < PAR.asiri || S.d - S.pan < S.v) return;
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
    pop('TURBO', Y, 1.35);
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
}
/* Solucan Deliği: %60 +300 m, %40 +150 m ve ceza */
function worm() {
  const w = Math.random() < 0.6;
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
  if (S.tut) tutor();
  else S.slow = 1;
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
  const v = vel() * (S.fv > 0 ? 1.45 : 1) * (1 - (0.3 * S.hurt) / 0.9);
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
  if (S.y > 0) {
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
  gen();
  if (S.rec && !S.rd && S.d > S.rec) {
    S.rd = 1;
    pop('Yeni rekor!', Y, 1.3);
    for (const c of [G, Y, V, C]) burst(S.x, 2.4, S.d + 3, c, 16);
    sfx('fever');
  }
  /* yeni hız kademesi */
  S.itme = Math.max(0, S.itme - dt * 0.7);
  if (kademe() > S.hk) {
    S.hk = kademe();
    S.itme = 1;
    pop('HIZ ' + S.hk, C, 1.25);
    flash('#4fd4ff', 0.22);
    sfx('hiz');
  }
  arkGec();
  /* sıradaki havai fişekler */
  if (S.fis.length) {
    S.fz2 = (S.fz2 || 0) + dt;
    while (S.fis.length && S.fz2 >= S.fis[0][0]) fisek(S.fis.shift());
  }
  const b = Math.floor(S.d / BL);
  if (b != S.b) {
    S.b = b;
    pop(BI[b % 4].n, [255, 255, 255], 0.8);
  }
  if (S.fz <= 0) S.t -= drain() * dt;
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
function tutor() {
  const d = S.d;
  S.slow = 1;
  let h = '';
  if (d < 46) {
    h = S.did && d > 22 && d < 28 ? '' : 'lr';
  } else if (d < 64.4) {
    h = 'up';
    if (d > 57 && S.y <= 0) S.slow = 0.22;
  } else if (d > 72 && d < 94.4) {
    h = 'dn';
    if (d > 89 && S.sl <= 0 && S.y <= 0) S.slow = 0.22;
  } else if (d > 100 && d < 126) h = 'gt';
  else if (d >= 128) {
    S.tut = 0;
    sv.tut = 0;
    save();
  }
  hint(h);
}
let hh = '';
function hint(h) {
  if (h == hh) return;
  hh = h;
  const e = $('hint');
  e.hidden = !h;
  e.className = 'num ' + h;
  if (!h) return;
  const ar = {
    lr: 'M8 40L34 14v16h72V14l26 26-26 26V50H34v16z',
    up: 'M70 4l34 36H82v36H58V40H36z',
    dn: 'M70 76l34-36H82V4H58v36H36z',
    gt: '',
  }[h];
  e.innerHTML =
    (ar ? `<svg width="140" height="80" viewBox="0 0 140 80"><path d="${ar}" fill="#4dffa0"/></svg>` : '') +
    { lr: 'Kaydır, topla', up: 'Zıpla', dn: 'Eğil', gt: 'Yeşili seç' }[h];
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
