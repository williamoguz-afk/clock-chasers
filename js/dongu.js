/* ---------- kare ---------- */
let ucKirli = true;
/* havada beliren yazılar */
/* yazı bir kez hazırlanır, sonra resim olarak basılır: parlama efekti her karede hesaplanmaz */
const yzC = new Map();
function yaziResmi(f) {
  const s = ce(f.s),
    k = f.s + f.c;
  let c = yzC.get(k);
  if (c) return c;
  const px = 64,
    x = document.createElement('canvas'),
    q = x.getContext('2d'),
    ft = `800 ${px}px ${FN}`;
  q.font = ft;
  c = { x, w: q.measureText(s).width / px };
  x.width = Math.ceil((c.w + 1.2) * px);
  x.height = px * 2;
  q.font = ft;
  q.textAlign = 'center';
  q.textBaseline = 'middle';
  q.lineJoin = 'round';
  q.lineWidth = px * 0.16;
  q.setTransform(1, 0, -0.14, 1, x.width / 2, px);
  if (!f.sh) {
    q.shadowColor = rgb(f.c);
    q.shadowBlur = px * 0.4;
  }
  q.strokeStyle = rgb(mix(f.c, [4, 8, 24], 0.78), 0.9);
  q.strokeText(s, 0, 0);
  q.shadowBlur = 0;
  const d = q.createLinearGradient(0, -px * 0.4, 0, px * 0.42);
  d.addColorStop(0, '#fff');
  d.addColorStop(0.45, rgb(mix(f.c, [255, 255, 255], 0.55)));
  d.addColorStop(1, rgb(f.c));
  q.fillStyle = d;
  q.fillText(s, 0, 0);
  if (yzC.size > 60) yzC.delete(yzC.keys().next().value);
  yzC.set(k, c);
  return c;
}
function yazilar(u) {
  /* yeniden eskiye: her yeni yazı eskileri bir satır yukarı iter, üst üste binmezler; panellerin üstünde kalıp onları kapatmazlar */
  let ust = 1e9;
  for (let i = floats.length - 1; i >= 0; i--) {
    const f = floats[i],
      p = uc.ok ? ucP(f.x * 0.7, 2.75 + f.a * 1.7, 0) : P(f.x * 0.7, 2.9 + f.a * 1.9, CB),
      k = f.a < 0.12 ? (f.a / 0.12) * 1.25 : 1.25 - cl((f.a - 0.12) / 0.1) * 0.25,
      r = yaziResmi(f),
      px = Math.min(H * (uc.ok ? 0.05 : 0.062) * f.k * k, (u * 0.9) / r.w);
    if (px < 1) continue;
    const hw = (r.w * px) / 2 + 8,
      /* kum saati yazısı süre sayacının altında çıkar: yoldaki panellerin üstüne denk gelmez */
      x = f.sh ? W / 2 : cl(p[0], hw, W - hw),
      y = f.sh ? (S.tut ? H * 0.37 : 132) : Math.min(p[1], ust, H * (S.tut ? 0.37 : 0.29)),
      o = px / 64;
    if (!f.sh) ust = y - px * 1.15;
    g.globalAlpha = cl((1.1 - f.a) * 3);
    g.drawImage(r.x, x - (r.x.width * o) / 2, y - (r.x.height * o) / 2, r.x.width * o, r.x.height * o);
  }
  g.globalAlpha = 1;
}
function draw() {
  if (uc.ok) {
    ucCiz();
    const kirli = floats.length > 0 || mode == 'dead';
    if (kirli || ucKirli) g.clearRect(0, 0, W, H);
    ucKirli = kirli;
    if (floats.length) yazilar(Math.min(W, H * 0.62));
    if (mode == 'dead') {
      g.fillStyle = `rgba(20,2,8,${cl(S.catch * 0.5, 0, 0.55)})`;
      g.fillRect(0, 0, W, H);
    }
    return;
  }
  const sh = calm ? 0 : shake;
  cx = W / 2 + (Math.random() - 0.5) * sh * W * 0.05;
  hz = H * 0.35 + (Math.random() - 0.5) * sh * H * 0.02;
  const q = cl(((S.d % BL) - BL + 40) / 40),
    i = Math.floor(S.d / BL) % 4,
    A = BI[i],
    B = BI[(i + 1) % 4];
  for (const k in A) if (k != 'n') pal[k] = mix(A[k], B[k], q);
  bx = Math.sin(S.d * 0.006) * 0.0007;
  cam = S.x * 0.62;
  const wm = S.wt > 0 && mode != 'menu';
  if (wm) {
    tunnel();
    runner();
  } else {
    bg();
    const L = S.o
      .map((o) => ({ z: o.z - S.d + CB, f: D[o.k], o }))
      .filter((a) => (a.z > 0.7 && a.z < 104) || a.o.k == 'tax');
    if (mode != 'menu') L.push({ z: CB, f: runner }, { z: CB - S.hd, f: hunter });
    const sr = siradaki();
    if (sr.m && sr.m < S.d + 95) {
      const z = sr.m - S.d + CB;
      L.push({
        z,
        f() {
          if (z < 0.7) return;
          const c = [127, 227, 255];
          flat(-3.35, 3.35, 0.02, z, z + 0.5, rgb(c, 0.8));
          for (const s of [-1, 1]) {
            const p = P(s * 3.5, 0, z);
            line(p, P(s * 3.5, 4.4, z), 0.1 * p[2], rgb(c));
          }
          face(-3.5, 3.5, 3.9, 4.9, z, rgb([10, 50, 66], 0.85));
          txt((sr.ad || 'Rekorun') + ': ' + sr.m + ' m', 0, 4.38, z, 0.78, rgb(c));
        },
      });
    }
    for (const a of parts)
      L.push({
        z: a.z - S.d + CB,
        f(o, z) {
          if (z < 0.7) return;
          const p = P(a.x, a.y, z),
            s = 0.13 * p[2];
          g.fillStyle = rgb(a.c, cl(a.a * 2));
          g.fillRect(p[0] - s / 2, p[1] - s / 2, s, s);
        },
      });
    L.sort((a, b) => b.z - a.z);
    let n = 0;
    const i0 = Math.floor((S.d - CB) / SEG),
      i1 = i0 + 26;
    const zi = (i) => i * SEG - S.d + CB;
    let near = 0;
    for (let i = i1; i >= i0; i--) {
      const z = zi(i);
      if (z > 56) road(i, z);
      else if (!near) {
        near = 1;
        for (let j = i; j >= i0; j--) road(j, zi(j));
      }
      if (i % 3 == 0) side(i / 3, z);
      while (n < L.length && L[n].z >= z) {
        L[n].f(L[n].o, L[n].z);
        n++;
      }
    }
    while (n < L.length) {
      L[n].f(L[n].o, L[n].z);
      n++;
    }
  }
  const bt = A.t,
    u = Math.min(W, H * 0.62);
  if (!wm && (bt == 'm' || bt == 'a' || S.fv > 0)) {
    g.lineCap = 'butt';
    g.beginPath();
    for (const r of rain) {
      if (S.fv > 0) {
        const a = r[0] * 6.3,
          d = (r[1] + T * 2.4) % 1;
        const R0 = H * (0.18 + d * 0.6);
        g.moveTo(cx + Math.cos(a) * R0, hz + Math.sin(a) * R0);
        g.lineTo(cx + Math.cos(a) * R0 * 1.18, hz + Math.sin(a) * R0 * 1.18);
      } else {
        if (bt == 'a' && r[2] > 0.4) continue;
        const y = ((r[1] + T * (1.5 + r[2])) % 1.1) * H,
          x = r[0] * W + (((r[0] * W - cx) * y) / H) * 0.4;
        g.moveTo(x, y);
        g.lineTo(x + (x - cx) * 0.03, y + H * 0.045);
      }
    }
    g.lineWidth = S.fv > 0 ? 2.5 : 1.3;
    g.strokeStyle = S.fv > 0 ? rgb(Y, 0.65) : bt == 'a' ? 'rgba(255,150,140,.35)' : 'rgba(200,240,240,.33)';
    g.stroke();
  }
  yazilar(u);
  if (mode == 'menu') {
    const t = g.createLinearGradient(0, 0, 0, H * 0.4);
    t.addColorStop(0, 'rgba(6,10,26,.95)');
    t.addColorStop(0.7, 'rgba(6,10,26,.72)');
    t.addColorStop(1, 'rgba(6,10,26,0)');
    g.fillStyle = t;
    g.fillRect(0, 0, W, H * 0.4);
    const q = g.createLinearGradient(0, H * 0.6, 0, H);
    q.addColorStop(0, 'rgba(6,10,26,0)');
    q.addColorStop(1, 'rgba(6,10,26,.9)');
    g.fillStyle = q;
    g.fillRect(0, H * 0.6, W, H * 0.4);
    stage();
  }
  if (mode == 'dead') {
    g.fillStyle = `rgba(20,2,8,${cl(S.catch * 0.5, 0, 0.55)})`;
    g.fillRect(0, 0, W, H);
  }
}
let last = {};
const put = (k, v, f) => {
  if (last[k] !== v) {
    last[k] = v;
    f(v);
  }
};
let hudN = 0;
function hud() {
  const s = S.t.toFixed(2).split('.');
  /* saniye yazısı her karede değil, üç karede bir yazılır */
  if (hudN++ % 3 == 0 || mode != 'run') {
    put('ts', s[0], (v) => ($('ckS').textContent = v));
    put('tk', s[1], (v) => ($('ckK').textContent = '.' + v));
  }
  put('lo', S.t < 10, (v) => {
    $('clock').classList.toggle('low', v);
  });
  put('vg', S.t < 10 && (mode == 'run' || mode == 'dead'), (v) => $('vig').classList.toggle('on', v));
  put('d', Math.floor(S.d), (v) => ($('dist').textContent = v));
  put('c', S.tot + val(), (v) => ($('cr').textContent = nf(v)));
  put(
    'f',
    Math.round((S.fv > 0 ? S.fv / 5 : Math.min(1, S.sk / PAR.asiri)) * 100),
    (v) => ($('fv').firstElementChild.style.width = v + '%'),
  );
  put('ic', S.fz > 0, (v) => $('clock').classList.toggle('ice', v));
  put(
    'r',
    S.fz > 0
      ? 'Süre donduruldu: ' + Math.ceil(S.fz) + ' sn'
      : S.fv > 0
        ? 'Her şeyi kır!'
        : '',
    (v) => ($('rate').lastElementChild.textContent = v),
  );
  put('hk', S.hk, (v) => ($('rate').firstElementChild.textContent = 'HIZ ' + v));
  const q = S.wt <= 0;
  put('bs', (!S.tut && q && sv.sh > 0) || S.sh > 0, (v) => ($('bS').disabled = !v));
  put('bf', (!S.tut && q && sv.fz > 0) || S.fz > 0, (v) => ($('bF').disabled = !v));
  put('bm', (!S.tut && q && S.t > 11) || S.mg > 0, (v) => ($('bM').disabled = !v));
  put(
    'ns',
    S.sh > 0 ? Math.ceil(S.sh) + ' sn' : sv.sh + ' adet',
    (v) => ($('bS').querySelector('em').textContent = v),
  );
  put(
    'nf',
    S.fz > 0 ? Math.ceil(S.fz) + ' sn' : sv.fz + ' adet',
    (v) => ($('bF').querySelector('em').textContent = v),
  );
  put(
    'nmg',
    S.mg > 0 ? Math.ceil(S.mg) + ' sn' : '−10 sn',
    (v) => ($('bM').querySelector('em').textContent = v),
  );
  put('as', S.sh > 0, (v) => $('bS').classList.toggle('act', v));
  put('af', S.fz > 0, (v) => $('bF').classList.toggle('act', v));
  put('am', S.mg > 0, (v) => $('bM').classList.toggle('act', v));
}
function tick(dt) {
  T += dt;
  shake = Math.max(0, shake - dt * 2.6);
  if (mode == 'run') {
    step(dt);
    music();
    trl.push([S.d, S.x, S.y]);
    while (trl.length && S.d - trl[0][0] > 5) trl.shift();
  } else if (mode == 'menu') {
    S.d = (S.d + 9 * dt) % 990;
    S.ph += 9 * dt * 0.78;
    S.hd = 6.6;
    S.inv = 0;
    S.t = 60;
  } else if (mode == 'dead') {
    S.catch += dt;
    S.hd = lerp(S.hd, 0.55, Math.min(1, dt * 4));
  }
  if (mode != 'pause') {
    for (const a of parts) {
      a.a -= dt;
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      a.z += (a.vz + (mode == 'run' ? S.v * 0.7 : 0)) * dt;
      a.vy -= (a.g ?? 14) * dt;
    }
    parts = parts.filter((a) => a.a > 0);
    for (const f of floats) f.a += dt;
    floats = floats.filter((f) => f.a < 1.1);
  }
  hud();
}
let ps = 1,
  slow = 0;
