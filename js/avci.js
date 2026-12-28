/* ---------- Zaman Avcısı ---------- */
function hunter() {
  const hd = S.hd;
  if (hd > 5.4) return;
  const z = CB - hd,
    sx = S.x + S.hs * cl(hd / 2) + Math.sin(T * 3) * 0.08,
    p = P(sx, 0, z),
    k = p[2] * 0.8,
    x = p[0],
    y = p[1] - 0.12 * k - Math.abs(Math.sin(T * 7)) * 0.1 * k;
  g.save();
  g.globalAlpha = cl((5.4 - hd) * 1.2) * (z < 3 ? 0.75 : 1);
  g.translate(x, y);
  g.scale(k, k);
  const s = S.x - sx > 0 ? 1 : -1,
    w = (n) => Math.sin(T * 8 + n) * 0.08;
  g.lineCap = 'round';
  line([s * 0.35, -1.75], [s * 0.95, -1.7 + w(1)], 0.2, '#12060c');
  line([s * 0.95, -1.7 + w(1)], [s * 1.25, -1.95 + w(1)], 0.13, '#12060c');
  for (const f of [-0.12, 0, 0.12])
    line([s * 1.25, -1.95 + w(1)], [s * 1.42, -2.02 + f + w(1)], 0.05, '#ff5060');
  g.lineCap = 'butt';
  g.fillStyle = '#ff3b4e';
  cloak(0.05);
  g.fillStyle = '#1c0b14';
  cloak(0);
  g.fillStyle = '#35141f';
  g.beginPath();
  g.moveTo(-0.12, -2.5);
  g.quadraticCurveTo(-0.55, -2.2, -0.5, -1.6);
  g.quadraticCurveTo(-0.62, -0.9, -0.66, -0.2);
  g.lineTo(-0.4, -0.25);
  g.quadraticCurveTo(-0.32, -1.4, -0.12, -2.5);
  g.fill();
  g.fillStyle = '#f4ead0';
  g.beginPath();
  g.arc(0, -1.25, 0.36, 0, 7);
  g.fill();
  g.lineWidth = 0.06;
  g.strokeStyle = '#ff3b4e';
  g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(
      [Math.sin(a) * 0.26, -1.25 - Math.cos(a) * 0.26],
      [Math.sin(a) * 0.31, -1.25 - Math.cos(a) * 0.31],
      0.03,
      '#1c0b14',
    );
  }
  const a = (S.t / 60) * Math.PI * 2;
  line([0, -1.25], [Math.sin(a) * 0.27, -1.25 - Math.cos(a) * 0.27], 0.045, '#c0142a');
  line([0, -1.25], [Math.sin(T * 6) * 0.18, -1.25 - Math.cos(T * 6) * 0.18], 0.05, '#1c0b14');
  g.restore();
  function cloak(e) {
    g.beginPath();
    g.moveTo(0, -2.62 - e);
    g.quadraticCurveTo(-0.5 - e, -2.5, -0.42 - e, -1.95);
    g.quadraticCurveTo(-0.78 - e, -1.7, -0.72 - e, -0.9);
    g.quadraticCurveTo(-0.86 - e, -0.4, -0.8 - e + w(0), 0);
    for (let i = 1; i <= 6; i++) g.lineTo(-0.8 + i * 0.267 + (i == 6 ? e : 0) + w(i), i % 2 ? -0.24 : 0.02);
    g.quadraticCurveTo(0.86 + e, -0.4, 0.72 + e, -0.9);
    g.quadraticCurveTo(0.78 + e, -1.7, 0.42 + e, -1.95);
    g.quadraticCurveTo(0.5 + e, -2.5, 0, -2.62 - e);
    g.fill();
  }
}
