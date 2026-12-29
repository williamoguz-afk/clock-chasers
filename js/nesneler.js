/* ---------- nesneler ---------- */
const refl = (o, z, c, w = 0.92) => {
  if (z > 3) flat(o.x - w, o.x + w, 0.01, z - 2.6, z, rgb(c, 0.16));
};
function gate(o, z, c, s, sub) {
  refl(o, z, c);
  const w = 0.94,
    p = P(o.x - w, 3, z),
    q = P(o.x + w, 0, z),
    far = cl((70 - z) / 20);
  const gr = g.createLinearGradient(0, p[1], 0, q[1]);
  gr.addColorStop(0, rgb(c, 0.62 * far));
  gr.addColorStop(1, rgb(c, 0.2 * far));
  g.fillStyle = gr;
  g.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
  g.lineWidth = 0.24 * p[2];
  g.strokeStyle = rgb(c, 0.25 * far);
  g.strokeRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
  g.lineWidth = 0.1 * p[2];
  g.strokeStyle = rgb(mix(c, [255, 255, 255], 0.35), far);
  g.strokeRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
  if (!yaziGor(o, cam, CB)) return;
  if (s)
    txt(
      s,
      o.x,
      1.75,
      z,
      s.length > 3 ? 1 : 1.1,
      `rgba(255,255,255,${far})`,
      rgb(mix(c, [0, 0, 0], 0.72), far),
    );
  if (sub) txt(sub, o.x, 0.75, z, 0.5, '#fff', rgb(mix(c, [0, 0, 0], 0.72)));
}
/* hareketli engelin geçiş anında duracağı şerit yolda kırmızı yanar */
function hedef(o, z) {
  if (z > 3 && z < 62) flat(lx(o.l) - 0.92, lx(o.l) + 0.92, 0.015, Math.max(1, z - 7), z, rgb(R, 0.22 + 0.12 * Math.sin(T * 14)));
}
function carkDis(s, c, ic) {
  const n = 10;
  g.fillStyle = c;
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2,
      w = Math.PI / n;
    for (const [d, r] of [
      [-0.95, 0.78],
      [-0.5, 1.02],
      [0.5, 1.02],
      [0.95, 0.78],
    ])
      g.lineTo(Math.cos(a + d * w) * r * s, Math.sin(a + d * w) * r * s);
  }
  g.closePath();
  g.fill();
  g.lineWidth = s * 0.09;
  g.lineJoin = 'round';
  g.strokeStyle = ic;
  g.stroke();
  g.fillStyle = ic;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    g.beginPath();
    g.arc(Math.cos(a) * 0.47 * s, Math.sin(a) * 0.47 * s, 0.17 * s, 0, 7);
    g.fill();
  }
  g.beginPath();
  g.arc(0, 0, 0.17 * s, 0, 7);
  g.fill();
}
const D = {
  low(o, z) {
    refl(o, z, R);
    box(o.x - 0.92, o.x + 0.92, 0, 0.78, z, z + 0.5, [150, 28, 42]);
    const n = 5;
    if (z < 60)
      for (let j = 0; j < n; j++) {
        const x = o.x - 0.92 + j * 0.38;
        poly(
          [P(x, 0.12, z), P(x + 0.18, 0.12, z), P(x + 0.34, 0.62, z), P(x + 0.16, 0.62, z)],
          fog([255, 236, 226], z),
        );
      }
    const a = P(o.x - 0.95, 0.8, z),
      b = P(o.x + 0.95, 0.8, z);
    line(a, b, 0.26 * a[2], rgb(R, 0.3));
    line(a, b, 0.11 * a[2], rgb([255, 120, 130]));
  },
  high(o, z) {
    refl(o, z, R);
    box(o.x - 1, o.x - 0.84, 0, 3.1, z, z + 0.2, [92, 30, 44]);
    box(o.x + 0.84, o.x + 1, 0, 3.1, z, z + 0.2, [92, 30, 44]);
    face(o.x - 1, o.x + 1, 2.85, 3.2, z, fog([150, 28, 42], z));
    const fl = 0.75 + 0.25 * Math.sin(T * 20 + o.r);
    for (const y of [1.12, 1.55, 1.98, 2.41]) {
      const a = P(o.x - 0.86, y, z),
        b = P(o.x + 0.86, y, z);
      line(a, b, 0.3 * a[2], rgb(R, 0.28 * fl));
      line(a, b, 0.1 * a[2], rgb([255, 150, 155], fl));
    }
  },
  red(o, z) {
    gate(o, z, R, '−' + sv.cfg.hit);
  },
  green(o, z) {
    gate(o, z, G, '+10');
  },
  tax(o, z) {
    const a = Math.max(0.6, z),
      e = z + o.len;
    for (let q = a; q < e; q += 5)
      flat(o.x - 0.95, o.x + 0.95, 0.01, q, Math.min(e, q + 5), rgb([255, 190, 80], 0.2));
    for (const s of [-1, 1]) {
      let pv = null;
      for (let q = a; q <= e; q += 4) {
        const p = P(o.x + s * 0.97, 0.35, q);
        if (pv) line(pv, p, 0.07 * pv[2], rgb([255, 200, 100], 0.8));
        pv = p;
      }
    }
    if (z > 0.7) gate(o, z, [255, 190, 50], 'TURBO', 'kır geç');
  },
  q(o, z) {
    refl(o, z, V);
    const p = P(o.x, 1.55, z),
      r = p[2];
    g.save();
    g.translate(p[0], p[1]);
    g.scale(0.68, 1);
    g.fillStyle = rgb([64, 24, 110], 0.85);
    g.beginPath();
    g.arc(0, 0, 1.45 * r, 0, 7);
    g.fill();
    for (let j = 0; j < 4; j++) {
      g.beginPath();
      const a = T * (2.2 - j * 0.3) * (j % 2 ? -1 : 1) + j;
      g.arc(0, 0, (1.42 - j * 0.24) * r, a, a + 4.4);
      g.lineWidth = (0.15 - j * 0.02) * r;
      g.strokeStyle = rgb(j % 2 ? [255, 255, 255] : V, 0.95 - j * 0.15);
      g.stroke();
    }
    g.restore();
    if (yaziGor(o, cam, CB)) txt('?', o.x, 1.5, z, 1.5, '#fff', rgb([64, 24, 110]));
  },
  sh(o, z) {
    const p = P(o.x, o.y, z),
      /* uzakta küçülür: dizideki parçalar ekranda üst üste binmez */
      s = p[2] * Math.min(0.36, (1.65 * PAR.ara) / (z + PAR.ara)),
      w = s * 0.72 * (0.45 + 0.55 * Math.abs(Math.cos(T * 3)));
    if (s < 1.5) return;
    g.fillStyle = rgb([150, 255, 215]);
    g.beginPath();
    g.moveTo(p[0] - w, p[1] - s);
    g.lineTo(p[0] + w, p[1] - s);
    g.lineTo(p[0] - w, p[1] + s);
    g.lineTo(p[0] + w, p[1] + s);
    g.fill();
    g.fillStyle = rgb([24, 190, 120]);
    g.beginPath();
    g.moveTo(p[0], p[1]);
    g.lineTo(p[0] + w, p[1] + s);
    g.lineTo(p[0] - w, p[1] + s);
    g.fill();
    g.fillStyle = '#fff';
    g.fillRect(p[0] - w * 1.15, p[1] - s * 1.12, w * 2.3, s * 0.24);
    g.fillRect(p[0] - w * 1.15, p[1] + s * 0.9, w * 2.3, s * 0.24);
  },
  dis(o, z) {
    hedef(o, z);
    refl(o, z, R, 0.6);
    const p = P(o.x, 0.8, z),
      s = p[2] * 0.8;
    if (s < 2) return;
    g.save();
    g.translate(p[0], p[1]);
    g.rotate(o.x / 0.8);
    carkDis(s, fog([255, 205, 100], z), fog([110, 30, 40], z));
    g.restore();
  },
  sar(o, z) {
    hedef(o, z);
    const t = 6.4,
      k = fog([150, 104, 52], z);
    box(-3.35, -3.1, 0, t, z, z + 0.25, [92, 60, 34]);
    box(3.1, 3.35, 0, t, z, z + 0.25, [92, 60, 34]);
    face(-3.35, 3.35, t - 0.3, t + 0.1, z, k);
    const a = P(0, t, z),
      b = P(o.x, 1.5, z),
      s = b[2];
    line(a, b, 0.16 * s, fog([226, 170, 80], z));
    if (s < 3) return;
    const c = (r, f) => {
      g.fillStyle = f;
      g.beginPath();
      g.arc(b[0], b[1], r * s, 0, 7);
      g.fill();
    };
    c(1.05, rgb(R, 0.25));
    c(0.82, fog([255, 90, 90], z));
    c(0.7, fog([226, 170, 80], z));
    c(0.5, fog([255, 236, 200], z));
    g.lineCap = 'round';
    line(b, [b[0], b[1] - 0.36 * s], 0.09 * s, '#3a1c14');
    line(b, [b[0] + Math.cos(T * 5) * 0.26 * s, b[1] + Math.sin(T * 5) * 0.26 * s], 0.07 * s, '#3a1c14');
  },
  mag(o, z) {
    const p = P(o.x, o.y + 0.2 + Math.sin(T * 4 + o.r) * 0.12, z),
      s = p[2] * 0.55;
    if (s < 2) return;
    g.fillStyle = rgb(R, 0.22);
    g.beginPath();
    g.arc(p[0], p[1], s * 1.5, 0, 7);
    g.fill();
    g.save();
    g.translate(p[0], p[1]);
    g.rotate(Math.sin(T * 2.4 + o.r) * 0.25);
    g.scale(s, s);
    g.lineCap = 'butt';
    for (const [w, c] of [
      [0.78, '#fff'],
      [0.56, '#ff4a5c'],
    ]) {
      g.lineWidth = w;
      g.strokeStyle = c;
      g.beginPath();
      g.moveTo(-0.6, -0.9);
      g.lineTo(-0.6, 0.15);
      g.arc(0, 0.15, 0.6, Math.PI, 0, true);
      g.lineTo(0.6, -0.9);
      g.stroke();
    }
    g.fillStyle = '#fff';
    g.fillRect(-0.88, -0.98, 0.56, 0.4);
    g.fillRect(0.32, -0.98, 0.56, 0.4);
    g.restore();
  },
  chip(o, z) {
    const p = P(o.x, o.y + 0.15, z),
      s = p[2] * 0.5;
    if (s < 2) return;
    g.fillStyle = rgb(C, 0.2);
    g.beginPath();
    g.arc(p[0], p[1], s * 1.5, 0, 7);
    g.fill();
    g.save();
    g.translate(p[0], p[1]);
    g.scale(s * (0.5 + 0.5 * Math.abs(Math.cos(T * 3))), s);
    poly(
      [
        [0, -1.1],
        [0.95, -0.55],
        [0.95, 0.55],
        [0, 1.1],
        [-0.95, 0.55],
        [-0.95, -0.55],
      ],
      rgb([20, 60, 110]),
    );
    poly(
      [
        [0.15, -0.8],
        [-0.55, 0.15],
        [-0.05, 0.15],
        [-0.2, 0.8],
        [0.55, -0.15],
        [0.05, -0.15],
      ],
      rgb(C),
    );
    g.restore();
  },
  worm(o, z) {
    refl(o, z, V, 1.1);
    const p = P(o.x, 1.6, z),
      r = p[2];
    g.save();
    g.translate(p[0], p[1]);
    g.fillStyle = rgb(V, 0.18);
    g.beginPath();
    g.arc(0, 0, 1.75 * r, 0, 7);
    g.fill();
    g.rotate(T * 1.6);
    for (let j = 0; j < 5; j++) {
      g.beginPath();
      for (let q = 0; q <= 14; q++) {
        const a = j * Math.PI * 0.4 + q * 0.17,
          d = (1.6 - q * 0.085) * r;
        g.lineTo(Math.cos(a) * d, Math.sin(a) * d);
      }
      g.lineWidth = 0.16 * r;
      g.strokeStyle = rgb(j % 2 ? [255, 255, 255] : V, 0.9);
      g.stroke();
    }
    g.fillStyle = '#07020f';
    g.beginPath();
    g.arc(0, 0, 0.8 * r, 0, 7);
    g.fill();
    g.lineWidth = 0.06 * r;
    g.strokeStyle = '#fff';
    g.stroke();
    g.restore();
    txt('Solucan Deliği', o.x, 3.75, z, 0.55, '#fff', rgb([50, 20, 96]));
  },
  dr(o, z) {
    refl(o, z, G, 0.5);
    const p = P(o.x, o.y + 0.2 + Math.sin(T * 6) * 0.15, z),
      s = p[2];
    g.fillStyle = rgb([26, 58, 66]);
    g.beginPath();
    g.ellipse(p[0], p[1], 0.55 * s, 0.34 * s, 0, 0, 7);
    g.fill();
    g.fillStyle = rgb([222, 240, 232]);
    g.beginPath();
    g.ellipse(p[0], p[1] - 0.08 * s, 0.55 * s, 0.27 * s, 0, 0, 7);
    g.fill();
    for (const q of [-1, 1]) {
      line([p[0] + q * 0.4 * s, p[1] - 0.1 * s], [p[0] + q * 0.8 * s, p[1] - 0.4 * s], 0.09 * s, '#dff');
      g.fillStyle = 'rgba(255,255,255,.4)';
      g.beginPath();
      g.ellipse(p[0] + q * 0.8 * s, p[1] - 0.44 * s, 0.42 * s, 0.07 * s, 0, 0, 7);
      g.fill();
    }
    g.fillStyle = rgb(G);
    g.fillRect(p[0] - 0.3 * s, p[1] + 0.24 * s, 0.6 * s, 0.42 * s);
    txt('+10', o.x, 1.5 + Math.sin(T * 6) * 0.15 + 1, z, 0.72, rgb(G), '#04241a');
  },
};