function size() {
  const r = Math.min(devicePixelRatio || 1, uc.ok ? 1.5 : 2) * ps;
  W = innerWidth;
  H = innerHeight;
  cv.width = W * r;
  cv.height = H * r;
  g.setTransform(r, 0, 0, r, 0, 0);
  F = Math.min(H * 0.6, W * 1.18);
  ucBoyut();
}
addEventListener('resize', () => {
  size();
  place();
});
document.fonts && document.fonts.ready.then(place);
for (let i = 0; i < 70; i++) rain.push([Math.random(), Math.random(), Math.random()]);
/* sv.gfx: 2 yüksek, 1 orta, 0 eski 2B çizim */
if (sv.gfx !== 0) {
  /* 1 orta: hızlı basamaktan başlar; 2 yüksek: telefonda 1, bilgisayarda 0 */
  uc.kad = Math.max(sv.kd || 0, ucTaban());
  ucKur();
}
$('c3').hidden = !uc.ok;
if (!uc.ok) $('yuk').remove();
size();
home();
let tp = 0;
function loop(t) {
  /* 120 Hz ekranda 60 kare yeter: telefon ısınmaz, akış düzgün kalır */
  if (uc.ok && t - tp < 10) return requestAnimationFrame(loop);
  const raw = (t - tp) / 1000;
  tp = t;
  if (!window.__stop && $('sheet').hidden) {
    tick(Math.min(0.034, Math.max(0, raw)));
    draw();
    if (raw > 0.024 && raw < 0.2) slow++;
    else slow = Math.max(0, slow - 1);
    if (uc.ok) ucOlc(raw * 1000);
    else if (slow > 50 && ps > 0.5) {
      ps *= 0.8;
      slow = 0;
      size();
    }
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
donus();
window.oyun = {
  worm,
  home,
  open,
  place,
  CH,
  show,
  pow,
  end,
  pickW,
  get S() {
    return S;
  },
  get mode() {
    return mode;
  },
  act,
  tick,
  draw,
  start,
  sv,
  revive,
  LW,
};
