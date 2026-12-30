/* ---------- çevre ---------- */
const sky = [...Array(46)].map((_, i) => [0.25 + hs(i) * 0.75, hs(i + 90)]);
function bg() {
  const q = g.createLinearGradient(0, 0, 0, hz * 1.15);
  q.addColorStop(0, rgb(pal.a));
  q.addColorStop(1, rgb(pal.b));
  g.fillStyle = q;
  g.fillRect(0, 0, W, H);
  const u = Math.min(W, H * 0.62),
    r = u * 0.31,
    mx = cx - bx * 9000,
    my = hz - r * 0.42,
    low = S.t < 10 && mode != 'menu',
    mc = low ? R : mix([246, 238, 214], pal.b, 0.12);
  g.fillStyle = rgb(mc, 0.13);
  g.beginPath();
  g.arc(mx, my, r * 1.22, 0, 7);
  g.fill();
  g.fillStyle = rgb(mc);
  g.beginPath();
  g.arc(mx, my, r, 0, 7);
  g.fill();
  g.fillStyle = rgb(mix(mc, pal.b, 0.35));
  g.beginPath();
  g.arc(mx, my, r, 0.3, Math.PI * 0.95);
  g.arc(mx - r * 0.12, my - r * 0.12, r * 0.97, Math.PI * 0.95, 0.3, true);
  g.fill();
  const dk = rgb(mix(pal.a, [0, 0, 0], 0.2), 0.8);
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30,
      k = i % 5 ? 0.93 : 0.84;
    line(
      [mx + Math.sin(a) * r * k, my - Math.cos(a) * r * k],
      [mx + Math.sin(a) * r * 0.97, my - Math.cos(a) * r * 0.97],
      r * (i % 5 ? 0.012 : 0.03),
      dk,
    );
  }
  const s = mode == 'menu' ? T * 0.6 : S.t,
    a1 = (s / 60) * Math.PI * 2,
    a2 = (s / 12) * Math.PI * 2;
  g.lineCap = 'round';
  line([mx, my], [mx + Math.sin(a2) * r * 0.5, my - Math.cos(a2) * r * 0.5], r * 0.06, dk);
  line(
    [mx - Math.sin(a1) * r * 0.15, my + Math.cos(a1) * r * 0.15],
    [mx + Math.sin(a1) * r * 0.76, my - Math.cos(a1) * r * 0.76],
    r * 0.035,
    dk,
  );
  g.lineCap = 'butt';
  for (let L = 0; L < 2; L++) {
    g.fillStyle = rgb(mix(pal.b, pal.a, 0.3 + L * 0.3));
    const w = u * (0.085 + 0.03 * L),
      off = (((-bx * (9000 + L * 5000) + cam * -4) % (w * 46)) + w * 46) % (w * 46);
    for (let i = 0; i < 46; i++) {
      let x = i * w + off;
      if (x > w * 45) x -= w * 46;
      if (x > W) continue;
      const q = sky[(i + L * 17) % 46],
        h = q[0] * u * (0.26 - L * 0.1);
      g.fillRect(x, hz - h, w * (0.7 + q[1] * 0.32), h + H * 0.1);
      if (q[1] > 0.7) g.fillRect(x + w * 0.3, hz - h * 1.25, w * 0.06, h * 0.3);
    }
  }
}
const SG = ['SAAT', 'TAMİR', 'BORÇ', 'GECE', '24', 'METRO', 'OTEL', 'REHİN'].map(ce);
function side(i, z) {
  const wz = i * 12,
    b = bio(wz),
    z0 = z,
    z1 = z + 12;
  if (z1 < 0.7) return;
  const k = { m: 0, s: 2, a: 3, g: 4 }[b.t];
  for (const s of [-1, 1]) {
    const h = hs(i * 2 + s),
      h2 = hs(i * 5 + s * 3 + 9);
    if (k == 4) {
      /* boşlukta kayan bloklar */
      for (let j = 0; j < 3; j++) {
        const q = hs(i * 7 + j * 13 + s),
          X = s * (6.4 + q * 5),
          y = -1 + hs(i * 3 + j * 5 + s) * 9 + Math.sin(T * 1.3 + i + j) * 0.4,
          w = 0.7 + hs(i + j * 31) * 1.7,
          zz = z0 + j * 4;
        if (zz < 0.9) continue;
        const sl = Math.sin(T * 7 + i * 2 + j) > 0.75 ? 0.35 : 0.1;
        face(X - w - sl, X + w - sl, y, y + w * 1.7, zz, fog([60, 240, 255], zz, 0.55));
        face(X - w + sl, X + w + sl, y, y + w * 1.7, zz, fog([255, 60, 220], zz, 0.55));
        box(X - w, X + w, y, y + w * 1.7, zz, zz + w, mix(b.w, [0, 0, 0], q * 0.4));
        if (q > 0.5) face(X - w * 0.6, X + w * 0.2, y + w * 0.6, y + w * 0.8, zz, fog(b.li, zz));
      }
      continue;
    }
    const X = s * (6.2 + h2 * 1.2),
      X2 = s * 13,
      ht = k == 0 ? 6 + h * 7 : k == 2 ? 14 : 5 + h * 9,
      c = mix(b.w, [0, 0, 0], h * 0.3);
    wall(X, 0, ht, z0, z1 - 1.2, fog(c, z0));
    if (z0 > 0.7) face(Math.min(X, X2), Math.max(X, X2), 0, ht, z0, fog(mix(c, b.li, 0.1), z0));
    if (k != 2)
      for (let y = 1.6, j = 0; y < ht - 1; y += 1.7, j++) {
        const q = hs(i * 7 + j * 3 + s);
        if (q > 0.35) {
          const a = 1 + q * 4,
            l = 2 + hs(q * 99) * 5;
          wall(
            X * 0.998,
            y,
            y + 0.75,
            z0 + a,
            Math.min(z1 - 1.6, z0 + a + l),
            fog(b.li, z0, q > 0.8 ? 0.95 : 0.38),
          );
        }
        if (q < 0.5 && z0 > 0.7)
          face(
            Math.min(X + s * 0.8, X + s * (1.6 + q * 4)),
            Math.max(X + s * 0.8, X + s * (1.6 + q * 4)),
            y,
            y + 0.75,
            z0,
            fog(b.li, z0, 0.4),
          );
      }
    if (k == 2 && z0 > 0.7) {
      /* çarklar */ const p = P(X - s * 0.4, 3 + h * 5, z0),
        r = (1.5 + h2 * 1.4) * p[2],
        n = 12,
        a = S.d * 0.12 * (i % 2 ? 1 : -1);
      g.beginPath();
      for (let j = 0; j < n * 4; j++) {
        const t = a + (j * Math.PI) / n / 2,
          q = j % 4 < 2 ? r : r * 0.82;
        g.lineTo(p[0] + Math.cos(t) * q, p[1] + Math.sin(t) * q);
      }
      g.closePath();
      g.fillStyle = fog([214, 150, 72], z0);
      g.fill();
      g.beginPath();
      g.arc(p[0], p[1], r * 0.6, 0, 7);
      g.fillStyle = fog([112, 70, 38], z0);
      g.fill();
      g.lineCap = 'butt';
      for (let j = 0; j < 3; j++) {
        const t = a + (j * Math.PI) / 3;
        line(
          [p[0] - Math.cos(t) * r * 0.7, p[1] - Math.sin(t) * r * 0.7],
          [p[0] + Math.cos(t) * r * 0.7, p[1] + Math.sin(t) * r * 0.7],
          r * 0.14,
          fog([214, 150, 72], z0),
        );
      }
    }
    if (k != 2 && h2 > 0.45 && z0 > 0.7) {
      /* tabela */ const w = SG[Math.floor(h * 8)],
        x0 = X - s * 1.35,
        yb = 3.2,
        n = w.length,
        c2 = [
          [255, 120, 150],
          [120, 235, 255],
          [255, 213, 102],
        ][Math.floor(h2 * 30) % 3];
      face(Math.min(x0, X), Math.max(x0, X), yb, yb + n * 0.95 + 0.3, z0, fog(mix(b.a, [0, 0, 0], 0.3), z0));
      const p = P(Math.min(x0, X), yb + n * 0.95 + 0.3, z0),
        q = P(Math.max(x0, X), yb, z0);
      g.lineWidth = 0.09 * p[2];
      g.strokeStyle = fog(c2, z0);
      g.strokeRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
      for (let j = 0; j < n; j++) txt(w[j], (x0 + X) / 2, yb + (n - j) * 0.95 - 0.32, z0, 1, fog(c2, z0));
    }
  }
  if ((k == 0 || k == 3) && i % 3 == 0 && z0 > 0.7) {
    /* kemer */ const c = k ? [96, 28, 40] : [36, 84, 92],
      on = k ? (Math.sin(T * 6 + i) > 0 ? 1 : 0.35) : 1;
    box(-5.3, -4.7, 0, 7.4, z0, z0 + 0.7, c);
    box(4.7, 5.3, 0, 7.4, z0, z0 + 0.7, c);
    face(-5.3, 5.3, 6.8, 7.6, z0, fog(c, z0));
    face(-3.4, 3.4, 6.62, 6.82, z0, fog(k ? R : b.li, z0, on));
  }
}
function road(i, z) {
  const z1 = z + SEG + 0.05;
  if (z1 < 0.6) return;
  const b = bio(i * SEG),
    e = i % 2;
  const f = (c) => fog(c, z);
  const a = P(0, 0, z),
    c = P(0, 0, z1);
  g.fillStyle = f(b.gr);
  if (c[1] < a[1]) g.fillRect(0, c[1], W, a[1] - c[1] + 1);
  flat(-4.9, 4.9, 0, z, z1, f(mix(b.rd, b.li, 0.13)));
  flat(-3.35, 3.35, 0, z, z1, f(mix(b.rd, [0, 0, 0], e ? 0.05 : 0.0)));
  flat(-0.95, 0.95, 0, z, z1, rgb(b.li, 0.05));
  for (const s of [-1, 1]) {
    flat(s * 3.35 - 0.05, s * 3.35 + 0.05, 0, z, z1, f(b.t == 'g' && s > 0 ? [255, 70, 220] : b.li));
    if (e)
      flat(
        (s * LW) / 2 - 0.05,
        (s * LW) / 2 + 0.05,
        0,
        z,
        z + SEG * 0.75,
        f(mix(b.rd, [255, 255, 255], 0.45)),
      );
  }
  if (b.t == 'g' && hs(i) > 0.4) {
    const x = 6 + hs(i * 3) * 14;
    for (const s of [-1, 1]) flat(s * x - 1.2, s * x + 1.2, 0, z, z + 0.35, rgb(b.b, 0.7));
  }
}
