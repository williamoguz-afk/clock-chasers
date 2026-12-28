/* ---------- 3B izdüşüm ---------- */
const rgb = (c, a = 1) =>
    TINT ? `rgba(${TINT[0]},${TINT[1]},${TINT[2]},${a})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`,
  mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const P = (x, y, z) => {
  z = z < 0.5 ? 0.5 : z;
  const s = F / z;
  return [cx + (x - cam + bx * z * z) * s, hz + (CY - y + 0.00085 * z * z) * s, s];
};
const fog = (c, z, a) => rgb(mix(c, pal.b, cl((z - 16) / 75) * 0.85), a);
function poly(p, f) {
  g.beginPath();
  g.moveTo(p[0][0], p[0][1]);
  for (let i = 1; i < p.length; i++) g.lineTo(p[i][0], p[i][1]);
  g.closePath();
  g.fillStyle = f;
  g.fill();
}
const face = (x0, x1, y0, y1, z, f) => {
  const a = P(x0, y1, z),
    b = P(x1, y0, z);
  g.fillStyle = f;
  g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
};
const wall = (x, y0, y1, z0, z1, f) => poly([P(x, y0, z0), P(x, y1, z0), P(x, y1, z1), P(x, y0, z1)], f);
const flat = (x0, x1, y, z0, z1, f) => poly([P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1)], f);
function box(x0, x1, y0, y1, z0, z1, c) {
  if (z1 < 0.6) return;
  if (CY > y1) flat(x0, x1, y1, z0, z1, fog(mix(c, [255, 255, 255], 0.25), z0));
  if (x0 > cam) wall(x0, y0, y1, z0, z1, fog(mix(c, [0, 0, 0], 0.35), z0));
  if (x1 < cam) wall(x1, y0, y1, z0, z1, fog(mix(c, [0, 0, 0], 0.35), z0));
  if (z0 > 0.6) face(x0, x1, y0, y1, z0, fog(c, z0));
}
function txt(s, x, y, z, h, f, st) {
  const p = P(x, y, z),
    px = h * p[2];
  if (px < 7) return;
  g.font = `800 ${px}px ${FN}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (st) {
    g.lineWidth = px * 0.14;
    g.lineJoin = 'round';
    g.strokeStyle = st;
    g.strokeText(s, p[0], p[1]);
  }
  g.fillStyle = f;
  g.fillText(s, p[0], p[1]);
}
function line(a, b, w, f) {
  g.beginPath();
  g.moveTo(a[0], a[1]);
  g.lineTo(b[0], b[1]);
  g.lineWidth = w;
  g.strokeStyle = f;
  g.stroke();
}
const hs = (n) => {
  const s = Math.sin(n * 127.1 + 31.7) * 43758.5;
  return s - Math.floor(s);
};
