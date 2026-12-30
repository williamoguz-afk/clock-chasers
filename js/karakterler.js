/* ---------- karakterler ---------- */
const K = 1.22;
function gear(x, y, r, a, c, n = 10) {
  g.beginPath();
  for (let j = 0; j < n * 4; j++) {
    const t = a + (j * Math.PI) / n / 2,
      q = j % 4 < 2 ? r : r * 0.8;
    g.lineTo(x + Math.cos(t) * q, y + Math.sin(t) * q);
  }
  g.closePath();
  g.moveTo(x + r * 0.5, y);
  g.arc(x, y, r * 0.5, 0, 7, true);
  g.fillStyle = c;
  g.fill('evenodd');
}
function person(c, J0, o = {}) {
  const f = o.front ? -1 : 1,
    J = (p) => J0(p[0], p[1], p[2] * f),
    seg = [],
    sk = c.sk || [236, 190, 156],
    dk = (q) => mix(q, [0, 0, 0], 0.4),
    at = (z, fn) => seg.push({ z, fn });
  const limb = (a, b, w, q) =>
    at(((a[2] + b[2]) / 2) * f, () => {
      const A = J(a),
        B = J(b),
        k = A[2];
      line(A, B, w * k, rgb(dk(q)));
      line(
        [A[0] - w * k * 0.14, A[1] - w * k * 0.05],
        [B[0] - w * k * 0.14, B[1] - w * k * 0.05],
        w * k * 0.62,
        rgb(q),
      );
    });
  const ph = o.ph || 0,
    bob = o.idle ? Math.sin(T * 2.2) * 0.012 : o.air || o.sl ? 0 : Math.abs(Math.cos(ph)) * 0.07;
  const hip = o.sl ? [0, 0.34, 0.1] : [0, 0.92 + bob, 0],
    ch = o.sl ? [0, 0.64, -0.42] : [0, 1.42 + bob, o.idle ? 0 : 0.16 + (o.st || 0) * 0.2],
    hd = o.sl ? [0, 0.96, -0.5] : [0, ch[1] + 0.35, ch[2] + (o.idle ? 0 : 0.06)],
    Z = ch[2] * f;
  const slv = c.bare ? sk : c.slv || c.top;
  for (const s of [-1, 1]) {
    let kn,
      an,
      h = [hip[0] + s * 0.12, hip[1], hip[2]];
    if (o.idle) {
      kn = [s * 0.16, 0.49, 0.03];
      an = [s * 0.19, 0.07, 0];
    } else {
      let a, k;
      if (o.sl) {
        a = 1.35 + s * 0.12;
        k = 0.15;
      } else if (o.air) {
        a = s > 0 ? 1.1 : -0.5;
        k = 1.2;
      } else {
        const q = ph + (s > 0 ? 0 : Math.PI);
        a = Math.sin(q) * 0.95 + 0.15;
        k = 0.25 + Math.max(0, -Math.cos(q)) * 1.7;
      }
      kn = [h[0] + s * 0.02, h[1] - 0.44 * Math.cos(a), h[2] + 0.44 * Math.sin(a)];
      an = [kn[0], kn[1] - 0.44 * Math.cos(a - k), kn[2] + 0.44 * Math.sin(a - k)];
    }
    limb(h, kn, 0.215, c.leg);
    limb(kn, an, 0.165, c.leg);
    limb(
      [an[0], an[1] - 0.02, an[2] - 0.02],
      [an[0] + (o.idle ? s * 0.05 : 0), an[1] - 0.03, an[2] + 0.16],
      0.15,
      mix(c.acc, [255, 255, 255], 0.25),
    );
    const sh = [s * 0.25, ch[1] - 0.04, ch[2]];
    let el, hn;
    if (o.idle) {
      if (s > 0) {
        el = [0.47, 1.16 + bob, -0.02];
        hn = [0.25, 0.98 + bob, 0.3];
      } else {
        el = [-0.36, 1.13 + bob, 0];
        hn = [-0.38, 0.85 + bob, 0.12];
      }
    } else {
      let b,
        e = 1.5;
      if (o.sl) {
        b = -0.7;
        e = 0.4;
      } else if (o.air) {
        b = s * 0.4 + 0.8;
        e = 1;
      } else b = -Math.sin(ph + (s > 0 ? 0 : Math.PI)) * 0.95;
      const w = o.air ? 0.28 : 0.1;
      el = [sh[0] + s * w, sh[1] - 0.3 * Math.cos(b), sh[2] + 0.3 * Math.sin(b)];
      hn = [el[0] + s * (w - 0.1), el[1] - 0.28 * Math.cos(b + e), el[2] + 0.28 * Math.sin(b + e)];
    }
    limb(sh, el, 0.15, slv);
    limb(el, hn, 0.125, slv);
    const gl = c.gl2 && s > 0 ? c.gl2 : c.gl;
    at(hn[2] * f - 0.02, () => {
      const p = J(hn),
        k = p[2];
      if (gl && c.gl2) {
        g.fillStyle = rgb(gl, 0.3);
        g.beginPath();
        g.arc(p[0], p[1], 0.17 * k, 0, 7);
        g.fill();
      }
      g.fillStyle = rgb(gl || sk);
      g.beginPath();
      g.arc(p[0], p[1], (c.gl2 ? 0.1 : 0.075) * k, 0, 7);
      g.fill();
      if (c.watch && s < 0) {
        const e = J(el),
          q = [lerp(p[0], e[0], 0.3), lerp(p[1], e[1], 0.3)];
        g.fillStyle = rgb(c.acc, 0.4);
        g.beginPath();
        g.arc(q[0], q[1], 0.12 * k, 0, 7);
        g.fill();
        g.fillStyle = rgb(c.acc);
        g.beginPath();
        g.arc(q[0], q[1], 0.06 * k, 0, 7);
        g.fill();
      }
    });
    if (c.pauld)
      at(Z - 0.25, () => {
        const p = J(sh),
          k = p[2];
        g.fillStyle = rgb(dk(c.acc));
        g.beginPath();
        g.ellipse(p[0] + s * 0.02 * k, p[1], 0.15 * k, 0.12 * k, s * 0.4, 0, 7);
        g.fill();
        g.fillStyle = rgb(c.helm);
        g.beginPath();
        g.ellipse(p[0] + s * 0.02 * k, p[1] - 0.02 * k, 0.11 * k, 0.08 * k, s * 0.4, 0, 7);
        g.fill();
      });
  }
  /* gövde */
  at(Z - 0.16, () => {
    const a = J(hip),
      b = J(ch),
      k = a[2];
    g.lineJoin = 'round';
    if (c.coat) {
      const w = Math.sin(ph) * 0.05;
      poly(
        [
          [a[0] - 0.17 * k, a[1] - 0.1 * k],
          [a[0] + 0.17 * k, a[1] - 0.1 * k],
          [a[0] + (0.29 + w) * k, a[1] + 0.46 * k],
          [a[0] + 0.03 * k, a[1] + 0.4 * k],
          [a[0] - 0.03 * k, a[1] + 0.4 * k],
          [a[0] - (0.29 - w) * k, a[1] + 0.46 * k],
        ],
        rgb(dk(c.top)),
      );
    }
    const body = (i, q) => {
      g.beginPath();
      g.moveTo(a[0] - (0.12 - i * 0.4) * k - i * k * 0.6, a[1]);
      g.lineTo(b[0] - (0.2 - i * 0.4) * k - i * k * 0.6, b[1]);
      g.lineTo(b[0] + (0.2 - i * 1.6) * k, b[1]);
      g.lineTo(a[0] + (0.12 - i * 1.4) * k, a[1]);
      g.closePath();
      g.fillStyle = g.strokeStyle = rgb(q);
      g.lineWidth = 0.13 * k;
      g.fill();
      g.stroke();
    };
    body(0, dk(c.top));
    body(0.05, c.top);
    const y = (t) => lerp(a[1], b[1], t),
      mx = (a[0] + b[0]) / 2;
    if (c.strap)
      for (const s of o.front ? [1] : [1, -1]) {
        line([mx + s * 0.12 * k, y(1)], [mx + s * 0.1 * k, y(0)], 0.08 * k, rgb(c.strap));
      }
    if (c.strap) line([mx - 0.17 * k, y(0.2)], [mx + 0.17 * k, y(0.2)], 0.2 * k, rgb(c.strap));
    if (c.lines || c.laser) {
      for (const s of [-1, 1]) {
        line([mx + s * 0.17 * k, y(1)], [mx + s * 0.06 * k, y(0.55)], 0.03 * k, rgb(c.acc));
        line([mx + s * 0.06 * k, y(0.55)], [mx + s * 0.1 * k, y(0)], 0.03 * k, rgb(c.acc));
      }
    }
    if (c.eq)
      for (let i = 0; i < 5; i++) {
        const h = 0.06 + 0.1 * Math.abs(Math.sin(T * 5 + i * 1.7));
        g.fillStyle = rgb(i % 2 ? c.acc : C);
        g.fillRect(mx + (-0.17 + i * 0.075) * k, y(0.45) - h * k, 0.05 * k, h * k);
      }
    if (o.front) {
      if (!c.lines && !c.eq && !c.strap && !c.core) {
        line([mx, y(1.05)], [mx, y(-0.05)], 0.025 * k, rgb(dk(c.top)));
        poly(
          [
            [mx - 0.1 * k, y(1.12)],
            [mx + 0.1 * k, y(1.12)],
            [mx, y(0.8)],
          ],
          rgb(c.brass ? [244, 238, 224] : c.coat ? [40, 44, 56] : mix(c.acc, c.top, 0.3)),
        );
      }
      if (c.crest) {
        poly(
          [
            [mx + 0.06 * k, y(0.78)],
            [mx + 0.17 * k, y(0.78)],
            [mx + 0.06 * k, y(0.55)],
            [mx + 0.17 * k, y(0.55)],
          ],
          rgb(Y),
        );
      }
      if (c.collar || c.cape)
        for (const s of [-1, 1])
          poly(
            [
              [mx, y(0.75)],
              [mx + s * 0.2 * k, y(1.05)],
              [mx + s * 0.17 * k, y(1.35)],
              [mx + s * 0.06 * k, y(1.1)],
            ],
            rgb(mix(c.cape || c.top, [255, 255, 255], 0.12)),
          );
      if (c.pack)
        for (const s of [-1, 1])
          line(
            [mx + s * 0.14 * k, y(1.08)],
            [mx + s * 0.15 * k, y(0.3)],
            0.05 * k,
            rgb(mix(c.pack, [255, 255, 255], 0.2)),
          );
      if (c.brass) {
        line([mx, y(0.4)], [mx + 0.13 * k, y(0.3)], 0.02 * k, rgb(c.acc));
        g.fillStyle = rgb(c.acc);
        g.beginPath();
        g.arc(mx + 0.14 * k, y(0.26), 0.05 * k, 0, 7);
        g.fill();
      }
      if (c.core) {
        g.fillStyle = rgb(c.acc, 0.3);
        g.beginPath();
        g.arc(mx, y(0.62), 0.17 * k, 0, 7);
        g.fill();
        poly(
          [
            [mx - 0.08 * k, y(0.85)],
            [mx + 0.08 * k, y(0.85)],
            [mx - 0.08 * k, y(0.4)],
            [mx + 0.08 * k, y(0.4)],
          ],
          rgb(c.acc),
        );
      }
      if (c.lens) line([mx - 0.18 * k, y(0.6)], [mx + 0.18 * k, y(0.6)], 0.05 * k, rgb(C));
    } else {
      if (c.pack) {
        g.fillStyle = rgb(dk(c.pack));
        g.beginPath();
        g.roundRect(mx - 0.25 * k, b[1] - 0.1 * k, 0.5 * k, 0.54 * k, 0.07 * k);
        g.fill();
        g.fillStyle = rgb(c.pack);
        g.beginPath();
        g.roundRect(mx - 0.25 * k, b[1] - 0.1 * k, 0.43 * k, 0.47 * k, 0.07 * k);
        g.fill();
        g.fillStyle = rgb(c.acc);
        if (c.clock) {
          g.fillRect(mx - 0.19 * k, b[1] - 0.02 * k, 0.31 * k, 0.16 * k);
          g.font = `800 ${0.15 * k}px ${FN}`;
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillStyle = '#20222c';
          g.fillText(ce(Math.max(0, S.t | 0) + ' sn'), mx - 0.035 * k, b[1] + 0.065 * k);
        } else g.fillRect(mx - 0.19 * k, b[1] + 0.18 * k, 0.31 * k, 0.04 * k);
      } else if (!c.lines && !c.eq && !c.cape) {
        line([mx - 0.13 * k, y(0.6)], [mx + 0.13 * k, y(0.6)], 0.05 * k, rgb(c.acc));
        line([mx - 0.13 * k, y(0.82)], [mx + 0.13 * k, y(0.82)], 0.025 * k, rgb(c.acc));
      }
    }
    if (c.lamp) {
      const q = [mx + 0.2 * k, y(-0.05)];
      g.fillStyle = rgb(c.acc, 0.3);
      g.beginPath();
      g.arc(q[0], q[1], 0.17 * k, 0, 7);
      g.fill();
      line([q[0], q[1] - 0.05 * k], [q[0], q[1] + 0.09 * k], 0.08 * k, rgb(mix(c.acc, [255, 255, 255], 0.4)));
    }
    if (c.scarf) {
      line([mx - 0.12 * k, y(1.13)], [mx + 0.12 * k, y(1.13)], 0.12 * k, rgb(c.scarf));
      const w = Math.sin(T * 9) * 0.06;
      g.beginPath();
      g.moveTo(mx + 0.1 * k, y(1.1));
      g.quadraticCurveTo(mx + 0.4 * k, y(1.3) + w * k, mx + 0.62 * k, y(0.9) - w * k * 2);
      g.lineWidth = 0.09 * k;
      g.strokeStyle = rgb(mix(c.scarf, [0, 0, 0], 0.12));
      g.stroke();
    }
  });
  const back = o.front ? 9 : Z - 0.2;
  if (c.cape)
    at(back, () => {
      const a = J(hip),
        b = J(ch),
        k = a[2],
        w = Math.sin(T * 6) * 0.05;
      for (const e of [0.035, 0]) {
        g.beginPath();
        g.moveTo(b[0] - 0.2 * k, b[1] - 0.08 * k);
        g.lineTo(b[0] + 0.2 * k, b[1] - 0.08 * k);
        g.quadraticCurveTo(b[0] + 0.34 * k, a[1], a[0] + (0.44 + w + e) * k, a[1] + (0.5 + e) * k);
        g.quadraticCurveTo(
          a[0] + w * k,
          a[1] + (0.62 + e) * k,
          a[0] - (0.44 - w + e) * k,
          a[1] + (0.5 + e) * k,
        );
        g.quadraticCurveTo(b[0] - 0.34 * k, a[1], b[0] - 0.2 * k, b[1] - 0.08 * k);
        g.fillStyle = rgb(e ? Y : c.cape);
        g.fill();
      }
      poly(
        [
          [b[0] - 0.2 * k, b[1] - 0.08 * k],
          [b[0] - 0.02 * k, b[1] - 0.08 * k],
          [a[0] - 0.05 * k, a[1] + 0.5 * k],
          [a[0] - 0.4 * k, a[1] + 0.48 * k],
        ],
        'rgba(255,255,255,.08)',
      );
    });
  if (c.gears)
    at(o.front ? 10 : Z - 0.21, () => {
      const b = J(ch),
        k = b[2];
      if (o.front) {
        gear(b[0], b[1] - 0.12 * k, 0.66 * k, T * 0.5, rgb(Y, 0.8), 14);
        gear(b[0] + 0.62 * k, b[1] + 0.3 * k, 0.24 * k, -T, rgb(mix(Y, [0, 0, 0], 0.25)), 9);
      } else {
        gear(b[0], b[1] + 0.2 * k, 0.19 * k, T, rgb(Y));
        gear(b[0] + 0.17 * k, b[1] + 0.46 * k, 0.12 * k, -T * 1.4, rgb(mix(Y, [0, 0, 0], 0.2)), 8);
      }
    });
  if (c.board)
    at(back, () => {
      const b = J(ch),
        k = b[2],
        q = [b[0] - 0.3 * k, b[1] - 0.26 * k],
        r = [b[0] + 0.3 * k, b[1] + 0.62 * k];
      line(q, r, 0.3 * k, rgb(c.acc, 0.35));
      line(q, r, 0.19 * k, rgb([34, 38, 66]));
      line(q, r, 0.04 * k, rgb(c.acc));
    });
  if (c.ribbon)
    at(o.front ? 8 : Z - 0.4, () => {
      const p = J(hd),
        k = p[2];
      for (const s of [0, 1]) {
        g.beginPath();
        g.moveTo(p[0], p[1] - 0.02 * k);
        g.bezierCurveTo(
          p[0] + 0.3 * k,
          p[1] - (0.1 + s * 0.1) * k,
          p[0] + 0.4 * k,
          p[1] + (0.2 + Math.sin(T * 8 + s) * 0.08) * k,
          p[0] + (0.72 - s * 0.1) * k,
          p[1] + (0.05 + s * 0.16) * k,
        );
        g.lineWidth = 0.07 * k;
        g.strokeStyle = rgb(mix(c.acc, [0, 0, 0], s * 0.3));
        g.stroke();
      }
    });
  if (c.rings)
    for (const s of [0, 1])
      at(s ? -9 : 9, () => {
        const a = J(hip),
          b = J(ch),
          k = a[2];
        for (let i = 0; i < 2; i++) {
          g.beginPath();
          g.ellipse(
            (a[0] + b[0]) / 2,
            lerp(a[1], b[1], 0.2 + i * 0.9),
            (0.52 - i * 0.08) * k,
            0.13 * k,
            0.12 * (i ? -1 : 1),
            s ? 0 : Math.PI,
            s ? Math.PI : Math.PI * 2,
          );
          g.lineWidth = 0.035 * k;
          g.strokeStyle = rgb(c.acc, 0.85);
          g.stroke();
        }
      });
  at(Z - 0.3, () => {
    const p = J(hd);
    g.save();
    g.translate(p[0], p[1]);
    g.scale(p[2], p[2]);
    (o.front ? headF : headB)(c, sk);
    g.restore();
  });
  g.lineCap = 'round';
  seg.sort((a, b) => b.z - a.z).forEach((q) => q.fn());
  g.lineCap = 'butt';
}
const el = (x, y, rx, ry, c) => {
  g.fillStyle = c;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, 7);
  g.fill();
};
function hairs(c, front) {
  const h = rgb(c.h),
    d = rgb(mix(c.h, [0, 0, 0], 0.35));
  if (c.hs == 'curly')
    for (let i = 0; i < 11; i++) {
      const a = Math.PI * (0.85 + (i / 11) * 1.3) + 0.0;
      el(Math.cos(a) * 0.2, Math.sin(a) * 0.2 - 0.03, 0.1, 0.1, i % 2 ? h : d);
    }
  if (c.hs == 'long' && front) {
    for (const s of [-1, 1]) {
      el(s * 0.185, 0.12, 0.06, 0.22, d);
      el(s * 0.185 - 0.012, 0.1, 0.045, 0.19, h);
    }
    el(0, -0.04, 0.235, 0.21, d);
  } else if (c.hs == 'long') {
    el(0, 0.09, 0.24, 0.29, d);
    el(-0.03, 0.05, 0.2, 0.26, h);
  }
  if (c.hs == 'bun') {
    el(0, -0.25, 0.1, 0.09, d);
    el(-0.02, -0.26, 0.07, 0.06, h);
  }
  if (c.hs == 'messy')
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (1.02 + i * 0.16);
      poly(
        [
          [Math.cos(a - 0.3) * 0.18, Math.sin(a - 0.3) * 0.18 - 0.03],
          [Math.cos(a + 0.06) * 0.3, Math.sin(a + 0.06) * 0.29 - 0.03],
          [Math.cos(a + 0.3) * 0.18, Math.sin(a + 0.3) * 0.18 - 0.03],
        ],
        i % 2 ? h : d,
      );
    }
}
function phones(c) {
  if (!c.hp) return;
  const q = rgb(c.hp);
  g.lineWidth = 0.055;
  g.strokeStyle = q;
  g.beginPath();
  g.arc(0, 0, 0.235, Math.PI * 1.03, Math.PI * 1.97);
  g.stroke();
  for (const s of [-1, 1]) {
    el(s * 0.215, 0.03, 0.06, 0.09, rgb(mix(c.hp, [0, 0, 0], 0.4)));
    el(s * 0.205, 0.02, 0.04, 0.07, q);
  }
}
function ears(c) {
  if (!c.cat) return;
  for (const s of [-1, 1]) {
    poly(
      [
        [s * 0.06, -0.2],
        [s * 0.22, -0.12],
        [s * 0.2, -0.38],
      ],
      rgb(c.cat),
    );
    poly(
      [
        [s * 0.1, -0.2],
        [s * 0.19, -0.15],
        [s * 0.18, -0.3],
      ],
      '#fff',
    );
  }
}
function headF(c, sk) {
  const S1 = rgb(sk),
    S2 = rgb(mix(sk, [70, 20, 20], 0.28)),
    ink = '#1c1620';
  g.fillStyle = S2;
  g.fillRect(-0.065, 0.12, 0.13, 0.18);
  if (c.hood) {
    el(0, 0.01, 0.27, 0.28, rgb(mix(c.hood, [0, 0, 0], 0.35)));
    el(-0.02, 0, 0.245, 0.26, rgb(c.hood));
  }
  hairs(c, 1);
  if (c.hs != 'none') el(0, -0.04, 0.21, 0.2, rgb(c.h));
  for (const s of [-1, 1]) el(s * 0.17, 0.04, 0.035, 0.05, S2);
  el(0, 0.045, 0.165, 0.195, S1);
  g.save();
  g.beginPath();
  g.ellipse(0, 0.045, 0.165, 0.195, 0, 0, 7);
  g.clip();
  el(0.16, 0.08, 0.1, 0.2, rgb(mix(sk, [70, 20, 20], 0.28), 0.45));
  if (c.beard) {
    el(0, 0.21, 0.17, 0.12, rgb(c.h, 0.8));
  }
  if (c.hs != 'none' && c.hs != 'buzz') {
    const h = rgb(c.h);
    g.fillStyle = h;
    g.fillRect(-0.2, -0.2, 0.4, 0.115);
    for (let i = 0; i < 4; i++)
      poly(
        [
          [-0.19 + i * 0.095, -0.09],
          [-0.09 + i * 0.095, -0.09],
          [-0.17 + i * 0.1, -0.025 - (i % 2) * 0.02],
        ],
        h,
      );
  }
  if (c.hs == 'buzz') {
    g.fillStyle = rgb(c.h);
    g.fillRect(-0.2, -0.2, 0.4, 0.1);
  }
  g.restore();
  for (const s of [-1, 1]) {
    el(s * 0.07, 0.03, 0.04, 0.036, '#fff');
    el(s * 0.07, 0.034, 0.025, 0.029, rgb(c.eye || [74, 46, 34]));
    el(s * 0.07, 0.036, 0.012, 0.015, c.laser ? '#fff' : '#140c12');
    el(s * 0.07 - 0.01, 0.024, 0.008, 0.008, '#fff');
    line(
      [s * 0.035, -0.02],
      [s * 0.11, -0.03 + (c.laser || c.mask ? -0.015 : 0)],
      0.02,
      rgb(mix(c.hs == 'none' ? [60, 40, 34] : c.h, [0, 0, 0], 0.3)),
    );
    if (c.laser) el(s * 0.07, 0.03, 0.085, 0.05, 'rgba(255,40,50,.35)');
  }
  line([0, 0.06], [-0.012, 0.095], 0.014, S2);
  if (c.mask) {
    g.save();
    g.beginPath();
    g.ellipse(0, 0.045, 0.17, 0.2, 0, 0, 7);
    g.clip();
    g.fillStyle = rgb(c.mask);
    g.fillRect(-0.2, 0.085, 0.4, 0.2);
    g.restore();
    if (c.ribbon)
      for (const s of [-1, 1]) {
        el(s * 0.08, 0.16, 0.04, 0.04, '#111');
        el(s * 0.08, 0.16, 0.02, 0.02, rgb(c.acc));
      }
    else line([-0.1, 0.15], [0.1, 0.15], 0.02, rgb(c.acc));
  } else {
    g.beginPath();
    g.arc(0, 0.1, 0.06, 0.35, Math.PI - 0.35);
    g.lineWidth = 0.018;
    g.strokeStyle = c.beard ? '#f0d8c8' : '#8c3a3c';
    g.stroke();
  }
  if (c.helm) {
    const h = rgb(c.helm);
    g.fillStyle = h;
    g.beginPath();
    g.moveTo(-0.22, 0.24);
    g.lineTo(-0.24, -0.05);
    g.quadraticCurveTo(-0.2, -0.28, 0, -0.3);
    g.quadraticCurveTo(0.2, -0.28, 0.24, -0.05);
    g.lineTo(0.22, 0.24);
    g.lineTo(0.14, 0.2);
    g.lineTo(0.16, -0.06);
    g.lineTo(-0.16, -0.06);
    g.lineTo(-0.14, 0.2);
    g.fill();
    line([-0.17, -0.075], [0.17, -0.075], 0.03, rgb(c.acc));
    line([0, -0.3], [0, -0.09], 0.03, rgb(c.acc));
  }
  if (c.cap) {
    g.fillStyle = rgb(c.cap);
    g.beginPath();
    g.arc(0, -0.06, 0.22, Math.PI, 0);
    g.fill();
    el(0, -0.07, 0.1, 0.05, rgb(sk));
    line([-0.22, -0.06], [0.22, -0.06], 0.045, rgb(mix(c.cap, [0, 0, 0], 0.3)));
  }
  if (c.band) {
    line([-0.19, -0.09], [0.19, -0.09], 0.07, rgb(c.band));
  }
  if (c.visor) {
    g.fillStyle = rgb(c.visor, 0.6);
    g.beginPath();
    g.roundRect(-0.17, -0.02, 0.34, 0.1, 0.04);
    g.fill();
    line([-0.13, 0.01], [0.02, 0.01], 0.018, '#fff');
  }
  if (c.gog) {
    const y = c.gog == 'on' ? 0.03 : -0.13;
    line([-0.2, y], [0.2, y], 0.05, '#3b2a20');
    for (const s of [-1, 1]) {
      el(s * 0.078, y, 0.072, 0.062, '#caa25a');
      el(s * 0.078, y, 0.05, 0.042, c.gog == 'on' ? '#8fd8e8' : '#ffb45a');
      el(s * 0.078 - 0.015, y - 0.015, 0.014, 0.012, '#fff');
    }
  }
  if (c.mono) {
    g.lineWidth = 0.02;
    g.strokeStyle = rgb(c.acc);
    g.beginPath();
    g.arc(0.07, 0.035, 0.06, 0, 7);
    g.stroke();
    el(0.07, 0.035, 0.055, 0.055, 'rgba(255,255,255,.2)');
    line([0.12, 0.07], [0.15, 0.24], 0.01, rgb(c.acc));
  }
  if (c.lens) {
    g.fillStyle = rgb([80, 240, 240], 0.75);
    g.fillRect(0.015, -0.025, 0.12, 0.11);
    g.fillStyle = '#ff46dc';
    g.fillRect(0.05, 0.0, 0.03, 0.03);
    g.fillRect(0.1, 0.04, 0.03, 0.03);
  }
  if (c.ear) {
    el(0.18, 0.05, 0.03, 0.05, rgb(c.acc));
    line([0.18, 0.08], [0.1, 0.15], 0.014, rgb(c.acc));
  }
  phones(c);
  ears(c);
}
function headB(c, sk) {
  g.fillStyle = rgb(mix(sk, [70, 20, 20], 0.28));
  g.fillRect(-0.065, 0.1, 0.13, 0.18);
  for (const s of [-1, 1]) el(s * 0.185, 0.03, 0.035, 0.05, rgb(sk));
  if (c.hood || c.helm) {
    const q = c.hood || c.helm;
    el(0, 0.01, 0.25, 0.27, rgb(mix(q, [0, 0, 0], 0.35)));
    el(-0.03, -0.01, 0.21, 0.23, rgb(q));
    if (c.helm) line([0, -0.25], [0, 0.2], 0.035, rgb(c.acc));
  } else {
    hairs(c);
    el(0, 0.01, 0.2, 0.21, rgb(mix(c.h, [0, 0, 0], 0.35)));
    el(-0.03, -0.02, 0.165, 0.17, rgb(c.h));
  }
  if (c.cap) {
    g.fillStyle = rgb(c.cap);
    g.beginPath();
    g.arc(0, -0.04, 0.215, Math.PI, 0);
    g.fill();
    el(0, -0.02, 0.17, 0.06, rgb(mix(c.cap, [0, 0, 0], 0.25)));
  }
  const b = c.band || (c.visor && [30, 40, 60]) || (c.gog && [60, 42, 32]);
  if (b) line([-0.2, -0.04], [0.2, -0.04], 0.06, rgb(b));
  phones(c);
  ears(c);
}
/* Glitch karakteri: camgöbeği ve mor kayık kopyalar */
let TINT = null;
function personX(c, J, o) {
  if (c.glitch) {
    const j = Math.sin(T * 23) > 0.6 ? 2 : 1;
    for (const s of [-1, 1]) {
      TINT = s < 0 ? [60, 240, 255] : [255, 60, 220];
      g.globalAlpha *= 0.55;
      person(
        c,
        (x, y, z) => {
          const p = J(x, y, z);
          return [
            p[0] + s * 0.055 * j * p[2],
            p[1] + (Math.sin(T * 31 + s + y * 4) > 0.8 ? 0.03 * p[2] : 0),
            p[2],
          ];
        },
        o,
      );
      g.globalAlpha /= 0.55;
    }
    TINT = null;
  }
  person(c, J, o);
}
function portrait(e, i) {
  if (uc.ok) return ucPortre(e, i);
  const w = (e.width = 220),
    h = (e.height = 260),
    k = 112;
  g = e.getContext('2d');
  const c = CH[i],
    q = g.createLinearGradient(0, 0, 0, h);
  q.addColorStop(0, rgb(mix(c.acc, [16, 24, 52], 0.55)));
  q.addColorStop(1, '#1a2547');
  g.fillStyle = q;
  g.fillRect(0, 0, w, h);
  const J = (x, y) => [w / 2 + x * k * 1.05, h + 30 - (y - 0.35) * k * 1.5 + 8, k * 1.35];
  try {
    personX(c, J, { front: 1, idle: 1 });
  } finally {
    g = G0;
  }
}
function runner() {
  const c = CH[who()],
    z0 = CB,
    bl = S.inv > 0 && S.fv <= 0 && S.wt <= 0 && Math.floor(T * 16) % 2,
    air = S.y > 0,
    sl = S.sl > 0 && !air,
    st = S.hurt,
    ln = (lx(S.lane) - S.x) * 0.16;
  const tc = c.trail || (sv.trail ? G : null);
  if (tc && S.wt <= 0) {
    g.lineCap = 'round';
    for (let i = 1; i < trl.length; i++) {
      const a = trl[i - 1],
        b = trl[i],
        za = z0 - (S.d - a[0]),
        zb = z0 - (S.d - b[0]);
      if (za < 1) continue;
      const A = P(a[1], a[2] + 0.5, za),
        B = P(b[1], b[2] + 0.5, zb);
      line(A, B, 0.34 * B[2] * (i / trl.length), rgb(tc, 0.4));
      line(A, B, 0.1 * B[2] * (i / trl.length), rgb(mix(tc, [255, 255, 255], 0.5), 0.8));
    }
    g.lineCap = 'butt';
  }
  const sp = P(S.x, 0, z0);
  g.fillStyle = `rgba(0,0,0,${0.45 - S.y * 0.12})`;
  g.beginPath();
  g.ellipse(sp[0], sp[1], 0.62 * sp[2], 0.2 * sp[2], 0, 0, 7);
  g.fill();
  g.globalAlpha = bl ? 0.45 : 1;
  const J = (x, y, z) => {
    const r = ln * y * 1.1 + Math.sin(st * 22) * st * 0.12 * y,
      p = P(S.x + (x + r) * K, S.y + y * K, z0 + z * K);
    p[2] *= K;
    return p;
  };
  personX(c, J, { ph: S.ph, air, sl, st });
  g.globalAlpha = 1;
  const m = J(0, 0.95, 0),
    k = m[2] / K;
  if (S.sh > 0 && (S.sh > 2 || Math.floor(T * 8) % 2)) {
    g.fillStyle = 'rgba(127,227,255,.17)';
    g.strokeStyle = 'rgba(170,240,255,.9)';
    g.lineWidth = 0.05 * k;
    g.beginPath();
    g.ellipse(m[0], m[1], 0.95 * k, 1.3 * k, 0, 0, 7);
    g.fill();
    g.stroke();
  }
  if (S.mg > 0) {
    const r = (T * 1.6) % 1;
    g.strokeStyle = `rgba(255,120,135,${0.8 * r})`;
    g.lineWidth = 0.06 * k;
    g.beginPath();
    g.ellipse(m[0], m[1], (2.4 - r * 1.7) * k, (2.4 - r * 1.7) * k * 0.45, 0, 0, 7);
    g.stroke();
  }
  if (S.fv > 0) {
    g.strokeStyle = rgb(Y, 0.8);
    g.lineWidth = 0.07 * k;
    for (let j = 0; j < 3; j++) {
      const a = T * 9 + j * 2.1;
      g.beginPath();
      g.ellipse(m[0], m[1], 1.05 * k, 1.35 * k, 0, a, a + 1.1);
      g.stroke();
    }
  }
}
/* ana ekran vitrini */
let vit = { x: 0, y: 0, h: 0 };
function place() {
  if ($('menu').hidden) return;
  const a = Math.max($('slo').getBoundingClientRect().bottom, $('logo').getBoundingClientRect().bottom),
    gb = $('gun').getBoundingClientRect(),
    b = gb.height ? gb.top : $('pick').getBoundingClientRect().top;
  vit = { x: W / 2, y: b - 14, h: Math.min(H * 0.44, b - a - 42) };
}
function stage() {
  const c = CH[sv.who],
    k = vit.h / 2.02,
    x = vit.x,
    y = vit.y;
  const q = g.createRadialGradient(x, y - vit.h * 0.5, 0, x, y - vit.h * 0.5, vit.h * 0.75);
  q.addColorStop(0, rgb(c.acc, 0.3));
  q.addColorStop(1, rgb(c.acc, 0));
  g.fillStyle = q;
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#0a1026';
  g.beginPath();
  g.ellipse(x, y + 4, k * 0.78, k * 0.2, 0, 0, 7);
  g.fill();
  g.fillStyle = rgb([34, 46, 86]);
  g.beginPath();
  g.ellipse(x, y - 2, k * 0.74, k * 0.18, 0, 0, 7);
  g.fill();
  g.lineWidth = 3;
  g.strokeStyle = rgb(c.acc);
  g.stroke();
  personX(c, (a, b) => [x + a * k, y - b * k, k], { front: 1, idle: 1 });
}
function tunnel() {
  g.fillStyle = '#0a0418';
  g.fillRect(0, 0, W, H);
  const u = Math.hypot(W, H) * 0.62,
    mx = cx + Math.sin(T * 3) * W * 0.04,
    my = H * 0.42;
  for (let i = 0; i < 22; i++) {
    const t = (i / 22 + T * 0.9) % 1,
      r = u * t * t,
      a = T * (i % 2 ? 1.4 : -1.1) + i;
    g.beginPath();
    g.ellipse(mx, my, r * 0.85, r, 0, a, a + 4.3);
    g.lineWidth = 2 + t * t * 34;
    g.strokeStyle = rgb([V, [255, 255, 255], [96, 44, 190], C][i % 4], 0.25 + t * 0.55);
    g.stroke();
  }
  g.beginPath();
  for (const r of rain) {
    const a = r[0] * 6.3,
      d = (r[1] + T * 2.6) % 1;
    g.moveTo(mx + Math.cos(a) * u * d * 0.7, my + Math.sin(a) * u * d * 0.7);
    g.lineTo(mx + Math.cos(a) * u * d * 0.95, my + Math.sin(a) * u * d * 0.95);
  }
  g.lineWidth = 2;
  g.strokeStyle = 'rgba(255,255,255,.6)';
  g.stroke();
  const q = g.createRadialGradient(mx, my, 0, mx, my, u * 0.3);
  q.addColorStop(0, 'rgba(255,255,255,.95)');
  q.addColorStop(1, 'rgba(190,140,255,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, W, H);
}
