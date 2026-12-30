/* ---------- 3B karakterler: ortak iskelet (kadınlar uc-kadin.js), Zaman Avcısı, mağaza resimleri ---------- */
const ucR = (c) => new T3.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, T3.SRGBColorSpace);
/* kenar ışığı: karakteri arka plandan ayıran ince parlama */
function ucKenar(m, g = 0.55) {
  m.onBeforeCompile = (s) => {
    s.uniforms.ke = { value: uc.renk[5] };
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 ke;')
      .replace('#include <opaque_fragment>', `{float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.2);outgoingLight+=ke*f*${g.toFixed(2)}*(.55+.45*normal.y);}\n#include <opaque_fragment>`);
  };
  return m;
}
const ucMat = (c, o = {}) => ucKenar(new T3.MeshStandardMaterial({ color: ucR(c), roughness: 0.62, metalness: 0.08, ...o })),
  ucMet = (c, o = {}) => ucKenar(new T3.MeshStandardMaterial({ color: ucR(c), roughness: 0.24, metalness: 0.95, ...o })),
  ucIsi = (c, k = 1.7) => new T3.MeshBasicMaterial({ color: ucR(c).multiplyScalar(k) });
/* dönel gövde: [yükseklik, yarıçap] profili */
const ucTor = (p, sx = 1, sz = 1, n = 22) => new T3.LatheGeometry(p.map(([y, r]) => new T3.Vector2(Math.max(r, 0.0005), y)), n).scale(sx, 1, sz);
/* aşağı doğru uzanan uzuv: r0 üst, rm orta, r1 alt */
const ucUz = (r0, rm, r1, l) =>
  ucTor([
    [-l - r1 * 0.9, 0], [-l - r1 * 0.7, r1 * 0.7], [-l, r1], [-l * 0.72, (rm + r1) / 2], [-l * 0.38, rm], [0, r0], [r0 * 0.7, r0 * 0.72], [r0, 0],
  ], 1, 1, 14);

/* kumaş: ince dokuma, hafif kırışık ve dikiş yönünde ton farkı */
const ucKum = (c, o = {}) => {
  const m = new T3.MeshStandardMaterial({ color: ucR(c), roughness: 0.62, metalness: 0.06, ...o });
  m.onBeforeCompile = (s) => {
    s.uniforms.ke = { value: uc.renk[5] };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vK;uniform vec3 ke;${ucGurultu}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n{float g=atan(vK.x,vK.z);float kr=un(vec2(g*2.6+vK.y*5.,vK.y*17.))*.6+un(vec2(g*7.,vK.y*36.+g*3.))*.4;diffuseColor.rgb*=.87+.23*kr;float dk=.5+.5*sin((vK.y+g*.02)*620.);diffuseColor.rgb*=.965+.05*dk;}')
      .replace('#include <opaque_fragment>', '{float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.2);outgoingLight+=ke*f*.5*(.55+.45*normal.y);}\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'kumas';
  return m;
};
/* saç: tel tel ışık, uca doğru ikinci renk */
function ucSacMat(c, uc2, dip = -0.45) {
  const m = new T3.MeshStandardMaterial({ color: ucR(c), roughness: 0.4, metalness: 0.1 }),
    a = ucR(uc2 || c);
  m.onBeforeCompile = (s) => {
    s.uniforms.ke = { value: uc.renk[5] };
    s.uniforms.ucr = { value: a };
    s.uniforms.dip = { value: dip };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vK;uniform vec3 ke,ucr;uniform float dip;${ucGurultu}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n{float g=atan(vK.x,vK.z);float q=.5+.5*sin(g*46.+un(vK.xy*14.)*6.);diffuseColor.rgb=mix(ucr,diffuseColor.rgb,smoothstep(dip,.06,vK.y));diffuseColor.rgb*=.72+.46*q;}')
      .replace('#include <opaque_fragment>', '{vec3 nn=normalize(vViewPosition);float f=pow(1.-max(dot(nn,normal),0.),3.);outgoingLight+=ke*f*.4+diffuseColor.rgb*pow(max(0.,1.-abs(normal.y-.45)*3.2),2.)*.5;}\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'sac';
  return m;
}
/* kafa: tek parça yontulmuş yüz (çene, yanak, göz çukuru) */
function ucKafa(kad) {
  const g = new T3.SphereGeometry(1, 40, 30).rotateY(-Math.PI / 2),
    p = g.attributes.position,
    gs = (d, s) => Math.exp(-(d * d) / s);
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const as = cl((0.12 - y) / 1.1),
      on = cl(z * 2.2);
    x *= 1 - as * as * (kad ? 0.42 : 0.24);
    z *= 1 - as * as * 0.16;
    z += on * (0.17 * gs(y + 0.86, 0.06) * gs(x, 0.09) + 0.035 * gs(Math.abs(x) - 0.42, 0.05) * gs(y + 0.3, 0.07) - 0.055 * gs(Math.abs(x) - 0.37, 0.035) * gs(y - 0.02, 0.05) + (kad ? 0.01 : 0.03) * gs(y - 0.34, 0.02));
    p.setXYZ(i, x * (kad ? 0.144 : 0.15), y * 0.172, z * 0.15);
  }
  g.computeVertexNormals();
  return g;
}
/* tek saç tutamı: kökten uca incelir, uca doğru dışa kıvrılır */
function ucTutam(w, l, kiv = 0.35, yas = 0.42) {
  const g = new T3.CylinderGeometry(1, 1, 1, 6, 4, true).translate(0, -0.5, 0),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const s = -p.getY(i),
      r = w * Math.pow(Math.sin(Math.PI * (0.22 + 0.78 * s)), 0.8) + 0.0006;
    p.setXYZ(i, p.getX(i) * r, -s * l, p.getZ(i) * r * yas + kiv * l * s * s);
  }
  g.computeVertexNormals();
  return g;
}
/* tutamı kafa üstüne yerleştirir: az yön (0 ön), f tepeden açı, yat saçın yana yatması */
function ucSacKoy(ko, bas, m, az, f, w, l, kiv, yat = 0, r = 0.166) {
  const g = ucTutam(w, l, kiv);
  g.rotateZ(yat);
  g.rotateX(f - Math.PI / 2);
  g.rotateY(az);
  ko(bas, m, g, Math.sin(f) * Math.sin(az) * r * 0.95, 0.108 + Math.cos(f) * r * 1.04, Math.sin(f) * Math.cos(az) * r - 0.006);
}
/* bütün saç: üst üste binen sıralar; ust 0 tepe, şapkalılarda aşağıdan başlar */
function ucSacla(ko, bas, m, o) {
  const { boy = 0.1, kiv = 0.25, dag = 0.2, ust = 0, alt = 2.05, w = 0.034 } = o;
  let n = 0;
  for (let f = Math.max(0.12, ust); f < alt; f += 0.27) {
    const k = Math.max(5, Math.round(Math.sin(Math.min(f, 1.75)) * 19));
    for (let i = 0; i < k; i++) {
      const q = hsh(n++),
        az = ((i + (Math.round(f / 0.27) % 2) * 0.5) / k) * 6.2832 + (q - 0.5) * dag;
      /* yüz açık kalır */
      const on = Math.abs(((az + Math.PI) % 6.2832) - Math.PI);
      if (on < 1.18 && f > 0.62) continue;
      if (on < 1.6 && f > 1.5) continue;
      ucSacKoy(ko, bas, m, az, f, w * (0.85 + q * 0.4), boy * (0.8 + hsh(n + 50) * 0.5), kiv * (0.5 + hsh(n + 90)), (hsh(n + 20) - 0.5) * dag * 2.4);
    }
  }
}
/* el: avuç, hafif kıvrık dört parmak ve başparmak */
function ucEl(ko, e, m, s, k = 1) {
  const kp = (r, l) => new T3.CapsuleGeometry(r * k, l * k, 4, 8);
  ko(e, m, new T3.SphereGeometry(0.036 * k, 14, 10).scale(0.78, 1.15, 1.02), 0, -0.272, 0.004);
  for (let i = 0; i < 4; i++) {
    const z = (0.026 - i * 0.0165) * k,
      l = [0.021, 0.026, 0.024, 0.017][i];
    ko(e, m, kp(0.0095, l), s * 0.003, -0.313 - l * 0.35, z + 0.002, -0.12, 0, s * 0.18);
    ko(e, m, kp(0.0088, l * 0.75), -s * 0.0095, -0.341 - l * 0.7, z + 0.006, -0.2, 0, -s * 0.85);
  }
  ko(e, m, kp(0.0105, 0.026), -s * 0.02, -0.288, 0.037, -0.5, 0, -s * 0.35);
}
/* spor ayakkabı: taban, burun, dil, bağcık, ışıklı şerit */
function ucAyakkabi(ko, a, ana, koyu, isi, k = 1) {
  const T = T3,
    kup = (w, h, d, r) => new T.RoundedBoxGeometry(w * k, h * k, d * k, 3, r * k),
    beyaz = koyu;
  ko(a, ana, new T.SphereGeometry(0.05 * k, 18, 12).scale(1, 0.82, 1.5), 0, -0.012, 0.1);
  ko(a, ana, kup(0.092, 0.072, 0.17, 0.034), 0, -0.006, 0.02);
  ko(a, ana, new T.CylinderGeometry(0.05 * k, 0.05 * k, 0.07 * k, 18), 0, 0.034, -0.016);
  ko(a, koyu, new T.TorusGeometry(0.05 * k, 0.011 * k, 8, 20).rotateX(Math.PI / 2), 0, 0.066, -0.016);
  for (let i = 0; i < 3; i++) ko(a, beyaz, kup(0.056, 0.009, 0.011, 0.004), 0, 0.034 - i * 0.008, 0.052 + i * 0.022, 0.4);
  ko(a, ucMat([244, 246, 252], { roughness: 0.4 }), kup(0.104, 0.028, 0.256, 0.013), 0, -0.047, 0.042);
  ko(a, isi, kup(0.107, 0.009, 0.2, 0.004), 0, -0.046, 0.03);
}
function ucInsan(c) {
  if (c.kad) return ucKadin(c);
  const T = T3,
    kok = new T.Group(),
    sk = c.sk || [236, 190, 156],
    top = ucKum(c.top, { roughness: 0.55 }),
    kol = c.bare ? ucMat(sk, { roughness: 0.55 }) : ucKum(c.slv || c.top, { roughness: 0.58 }),
    pan = ucKum(c.leg, { roughness: 0.72 }),
    ten = ucMat(sk, { roughness: 0.58 }),
    sac = ucSacMat(c.h, mix(c.h, [255, 255, 255], 0.22), -0.1),
    isi = ucIsi(c.acc),
    koyu = ucMat([26, 28, 42], { roughness: 0.4, metalness: 0.4 }),
    altin = ucMet([255, 196, 92]);
  const yer = new Map();
  /* her eklemdeki parçalar malzemeye göre birleştirilir, böylece çizim hızlı kalır */
  const ko = (e, m, g, x = 0, y = 0, z = 0, a = 0, b = 0, d = 0) => {
    if (!yer.has(e)) yer.set(e, new Map());
    const k = yer.get(e);
    if (!k.has(m)) k.set(m, []);
    k.get(m).push([g, x, y, z, a, b, d]);
  };
  const ek = (ust, x, y, z) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    ust.add(g);
    return g;
  };
  const kal = ek(kok, 0, 0.93, 0),
    gv = ek(kal, 0, 0.03, 0),
    bas = ek(gv, 0, 0.655, 0.01);
  bas.scale.setScalar(1.22);
  const kup = (w, h, d, r = 0.03) => new T.RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)),
    top3 = (r, sx = 1, sy = 1, sz = 1, n = 18) => new T.SphereGeometry(r, n, Math.round(n * 0.7)).scale(sx, sy, sz),
    hal = (r, k, sx = 1, sz = 1, n = 28, ar) => new T.TorusGeometry(r, k, 8, n, ar).rotateX(Math.PI / 2).scale(sx, 1, sz);

  /* kalça ve gövde */
  ko(kal, pan, ucTor([[-0.085, 0], [-0.08, 0.1], [-0.03, 0.176], [0.06, 0.176], [0.1, 0.165]], 1, 0.76));
  ko(kal, koyu, hal(0.172, 0.021, 1, 0.76), 0, 0.07, 0);
  ko(kal, isi, kup(0.05, 0.036, 0.02), 0, 0.07, 0.137);
  const gvM = c.bare ? ten : top,
    PR = [[0.0, 0.17], [0.05, 0.182], [0.16, 0.18], [0.28, 0.205], [0.38, 0.22], [0.46, 0.206], [0.52, 0.146], [0.56, 0.078], [0.6, 0.066]],
    ry = (y) => {
      for (let i = 1; i < PR.length; i++) if (y <= PR[i][0]) return lerp(PR[i - 1][1], PR[i][1], (y - PR[i - 1][0]) / (PR[i][0] - PR[i - 1][0]));
      return 0.066;
    },
    serit = (y0, y1, f, w, o = 0.004) =>
      new T.LatheGeometry(Array.from({ length: 10 }, (_, i) => new T.Vector2(ry(lerp(y0, y1, i / 9)) + o, lerp(y0, y1, i / 9))), Math.max(2, Math.ceil(w * 7)), f - w / 2, w).scale(1, 1, 0.7);
  ko(gv, gvM, ucTor(PR, 1, 0.7, 30));
  for (const s of [-1, 1]) ko(gv, c.bare ? ten : kol, top3(0.088, 1, 0.95, 0.95), s * 0.225, 0.455, 0);
  ko(gv, ten, new T.CylinderGeometry(0.058, 0.068, 0.12, 14), 0, 0.6, 0.005);
  if (c.bare) {
    for (const s of [-1, 1]) ko(gv, ten, top3(0.1, 1.0, 0.66, 0.42, 22), s * 0.078, 0.392, 0.108);
    ko(kal, ucMat(c.leg, { roughness: 0.35 }), ucTor([[-0.2, 0.2], [0.1, 0.18]], 1, 0.8));
  } else if (!c.coat) {
    ko(gv, koyu, hal(0.181, 0.017, 1, 0.71), 0, 0.03, 0);
    ko(gv, isi, serit(0.05, 0.445, 0, 0.075));
    if (!c.brass && !c.core && !c.strap) {
      /* cepler, omuz dikişi, kapüşon ipleri */
      for (const s of [-1, 1]) {
        ko(gv, koyu, serit(0.1, 0.19, s * 0.66, 0.05, 0.006));
        ko(gv, gvM, serit(0.075, 0.2, s * 0.42, 0.42, 0.007));
        ko(gv, isi, new T.CapsuleGeometry(0.0055, 0.075, 3, 6), s * 0.042, 0.462, 0.128, -0.32);
      }
    }
    ko(gv, gvM, ucTor([[-0.045, 0.176], [-0.035, 0.193], [0.02, 0.193], [0.035, 0.178]], 1, 0.75, 28));
    ko(gv, gvM, hal(0.088, 0.034, 1.05, 0.95), 0, 0.555, -0.005, 0.18);
    /* sırtta yansıtıcı şerit */
    if (!c.pack && !c.cape && !c.eq && !c.lines) {
      ko(gv, isi, serit(0.4, 0.42, Math.PI, 1.25));
      ko(gv, isi, serit(0.355, 0.369, Math.PI, 0.85));
    }
  }
  /* kollar */
  const elM = c.gl ? ucMat(c.gl, { roughness: 0.35 }) : ten,
    kl = [-1, 1].map((s) => {
      const u = ek(gv, s * 0.243, 0.45, 0),
        d = ek(u, 0, -0.27, 0);
      ko(u, kol, ucUz(0.084, 0.073, 0.06, 0.27));
      ko(d, kol, ucUz(0.06, 0.058, 0.044, 0.235));
      if (!c.bare) ko(d, koyu, hal(0.044, 0.011), 0, -0.225, 0);
      const m = c.gl2 ? ucMat(s > 0 ? c.gl2 : c.gl, { roughness: 0.25 }) : elM;
      if (c.gl2) {
        ko(d, m, top3(0.092, 1, 1.12, 1.12), 0, -0.3, 0.012);
        ko(d, m, top3(0.042), -s * 0.075, -0.27, 0.035);
      } else {
        ucEl(ko, d, m, s, 1.12);
      }
      if (c.watch && s < 0) {
        ko(d, koyu, kup(0.1, 0.05, 0.1, 0.02), 0, -0.19, 0);
        ko(d, isi, kup(0.05, 0.03, 0.012), 0, -0.19, 0.055);
      }
      u.d = d;
      return u;
    });
  /* bacaklar ve ayakkabı */
  const ayk = ucMat(mix(c.shoe || mix(c.acc, [240, 243, 252], 0.72), [240, 243, 252], 0.3), { roughness: 0.4 }),
    bc = [-1, 1].map((s) => {
      const u = ek(kal, s * 0.092, -0.045, 0),
        d = ek(u, 0, -0.4, 0),
        a = ek(d, 0, -0.4, 0);
      ko(u, pan, c.bare ? ucTor([[-0.3, 0.118], [-0.28, 0.124], [0, 0.112], [0.07, 0.07], [0.1, 0]], 1, 1, 18) : ucUz(0.112, 0.1, 0.076, 0.4));
      if (c.bare) ko(u, ten, ucUz(0.09, 0.09, 0.07, 0.4));
      ko(d, c.bare ? ten : pan, ucUz(0.074, 0.08, 0.056, 0.36));
      ko(d, c.bare ? ayk : koyu, hal(0.056, 0.014), 0, -0.35, 0);
      ucAyakkabi(ko, a, ayk, koyu, isi, 1.05);
      if (c.lines) ko(u, isi, kup(0.012, 0.3, 0.012, 0.004), s * 0.096, -0.2, 0);
      else if (!c.bare) {
        ko(u, koyu, kup(0.012, 0.085, 0.05, 0.005), s * 0.103, -0.1, 0.02, 0.25);
        ko(u, pan, kup(0.03, 0.1, 0.09, 0.014), s * 0.09, -0.24, 0, 0, 0, s * 0.07);
      }
      if (!c.bare) ko(d, pan, hal(0.06, 0.014), 0, -0.325, 0);
      u.d = d;
      u.a = a;
      return u;
    });
  /* baş */
  ko(bas, ten, ucKafa(0), 0, 0.105, 0);
  if (!c.mask && !c.helm) {
    ko(bas, ten, top3(0.019, 0.95, 0.85, 1.05), 0, 0.073, 0.15);
    ko(bas, ten, top3(0.013, 0.8, 2.1, 0.8), 0, 0.096, 0.143, -0.2);
  }
  if (!c.hood && !c.helm) for (const s of [-1, 1]) ko(bas, ten, top3(0.034, 0.5, 1, 0.75), s * 0.147, 0.095, -0.005);
  if (!c.helm) {
    const ak = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 }),
      goz = new T.MeshBasicMaterial({ color: 0x140c12 }),
      par = new T.MeshBasicMaterial({ color: 0xffffff }),
      iris = c.eye ? ucIsi(c.eye, 1.3) : ucMat([112, 70, 44], { roughness: 0.15, emissive: ucR([112, 70, 44]), emissiveIntensity: 0.35 }),
      kas = c.hs == 'none' ? koyu : sac;
    for (const s of [-1, 1]) {
      ko(bas, ak, top3(0.034, 1.06, 1.02, 0.5), s * 0.056, 0.108, 0.1235, 0, s * 0.24);
      ko(bas, iris, top3(0.0225, 1, 1.1, 0.45), s * 0.054, 0.107, 0.1365, 0, s * 0.2);
      ko(bas, goz, top3(0.0118, 1, 1.12, 0.5, 10), s * 0.0525, 0.107, 0.1432, 0, s * 0.2);
      ko(bas, par, top3(0.0055, 1, 1, 0.6, 8), s * 0.0525 + 0.0075, 0.1125, 0.1478);
      /* üst göz kapağı: bakış daha canlı ve kendinden emin */
      ko(bas, ten, new T.SphereGeometry(0.0375, 16, 8, 0, 6.2832, 0, 0.86).rotateX(0.24).scale(1.08, 1.02, 0.62), s * 0.056, 0.1085, 0.1225, 0, s * 0.24, s * 0.06);
      ko(bas, goz, new T.TorusGeometry(0.0345, 0.0034, 5, 14, 2.5).rotateZ(0.32).scale(1.05, 0.62, 1), s * 0.056, 0.107, 0.1365, 0, s * 0.26);
      ko(bas, kas, new T.CapsuleGeometry(0.0078, 0.046, 4, 8).rotateZ(Math.PI / 2).scale(1, 1.15, 0.8), s * 0.058, 0.163, 0.134, -0.2, s * 0.3, s * (c.laser || c.mask ? -0.3 : -0.1));
      if (c.laser) ko(bas, isi, kup(0.06, 0.012, 0.02), s * 0.056, 0.112, 0.158);
    }
    if (!c.mask) {
      const dud = ucMat(mix(sk, [150, 50, 56], 0.62), { roughness: 0.5 });
      ko(bas, dud, new T.TorusGeometry(0.033, 0.0052, 6, 16, 1.9).rotateZ(Math.PI + 0.62).scale(1, 0.72, 1), 0.004, 0.048, 0.1375, 0.12);
      ko(bas, dud, top3(0.0115, 1.7, 0.4, 0.5, 10), 0.002, 0.0195, 0.1345);
    }
  }
  /* saç */
  const hs = c.hs,
    kap2 = (r, a, eg) => new T.SphereGeometry(r, 26, 16, 0, 6.2832, 0, a).rotateX(eg);
  if (hs != 'none' && !c.hood && !c.helm) {
    const k = hs == 'buzz' ? 0.163 : 0.169;
    ko(bas, sac, kap2(k, 1.72, -0.5).scale(0.94, 1.06, 1.0), 0, 0.112, -0.006);
    if (hs != 'buzz') {
      const us = c.cap ? 1.42 : c.gog && c.gog != 'on' ? 0.5 : 0;
      if (hs == 'curly')
        for (let i = 0; i < 96; i++) {
          const a = i * 2.39996,
            y = 1 - (i / 96) * 1.3,
            q = Math.sqrt(Math.max(0, 1 - y * y)),
            z = Math.sin(a) * q;
          if (z > 0.3 && y < 0.58) continue;
          ko(bas, sac, new T.TorusGeometry(0.019 + hsh(i) * 0.01, 0.0145, 5, 8).rotateX(hsh(i + 5) * 3).rotateY(hsh(i + 9) * 3), Math.cos(a) * q * 0.166, 0.14 + y * 0.166, z * 0.168 - 0.012);
        }
      else ucSacla(ko, bas, sac, hs == 'messy' ? { boy: 0.105, kiv: 0.1, dag: 0.42, ust: us, w: 0.036 } : hs == 'bun' ? { boy: 0.1, kiv: -0.3, dag: 0.1, ust: us, alt: 1.9 } : { boy: 0.09, kiv: -0.2, dag: 0.22, ust: us });
      /* perçem: yana taranmış tutamlar */
      if (!c.cap && hs != 'curly' && hs != 'bun')
        for (let i = 0; i < 9; i++) {
          const q = (i - 4) / 4;
          ucSacKoy(ko, bas, sac, q * 0.95, 0.62 + Math.abs(q) * 0.12, 0.031, (hs == 'messy' ? 0.115 : 0.088) * (0.85 + hsh(i + 7) * 0.35), hs == 'messy' ? -0.12 : -0.3, -0.32 - q * 0.3 + (hsh(i) - 0.5) * 0.3, 0.17);
        }
      if (hs == 'messy' && !c.cap) for (let i = 0; i < 7; i++) ucSacKoy(ko, bas, sac, i * 0.9, 0.2 + (i % 3) * 0.12, 0.036, 0.1, 0.6, 0, 0.172);
      if (hs == 'long') {
        ko(bas, sac, ucTor([[-0.3, 0.06], [-0.22, 0.13], [-0.05, 0.172], [0.12, 0.17], [0.2, 0.12]], 1, 0.6), 0, 0.06, -0.066);
        for (const s of [-1, 1]) ko(bas, sac, new T.CapsuleGeometry(0.036, 0.24, 4, 9), s * 0.147, 0.02, 0.03, 0.05, 0, s * 0.05);
      }
      if (hs == 'bun') {
        ko(bas, sac, top3(0.082), 0, 0.275, -0.1);
        ko(bas, isi, hal(0.05, 0.013), 0, 0.225, -0.085, -0.6);
      }
    }
  }
  if (c.beard) {
    /* sakal: çene hattı boyunca kısa tutamlar, üstte bıyık */
    for (let j = 0; j < 3; j++)
      for (let i = -7; i <= 7; i++) {
        const q = Math.abs(i / 7);
        ucSacKoy(ko, bas, sac, (i + (j % 2) * 0.5) * 0.19, 2.28 - q * 0.62 + j * 0.13, 0.019, 0.042 + hsh(i + 30 + j) * 0.014, 0.1, (hsh(i + j * 9) - 0.5) * 0.3, 0.15 + (1 - q) * 0.022);
      }
    for (const s of [-1, 1]) ko(bas, sac, new T.CapsuleGeometry(0.0085, 0.032, 4, 8).rotateZ(Math.PI / 2 - s * 0.28), s * 0.019, 0.0585, 0.143, 0, s * 0.25);
  }
  if (c.hood) {
    const m = ucMat(c.hood, { roughness: 0.75, side: T.DoubleSide });
    ko(bas, m, new T.SphereGeometry(0.2, 26, 18, 0, 6.2832, 0, 2.15).rotateX(-0.92).scale(0.97, 1.08, 1.04), 0, 0.105, -0.018);
    ko(bas, m, hal(0.168, 0.026, 0.94, 1.12), 0, 0.118, 0.062, 1.33);
    ko(gv, m, hal(0.115, 0.052, 1.15, 0.95), 0, 0.55, -0.02, 0.2);
    if (c.cat)
      for (const s of [-1, 1]) {
        ko(bas, m, new T.ConeGeometry(0.066, 0.13, 4), s * 0.105, 0.325, -0.02, 0, 0, -s * 0.3);
        ko(bas, ucIsi(c.cat, 1.3), new T.ConeGeometry(0.036, 0.085, 4), s * 0.103, 0.318, 0.016, 0, 0, -s * 0.3);
        ko(bas, sac, new T.ConeGeometry(0.03, 0.09, 6), s * 0.05, 0.225, 0.13, 2.4, 0, s * 0.2);
      }
  }
  if (c.mask) ko(bas, ucMat(c.mask, { roughness: 0.45 }), ucTor([[-0.085, 0.075], [-0.062, 0.115], [-0.02, 0.146], [0.04, 0.162], [0.092, 0.164]], 0.97, 1.03, 26), 0, 0.005, 0.012);
  if (c.helm) {
    const m = ucMet(c.helm, { roughness: 0.3 });
    ko(bas, m, top3(0.188, 0.95, 1.12, 1.02, 28), 0, 0.105, 0);
    ko(bas, altin, new T.TorusGeometry(0.19, 0.014, 6, 30, Math.PI).rotateY(Math.PI / 2).scale(1, 1.12, 1.02), 0, 0.11, 0);
    ko(bas, isi, new T.CylinderGeometry(0.183, 0.183, 0.03, 26, 1, true, -0.85, 1.7), 0, 0.118, 0.012);
    ko(bas, altin, new T.ConeGeometry(0.05, 0.2, 4).scale(0.35, 1, 1.5), 0, 0.33, -0.05, -0.35);
  }
  if (c.cap) {
    const m = ucMat(c.cap, { roughness: 0.55 });
    ko(bas, m, kap2(0.186, 1.5, -0.16).scale(0.97, 1.0, 1.04), 0, 0.135, -0.004);
    ko(bas, m, new T.CylinderGeometry(0.15, 0.15, 0.014, 24, 1, false, -1.25, 2.5).scale(0.95, 1, 1.35), 0, 0.17, 0.075, 0.16);
    ko(bas, koyu, hal(0.182, 0.008, 0.97, 1.04), 0, 0.15, 0, -0.1);
  }
  if (c.hp) {
    const m = ucMat(c.hp, { roughness: 0.28, emissive: ucR(c.hp), emissiveIntensity: 0.35 });
    ko(bas, m, new T.TorusGeometry(0.192, 0.0165, 9, 34, Math.PI), 0, 0.12, -0.012);
    for (const s of [-1, 1]) {
      ko(bas, m, new T.CylinderGeometry(0.062, 0.066, 0.046, 20), s * 0.186, 0.102, -0.008, 0, 0, Math.PI / 2);
      ko(bas, koyu, new T.CylinderGeometry(0.056, 0.056, 0.05, 20), s * 0.165, 0.102, -0.008, 0, 0, Math.PI / 2);
      ko(bas, isi, new T.TorusGeometry(0.04, 0.006, 6, 20).rotateY(Math.PI / 2), s * 0.21, 0.102, -0.008);
    }
  }
  if (c.band) ko(bas, ucMat(c.band, { emissive: ucR(c.band), emissiveIntensity: 0.25 }), hal(0.172, 0.018, 0.95, 1.0), 0, 0.182, -0.002, 0.1);
  if (c.visor) ko(bas, ucKenar(new T.MeshStandardMaterial({ color: ucR(c.visor), emissive: ucR(c.visor), emissiveIntensity: 0.8, roughness: 0.08, metalness: 0.6 })), new T.CylinderGeometry(0.178, 0.17, 0.082, 28, 1, true, -1.35, 2.7).scale(0.95, 1, 1), 0, 0.115, 0.008);
  if (c.lens) ko(bas, isi, new T.CylinderGeometry(0.174, 0.174, 0.034, 28, 1, true, -1.2, 2.4).scale(0.96, 1, 1), 0, 0.113, 0.004);
  if (c.gog) {
    const y = c.gog == 'on' ? 0.112 : 0.215,
      z = c.gog == 'on' ? 0.148 : 0.118;
    ko(bas, koyu, hal(0.174, 0.013, 0.96, 1.0), 0, y, -0.002, c.gog == 'on' ? 0 : 0.15);
    for (const s of [-1, 1]) {
      ko(bas, altin, new T.TorusGeometry(0.044, 0.013, 8, 20), s * 0.058, y, z, c.gog == 'on' ? 0 : -0.55, s * 0.25);
      ko(bas, ucIsi(c.gog == 'on' ? [120, 215, 235] : [255, 170, 80], 0.9), new T.CylinderGeometry(0.04, 0.04, 0.012, 20), s * 0.058, y, z, Math.PI / 2 - (c.gog == 'on' ? 0 : 0.55), 0, -s * 0.25);
    }
  }
  if (c.mono) ko(bas, altin, new T.TorusGeometry(0.041, 0.008, 7, 22), 0.056, 0.112, 0.157, 0, 0.2);
  if (c.ear) ko(bas, isi, top3(0.022), 0.163, 0.09, 0.012);

  /* gövde aksesuarları */
  if (c.pack) {
    const m = ucMat(c.pack, { roughness: 0.55 });
    ko(gv, m, kup(0.31, 0.4, 0.16, 0.06), 0, 0.3, -0.235);
    ko(gv, m, kup(0.24, 0.15, 0.06, 0.028), 0, 0.2, -0.325);
    ko(gv, isi, kup(0.2, 0.012, 0.008, 0.003), 0, 0.285, -0.358);
    for (const s of [-1, 1]) ko(gv, koyu, new T.TorusGeometry(0.15, 0.017, 6, 20, Math.PI).rotateY(Math.PI / 2).scale(1, 1.28, 0.95), s * 0.125, 0.33, -0.01);
    if (c.clock) {
      ko(gv, ucMat([255, 246, 224]), new T.CylinderGeometry(0.095, 0.095, 0.016, 28), 0, 0.39, -0.32, Math.PI / 2);
      ko(gv, altin, new T.TorusGeometry(0.098, 0.012, 8, 28), 0, 0.39, -0.325);
      ko(gv, koyu, kup(0.011, 0.065, 0.01, 0.004), 0, 0.417, -0.334);
      ko(gv, koyu, kup(0.05, 0.011, 0.01, 0.004), 0.021, 0.39, -0.334);
    }
  }
  if (c.coat) {
    const m = ucKum(c.top, { roughness: 0.6, side: T.DoubleSide });
    ko(kal, m, new T.LatheGeometry([[0.34, -0.5], [0.285, -0.25], [0.215, 0], [0.19, 0.09]].map((a) => new T.Vector2(a[0], a[1])), 30, 0.3, 5.68).scale(1, 1, 0.96));
    ko(gv, m, new T.CylinderGeometry(0.125, 0.105, 0.12, 24, 1, true, 0.55, 5.18), 0, 0.6, -0.01);
    ko(gv, koyu, kup(0.1, 0.32, 0.02), 0, 0.36, 0.14, -0.09);
    ko(gv, isi, kup(0.022, 0.2, 0.012, 0.004), 0, 0.38, 0.156, -0.09);
    ko(kal, koyu, hal(0.195, 0.017, 1, 0.8), 0, 0.09, 0);
  }
  if (c.collar && !c.coat) ko(gv, top, new T.CylinderGeometry(0.13, 0.105, 0.12, 24, 1, true, 0.55, 5.18), 0, 0.6, -0.01);
  if (c.strap) {
    const m = ucMat(c.strap);
    for (const s of [-1, 1]) {
      ko(gv, m, kup(0.052, 0.36, 0.018), s * 0.096, 0.31, 0.15, -0.13);
      ko(gv, m, kup(0.052, 0.4, 0.018), s * 0.092, 0.3, -0.15, 0.08, 0, s * 0.16);
      ko(gv, altin, kup(0.03, 0.03, 0.012), s * 0.096, 0.21, 0.163);
    }
    ko(gv, m, ucTor([[0, 0.187], [0.17, 0.183]], 1, 0.74));
  }
  if (c.lines) {
    for (const s of [-1, 1]) {
      ko(gv, isi, kup(0.0125, 0.36, 0.012, 0.004), s * 0.1, 0.29, 0.146, -0.1, 0, s * 0.18);
      ko(gv, isi, kup(0.0125, 0.36, 0.012, 0.004), s * 0.1, 0.29, -0.146, 0.1, 0, s * 0.18);
      ko(kl[s < 0 ? 0 : 1], isi, kup(0.012, 0.2, 0.012, 0.004), s * 0.069, -0.13, 0);
    }
    ko(gv, isi, kup(0.13, 0.0125, 0.012, 0.004), 0, 0.2, -0.143);
  }
  if (c.eq) for (let i = 0; i < 5; i++) ko(gv, ucIsi(i % 2 ? c.acc : c.hp, 1.5), kup(0.026, 0.07 + [0.05, 0.14, 0.2, 0.11, 0.06][i], 0.012, 0.004), (i - 2) * 0.042, 0.33, -0.153);
  if (c.crest) ko(gv, isi, new T.OctahedronGeometry(0.036).scale(1, 1.2, 0.4), 0.09, 0.4, 0.148);
  if (c.core) {
    for (const z of [0.142, -0.142]) {
      ko(gv, isi, top3(0.044, 1, 1, 0.5), 0, 0.35, z);
      ko(gv, altin, new T.TorusGeometry(0.06, 0.013, 8, 26), 0, 0.35, z);
    }
  }
  if (c.pauld) {
    const m = ucMet([74, 74, 86], { roughness: 0.32 });
    for (const s of [-1, 1]) {
      ko(kl[s < 0 ? 0 : 1], m, new T.SphereGeometry(0.128, 18, 10, 0, 6.2832, 0, 1.6).scale(1, 0.85, 1.1), s * 0.012, 0.012, 0, 0, 0, -s * 0.28);
      ko(kl[s < 0 ? 0 : 1], altin, hal(0.127, 0.0115, 1, 1.1), s * 0.012, 0.01, 0, 0, 0, -s * 0.28);
      ko(bc[s < 0 ? 0 : 1].d, m, top3(0.072, 1, 1.1, 0.8), 0, 0.01, 0.028);
    }
  }
  if (c.brass) {
    for (let i = 0; i < 3; i++) ko(gv, altin, top3(0.015), 0.04, 0.16 + i * 0.085, 0.142 + i * 0.012);
    ko(gv, altin, new T.TorusGeometry(0.06, 0.006, 6, 18, 2.6), -0.06, 0.2, 0.144, 0, 0, 3.6);
  }
  if (c.lamp) {
    ko(gv, koyu, new T.CylinderGeometry(0.034, 0.028, 0.1, 12), 0.2, 0.545, 0.05, Math.PI / 2);
    ko(gv, ucIsi([255, 240, 200], 3), new T.CylinderGeometry(0.029, 0.029, 0.012, 14), 0.2, 0.545, 0.105, Math.PI / 2);
  }
  const say = { kal, gv, bas, kl, bc, dal: [], don: [] };
  /* rüzgârda dalgalanan kumaşlar: pelerin, atkı, kurdele */
  const kumas = (ust, w, h, m, x, y, z, k) => {
    const g = new T.PlaneGeometry(w, h, 6, 12);
    g.translate(0, -h / 2, 0);
    const n = new T.Mesh(g, m);
    n.position.set(x, y, z);
    ust.add(n);
    n.userData.p = g.attributes.position.array.slice();
    n.userData.k = k;
    n.userData.h = h;
    say.dal.push(n);
  };
  if (c.cape) {
    ko(gv, altin, hal(0.125, 0.017, 1.2, 0.85), 0, 0.54, 0, 0.15);
    kumas(gv, 0.56, 1.12, ucMat(c.cape, { roughness: 0.5, side: T.DoubleSide, emissive: ucR(c.cape), emissiveIntensity: 0.12 }), 0, 0.535, -0.115, 1);
  }
  if (c.scarf) {
    const m = ucMat(c.scarf, { side: T.DoubleSide, emissive: ucR(c.scarf), emissiveIntensity: 0.25 });
    ko(gv, m, hal(0.098, 0.04, 1.08, 1), 0, 0.575, 0);
    kumas(gv, 0.13, 0.7, m, 0.07, 0.58, -0.1, 1.7);
  }
  if (c.ribbon) for (const s of [-1, 1]) kumas(bas, 0.045, 0.62, ucIsi(c.acc, 1.2), s * 0.03, 0.15, -0.19, 2);
  for (const n of say.dal) n.material.side = T.DoubleSide;
  if (c.gears) {
    for (const [r, x, y, v] of [[0.42, 0, 0.42, 0.5], [0.2, 0.46, 0.12, -1.1]]) {
      const m = new T.Mesh(ucDisli(r, 14, 0.05), altin);
      m.position.set(x, y, -0.34);
      gv.add(m);
      say.don.push([m, 'z', v]);
    }
  }
  if (c.rings)
    for (const [r, a, v] of [[0.52, 0.3, 1.3], [0.44, -0.5, -1.7], [0.58, 1.2, 0.8]]) {
      const g = ek(gv, 0, 0.2, 0),
        m = new T.Mesh(new T.TorusGeometry(r, 0.0095, 7, 60), isi);
      g.rotation.set(Math.PI / 2 + a, 0, 0);
      g.add(m);
      m.add(new T.Mesh(top3(0.027), isi).translateX(r));
      say.don.push([m, 'z', v]);
    }
  if (c.board) {
    const b = (say.kay = ek(kok, 0, 0.03, 0));
    ko(b, ucMet([70, 74, 120]), kup(0.32, 0.05, 1.05, 0.025), 0, 0, 0);
    ko(b, isi, kup(0.335, 0.014, 1.07, 0.006), 0, -0.012, 0);
    for (const z of [-0.34, 0.34]) ko(b, isi, new T.CylinderGeometry(0.08, 0.1, 0.02, 16), 0, -0.035, z);
  }
  for (const [e, k] of yer) for (const [m, l] of k) e.add(new T.Mesh(ucBir(l), m));
  kok.userData = say;
  say.c = c;
  return kok;
}
const hsh = (i) => {
  const s = Math.sin(i * 91.7 + 3.1) * 4375.5;
  return s - Math.floor(s);
};
function ucDisli(r, n, d) {
  const s = new T3.Shape();
  for (let i = 0; i < n * 4; i++) {
    const a = (i / (n * 4)) * Math.PI * 2,
      q = i % 4 < 2 ? r : r * 0.82;
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q);
  }
  const yol = (x, y, k) => {
    const h = new T3.Path();
    h.absarc(x, y, k, 0, 6.2832, true);
    s.holes.push(h);
  };
  yol(0, 0, r * 0.17);
  for (let i = 0; i < 5; i++) yol(Math.cos(i * 1.2566) * r * 0.48, Math.sin(i * 1.2566) * r * 0.48, r * 0.17);
  const g = new T3.ExtrudeGeometry(s, { depth: d, bevelSize: r * 0.03, bevelThickness: r * 0.03, bevelSegments: 2, curveSegments: 10 });
  g.translate(0, 0, -d / 2);
  return g;
}

/* duruş: koşma, zıplama, kayma, bekleme */
function ucPoz(k, o, t, dt = 0.016) {
  const u = k.userData,
    { kal, gv, bas, kl, bc } = u,
    y = Math.min(1, dt * 16),
    h = (g, x, yy, z) => {
      g.rotation.x += (x - g.rotation.x) * y;
      g.rotation.y += (yy - g.rotation.y) * y;
      g.rotation.z += (z - g.rotation.z) * y;
    };
  let ky = 0.93;
  if (o.idle) {
    const n = Math.sin(t * 2);
    h(gv, 0.02 + n * 0.012, 0.06, 0.015);
    h(bas, -n * 0.02 - 0.03, Math.sin(t * 0.7) * 0.22, 0.02);
    h(kl[0], 0.12 + n * 0.03, 0, -0.16);
    h(kl[0].d, -0.32, 0, 0);
    h(kl[1], -0.18, 0.35, 0.72);
    h(kl[1].d, -0.5, 0, -1.72);
    h(bc[0], -0.05, -0.12, -0.075);
    h(bc[1], 0.06, 0.22, 0.12);
    h(bc[0].d, 0.06, 0, 0);
    h(bc[1].d, 0.08, 0, 0);
    ky = 0.925 + n * 0.004;
    if (u.kad) {
      /* kadın duruşu: ağırlık tek bacakta, el belde */
      h(kal, 0, -0.1, 0.055);
      h(gv, 0.0, 0.1, -0.085 + n * 0.008);
      h(bas, -0.02, Math.sin(t * 0.7) * 0.2, 0.075);
      h(kl[0], 0.1 + n * 0.03, 0, -0.2);
      h(kl[0].d, -0.28, 0, 0.1);
      h(kl[1], -0.1, 0.35, 0.86);
      h(kl[1].d, -0.4, 0, -1.92);
      h(bc[0], 0.02, -0.05, -0.05);
      h(bc[1], -0.16, 0.3, 0.05);
      h(bc[1].d, 0.26, 0, 0);
    }
  } else if (o.dus != null) {
    /* düşüş: -1 deliğe girerken, 0 başta çırpınma, 1 yere iniş */
    const p = o.dus,
      pan = p < 0 ? 1 : 1 - cl((p - 0.24) / 0.14),
      inis = cl((p - 0.8) / 0.14),
      a = t * 17,
      kr = (x, s, i) => lerp(lerp(s, x, pan), i, inis);
    h(gv, kr(0.1 + Math.sin(a * 0.6) * 0.18, -0.24, 0.3), kr(Math.sin(a * 0.45) * 0.3, 0, 0), 0);
    h(bas, kr(-0.3 + Math.sin(a * 0.5) * 0.3, -0.62, 0.05), kr(Math.sin(a * 0.7) * 0.5, 0, 0), 0);
    kl.forEach((b, i) => {
      const y1 = i ? 1 : -1,
        q = a + i * 2.3;
      /* kollar: değirmen gibi çırpınır, sonra yana açılıp süzülür, inişte yukarı kalkar */
      h(b, kr(Math.cos(q) * 1.1, -0.3 + Math.sin(t * 21 + i) * 0.06, -0.3), 0, y1 * kr(1.95 + Math.sin(q) * 0.75, 1.42 + Math.sin(t * 23 + i * 2) * 0.07, 2.1));
      h(b.d, kr(-0.5 + Math.sin(q * 1.3) * 0.5, -0.85, -0.35), 0, 0);
    });
    bc.forEach((b, i) => {
      const y1 = i ? 1 : -1,
        q = a * 0.9 + i * Math.PI;
      /* bacaklar: havada tekme atar, süzülürken açılır, inişte öne toplanır */
      h(b, kr(-0.25 + Math.sin(q) * 0.95, 0.42 + Math.sin(t * 11 + i * Math.PI) * 0.24, i ? -0.75 : -1.15), 0, y1 * kr(0.18, 0.36, 0.1));
      h(b.d, kr(0.95 + Math.cos(q) * 0.7, 0.95 + Math.sin(t * 11 + i * Math.PI + 1) * 0.35, 0.95), 0, 0);
    });
  } else if (o.sl) {
    h(gv, -0.72, 0.15, 0);
    h(bas, 0.55, 0, 0);
    h(kl[0], 1.15, 0, -0.55);
    h(kl[1], 0.55, 0, 0.85);
    h(kl[0].d, -0.5, 0, 0);
    h(kl[1].d, -0.8, 0, 0);
    h(bc[0], -1.42, 0, -0.08);
    h(bc[1], -1.15, 0, 0.1);
    h(bc[0].d, 0.12, 0, 0);
    h(bc[1].d, 1.05, 0, 0);
    ky = 0.33;
  } else if (o.air) {
    h(gv, 0.22, 0, 0);
    h(bas, -0.12, 0, 0);
    h(kl[0], -1.9, 0, -0.45);
    h(kl[1], 0.75, 0, 0.5);
    h(kl[0].d, -0.7, 0, 0);
    h(kl[1].d, -1.1, 0, 0);
    h(bc[0], -1.35, 0, 0);
    h(bc[1], 0.35, 0, 0);
    h(bc[0].d, 1.5, 0, 0);
    h(bc[1].d, 1.25, 0, 0);
  } else if (u.kay) {
    h(gv, 0.24, 0.5, 0);
    h(bas, -0.1, -0.4, 0);
    h(kl[0], -0.3 + Math.sin(t * 3) * 0.1, 0, -0.95);
    h(kl[1], 0.3, 0, 0.9 + Math.sin(t * 2.6) * 0.1);
    h(kl[0].d, -0.5, 0, 0);
    h(kl[1].d, -0.4, 0, 0);
    h(bc[0], -0.62, 0, 0);
    h(bc[1], 0.18, 0, 0);
    h(bc[0].d, 0.85, 0, 0);
    h(bc[1].d, 0.65, 0, 0);
    ky = 0.86;
  } else {
    /* koşu döngüsü */
    const f = o.ph;
    ky = 0.9 + Math.abs(Math.cos(f)) * 0.065;
    gv.rotation.set(0.2 + Math.sin(f * 2) * 0.025, Math.sin(f) * 0.2, 0);
    bas.rotation.set(-0.14, -Math.sin(f) * 0.16, 0);
    kal.rotation.y = -Math.sin(f) * 0.12;
    bc.forEach((b, i) => {
      const p = f + i * Math.PI,
        s = Math.sin(p),
        c = Math.cos(p);
      b.rotation.set(-s * 0.98 - 0.22, 0, 0);
      b.d.rotation.x = 0.28 + Math.max(0, -c) * 0 + Math.max(0, c) * 1.55 + Math.max(0, -s) * 0.25;
      b.a.rotation.x = Math.max(0, -s) * 0.5 - Math.max(0, s) * 0.25;
    });
    kl.forEach((b, i) => {
      const s = Math.sin(f + i * Math.PI);
      b.rotation.set(s * 0.98 + 0.12, 0, (i ? 1 : -1) * 0.13);
      b.d.rotation.x = -1.42 - s * 0.32;
    });
  }
  if (o.idle || o.sl || o.air || u.kay || o.dus != null) kal.rotation.y *= 1 - y;
  if (!o.idle) kal.rotation.z *= 1 - y;
  kal.position.y += (ky + (u.kay ? 0.06 : 0) - kal.position.y) * (o.idle || o.sl || o.air ? y : 1);
  for (const [m, e, v] of u.don) m.rotation[e] += v * dt;
  const hz2 = o.idle ? 0.18 : 1;
  for (const n of u.dal) {
    const a = n.geometry.attributes.position,
      p = n.userData.p,
      kk = n.userData.k;
    if (n.userData.tel) {
      /* saç: kökte sabit, uca doğru savrulur; koşu adımıyla sağa sola sallanır */
      const H2 = n.userData.h,
        sal = o.idle ? Math.sin(t * 1.3 + n.userData.fa) * 0.03 : Math.sin((o.ph || 0) - 0.5) * 0.2;
      for (let i = 0; i < p.length; i += 3) {
        const s = cl(-p[i + 1] / H2),
          q = s * s,
          w = Math.sin(t * (2 + hz2 * 8) - s * 4.5 + n.userData.fa) * q * 0.09 * (0.3 + hz2);
        a.array[i] = p[i] + (sal * q + w * 0.6) * H2;
        a.array[i + 1] = p[i + 1] * (1 - 0.34 * (hz2 - 0.18) * kk * s) + Math.abs(sal) * q * 0.12;
        a.array[i + 2] = p[i + 2] - (0.05 * s + (hz2 - 0.1) * 0.95 * kk * Math.pow(s, 1.35)) * H2 + w * H2;
      }
      a.needsUpdate = true;
      if (n.geometry.index) n.geometry.computeVertexNormals();
      continue;
    }
    for (let i = 0; i < p.length; i += 3) {
      const s = -p[i + 1] / n.userData.h,
        w = Math.sin(t * (4 + hz2 * 7) - s * 5.5 + p[i] * 4) * s * 0.11 * (0.4 + hz2);
      a.array[i] = p[i] * (1 + s * 0.35 * Math.min(1, 1 / kk)) + w * 0.4;
      a.array[i + 1] = p[i + 1] * (1 - 0.42 * hz2 * Math.min(1, kk * 0.75));
      a.array[i + 2] = -Math.min(s * 2.2, 0.55 + s * 0.4) * (n.userData.uz || 0) * (1.1 - hz2) - s * (0.1 + hz2 * 0.62 * Math.min(1.1, kk * 0.8)) + w;
    }
    a.needsUpdate = true;
    n.geometry.computeVertexNormals();
  }
}

function ucKarakterKur() {
  const T = T3;
  uc.kos = new T.Group();
  uc.S.add(uc.kos);
  uc.kar = [];
  uc.isik = new T.PointLight(0xffffff, 5, 7, 1.8);
  uc.S.add(uc.isik);
  uc.golge = new T.Mesh(
    new T.PlaneGeometry(1.7, 1.7).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { k: { value: 0.75 } },
      vertexShader: 'varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 u;uniform float k;void main(){gl_FragColor=vec4(0.,0.,.02,k*pow(max(0.,1.-length(u)*2.),1.5));}',
    }),
  );
  uc.golge.layers.set(1);
  uc.golge.position.y = 0.012;
  uc.S.add(uc.golge);
  /* kalkan, mıknatıs, aşırı yüklenme */
  const ku = (c, g) =>
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { t: uc.gok.material.uniforms.t, c: { value: ucR(c) }, k: { value: 1 } },
      vertexShader: 'varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',
      fragmentShader: `varying vec3 n,v,p;uniform float t,k;uniform vec3 c;${ucGurultu}
      void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);${g}gl_FragColor=vec4(c*a*k,1.);}`,
    });
  uc.kalkan = new T.Mesh(
    new T.SphereGeometry(1, 36, 26),
    ku([110, 225, 255], 'vec2 q=vec2(atan(p.x,p.z)*4.2,p.y*7.);q.x+=mod(floor(q.y),2.)*.5;vec2 e=abs(fract(q)-.5);float h=smoothstep(.4,.5,max(e.x,e.y));float d=smoothstep(.18,0.,abs(p.y-1.+mod(t*1.1,2.6)));float a=f*1.35+h*(.12+d*.8)+d*.12;'),
  );
  uc.kalkan.scale.set(0.95, 1.35, 0.95);
  uc.aura = new T.Mesh(new T.SphereGeometry(1, 30, 22), ku([255, 205, 90], 'float q=un(vec2(atan(p.x,p.z)*3.,p.y*2.6-t*5.));float a=f*1.5*(.4+q)+smoothstep(.62,.9,q)*.55;'));
  uc.aura.scale.set(0.9, 1.4, 0.9);
  uc.manyet = new T.Group();
  for (let i = 0; i < 3; i++) {
    const m = new T.Mesh(new T.TorusGeometry(1, 0.022, 6, 48).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, color: ucR([255, 110, 130]).multiplyScalar(2) }));
    uc.manyet.add(m);
  }
  uc.S.add(uc.kalkan, uc.aura, uc.manyet);
  /* koşu izi */
  const n = 40;
  uc.iz = new T.Mesh(
    new T.BufferGeometry()
      .setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3))
      .setAttribute('uv', new T.BufferAttribute(new Float32Array(Array.from({ length: n }, (_, i) => [i / (n - 1), 0, i / (n - 1), 1]).flat()), 2)),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: { c: { value: new T.Color() }, t: uc.gok.material.uniforms.t },
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 u;uniform vec3 c;uniform float t;void main(){float e=1.-abs(u.y*2.-1.);float a=pow(e,1.5)*u.x*u.x*(.75+.25*sin(u.x*34.+t*24.));gl_FragColor=vec4(mix(c,vec3(1.),pow(e,8.)*.7)*a*1.5,1.);}',
    }),
  );
  const ix = [];
  for (let i = 0; i < n - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  uc.iz.geometry.setIndex(ix);
  uc.iz.frustumCulled = false;
  uc.S.add(uc.iz);
  ucAvciKur();
  /* ana ekran platformu */
  const pf = (uc.plat = new T.Group());
  pf.add(new T.Mesh(new T.CylinderGeometry(1.05, 1.18, 0.16, 48), new T.MeshStandardMaterial({ color: 0x23264a, metalness: 0.85, roughness: 0.25 })));
  uc.platI = new T.MeshBasicMaterial();
  const h1 = new T.Mesh(new T.TorusGeometry(1.07, 0.022, 8, 64).rotateX(Math.PI / 2), uc.platI),
    h2 = new T.Mesh(new T.RingGeometry(0.72, 0.745, 56).rotateX(-Math.PI / 2), uc.platI);
  h1.position.y = 0.08;
  h2.position.y = 0.085;
  pf.add(h1, h2);
  uc.S.add(pf);
}

/* Zaman Avcısı: pelerinli, göğsünde saat taşıyan gölge */
function ucAvciKur() {
  const T = T3,
    a = (uc.avci = new T.Group()),
    kz = new T.MeshStandardMaterial({ color: 0x14070f, roughness: 0.8, metalness: 0.1, side: T.DoubleSide, emissive: 0x120206, emissiveIntensity: 0.4 });
  kz.onBeforeCompile = (s) => {
    s.uniforms.t = uc.gok.material.uniforms.t;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float t;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n{float k=1.-smoothstep(0.,1.7,transformed.y);float g=atan(transformed.x,transformed.z);transformed.xz*=1.+k*.13*sin(g*5.+t*7.);transformed.y+=k*k*.34*sin(g*8.+t*4.);transformed.z+=k*.5;}');
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', '{float f=pow(1.-abs(dot(normalize(vViewPosition),normal)),4.5);outgoingLight=outgoingLight*.45+vec3(1.,.07,.13)*f*.8;}\n#include <opaque_fragment>');
  };
  const kz2 = new T.MeshStandardMaterial({ color: 0x1a0a14, roughness: 0.75, side: T.DoubleSide });
  kz2.onBeforeCompile = (s) => (s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', '{float f=pow(1.-abs(dot(normalize(vViewPosition),normal)),4.5);outgoingLight=outgoingLight*.45+vec3(1.,.07,.13)*f*.8;}\n#include <opaque_fragment>'));
  a.add(new T.Mesh(ucTor([[0, 0.78], [0.5, 0.62], [1.1, 0.5], [1.65, 0.46], [1.95, 0.36], [2.08, 0.16]], 1, 0.8, 48), kz));
  const bs = new T.Mesh(new T.SphereGeometry(0.31, 28, 20, 0, 6.2832, 0, 2.2).rotateX(-0.85).scale(0.92, 1.2, 1.05), kz2);
  bs.position.set(0, 2.2, 0.02);
  a.add(bs);
  /* kukuletanın sivri ucu ve omuz pelerini */
  a.add(new T.Mesh(ucBir([[new T.ConeGeometry(0.2, 0.62, 18), 0, 2.5, -0.24, -0.95], [ucTor([[1.5, 0.62], [1.72, 0.55], [1.95, 0.38], [2.1, 0.2]], 1, 0.86, 9)]]), kz2));
  const kr = new T.Mesh(new T.SphereGeometry(0.235, 18, 14), new T.MeshBasicMaterial({ color: 0x030104 }));
  kr.position.set(0, 2.2, 0.04);
  a.add(kr);
  const goz = ucIsi([255, 45, 60], 5);
  for (const s of [-1, 1]) {
    const m = new T.Mesh(new T.SphereGeometry(0.036, 12, 8).scale(1.5, 0.7, 0.6), goz);
    m.position.set(s * 0.088, 2.23, 0.262);
    m.rotation.z = s * 0.4;
    a.add(m);
    const k = new T.Group();
    k.position.set(s * 0.44, 1.78, 0.05);
    k.add(new T.Mesh(ucUz(0.14, 0.12, 0.13, 0.55), kz2));
    for (let i = -1; i <= 1; i++) {
      const p = new T.Mesh(new T.ConeGeometry(0.028, 0.3, 6), ucMet([120, 40, 52], { emissive: 0x7a0a18, emissiveIntensity: 0.8 }));
      p.position.set(i * 0.06, -0.76, 0.02);
      p.rotation.x = Math.PI;
      k.add(p);
    }
    a.add(k);
    (a.userData.k = a.userData.k || []).push(k);
  }
  const st = new T.Group();
  st.position.set(0, 1.42, 0.44);
  st.rotation.x = -0.08;
  st.add(new T.Mesh(new T.CylinderGeometry(0.25, 0.25, 0.05, 36).rotateX(Math.PI / 2), new T.MeshStandardMaterial({ color: 0xf4e6cc, emissive: 0x6a5a48, roughness: 0.35 })));
  st.add(new T.Mesh(new T.TorusGeometry(0.265, 0.03, 10, 40), ucIsi([255, 50, 66], 1.6)));
  for (let i = 0; i < 12; i++) {
    const m = new T.Mesh(new T.BoxGeometry(0.014, 0.045, 0.01), new T.MeshBasicMaterial({ color: 0x1c0b14 }));
    m.position.set(Math.sin(i * 0.5236) * 0.205, Math.cos(i * 0.5236) * 0.205, 0.03);
    m.rotation.z = -i * 0.5236;
    st.add(m);
  }
  const ib = (w, l, c) => {
    const m = new T.Mesh(new T.BoxGeometry(w, l, 0.012).translate(0, l / 2 - 0.02, 0.036), new T.MeshBasicMaterial({ color: c }));
    st.add(m);
    return m;
  };
  a.userData.i1 = ib(0.022, 0.2, 0xd0142c);
  a.userData.i2 = ib(0.026, 0.13, 0x1c0b14);
  a.add(st);
  a.scale.setScalar(0.94);
  uc.S.add(a);
}

const ucGetir = (i) => {
  if (!uc.kar[i]) uc.kar[i] = ucInsan(CH[i]);
  return uc.kar[i];
};
function ucKarakterKare(dt, menu) {
  const T = T3,
    i = menu ? sv.who : who(),
    k = ucGetir(i),
    c = CH[i];
  if (uc.sim != i) {
    uc.kos.clear();
    uc.kos.add(k);
    uc.sim = i;
  }
  const dus = !menu && S.dus ? (S.dus.u ? S.dus.t / DUS.sure : -1) : null,
    air = !menu && S.y > 0,
    sl = !menu && S.sl > 0 && !air,
    ka = lx(S.lane) - S.x,
    kos = uc.kos,
    t = uc.t;
  ucPoz(k, { idle: menu, air, sl, dus, ph: S.ph }, t, dt);
  kos.scale.setScalar(1.24);
  if (menu) {
    kos.position.set(0, 0.17, 0);
    /* parmakla çevirme: bırakınca hızını yavaş yavaş kaybeder */
    if (!cev.bas) {
      cev.a += cev.v * dt;
      cev.v *= Math.pow(0.12, dt);
    }
    kos.rotation.set(0, 0.16 + Math.sin(t * 0.5) * 0.12 + cev.a, 0);
    uc.isik.position.set(1.7, 2.9, 3);
    uc.isik.intensity = 11;
  } else {
    kos.position.set(S.x, S.y, 0);
    const h = calm ? 0 : Math.sin(S.hurt * 24) * S.hurt * 0.18;
    kos.rotation.set(0, Math.PI - ka * 0.3, ka * -0.13 + h);
    if (dus != null && dus >= 0) {
      /* önce bir takla, sonra yüzüstü süzülme; yere yaklaşınca doğrulur. Beden ortasından döner */
      const e = 1.18 * cl((1 - dus) / 0.2),
        a = calm ? e : dus < 0.26 ? lerp(0, Math.PI * 2 + e, 1 - (1 - dus / 0.26) ** 2) : e;
      kos.rotation.set(a, Math.PI - ka * 0.3, ka * -0.45 + Math.sin(t * 5) * 0.07, 'YXZ');
      kos.position.y += 1.25 * (1 - Math.cos(a));
      kos.position.z = 1.25 * Math.sin(a);
    } else kos.rotation.order = 'XYZ';
    uc.isik.position.set(S.x, 2.7 + S.y, 1.5);
    uc.isik.intensity = S.fv > 0 ? 9 : 2.2;
  }
  uc.isik.color.copy(S.fv > 0 && !menu ? ucR(Y) : ucR(mix(c.acc, [255, 240, 228], 0.86)));
  kos.visible = menu || !(S.inv > 0 && S.fv <= 0 && S.wt <= 0 && Math.floor(t * 16) % 2);
  if (c.glitch && Math.sin(t * 5.3) > 0.93) kos.position.x += (Math.random() - 0.5) * 0.16;
  uc.plat.visible = menu;
  uc.platI.color.copy(ucR(c.acc)).multiplyScalar(1.7);
  uc.golge.visible = !menu;
  uc.golge.position.x = S.x;
  uc.golge.material.uniforms.k.value = 0.8 * cl(1 - S.y * 0.4);
  const g = (m, v) => ((m.visible = v), m.position.set(S.x, S.y + 1.1, 0));
  g(uc.kalkan, !menu && S.sh > 0 && (S.sh > 2 || Math.floor(t * 8) % 2 > 0));
  g(uc.aura, !menu && S.fv > 0);
  g(uc.manyet, !menu && S.mg > 0);
  uc.manyet.children.forEach((m, j) => {
    const r = (t * 1.1 + j / 3) % 1;
    m.scale.setScalar(2.7 - r * 2.2);
    m.position.y = -0.7 + r * 0.7;
    m.material.opacity = r * 0.75;
  });
  /* iz */
  const tc = c.trail || (sv.trail ? G : null);
  uc.iz.visible = !menu && !!tc && S.wt <= 0 && trl.length > 2;
  if (uc.iz.visible) {
    const a = uc.iz.geometry.attributes.position,
      n = 40;
    for (let j = 0; j < n; j++) {
      const q = trl[Math.floor((j / (n - 1)) * (trl.length - 1))],
        z = S.d - q[0] + 0.25;
      a.array.set([q[1], q[2] + 0.62, z, q[1], q[2] + 1.38, z], j * 6);
    }
    a.needsUpdate = true;
    uc.iz.material.uniforms.c.value.copy(ucR(tc));
  }
  /* avcı */
  const a = uc.avci,
    hd = S.hd;
  a.visible = !menu && hd < 3.35 && S.wt <= 0;
  if (a.visible) {
    const x = S.x + S.hs * cl(hd / 2) * 0.95 + Math.sin(t * 3) * 0.08;
    a.position.set(x, Math.abs(Math.sin(t * 7)) * 0.1, hd * 0.72 + 0.55);
    a.rotation.set(0.14, Math.PI + Math.atan2(S.x - x, 3) * -0.6, 0);
    const y = cl(1.4 - hd / 3);
    a.userData.k.forEach((q, j) => q.rotation.set(-0.7 - y * 1.1 + Math.sin(t * 6 + j * 2) * 0.16, 0, (j ? 1 : -1) * 0.28));
    a.userData.i1.rotation.z = (-S.t / 60) * Math.PI * 2;
    a.userData.i2.rotation.z = -t * 6;
  }
}

/* mağaza vitrini: karakter kendi etrafında döner. Oyun sahnesi o sırada durduğu için aynı çizici kullanılır */
let ucVn = 0;
function ucVitrin(e, i) {
  const n = ++ucVn,
    T = T3,
    R = uc.R,
    q = e.getContext('2d'),
    w = e.width,
    h = e.height;
  let k,
    son = 0;
  ucStudyo();
  const cam = new T.PerspectiveCamera(25, w / h, 0.1, 50);
  cam.position.set(0, 1.1, 5.7);
  cam.lookAt(0, 0.9, 0);
  (function f(t) {
    if (n != ucVn || !e.isConnected || $('sheet').hidden) {
      if (k) k.traverse((m) => m.geometry && m.geometry.dispose());
      return ucBoyut();
    }
    requestAnimationFrame(f);
    if (t - son < 30) return;
    const dt = son ? Math.min(0.05, (t - son) / 1000) : 0.03;
    son = t;
    /* kaydırılıp görünmez olduysa çizme */
    const b = e.getBoundingClientRect();
    if (b.bottom < 0 || ucSira.length) return;
    if (!k) {
      k = ucInsan(CH[i]);
      for (let j = 0; j < 40; j++) ucPoz(k, { idle: 1 }, 1.3, 0.05);
    }
    uc.t += dt;
    uc.gok.material.uniforms.t.value = uc.t;
    ucPoz(k, { idle: 1 }, uc.t, dt);
    k.rotation.y = calm ? -0.3 : -0.35 + (uc.t - (k.t0 ?? (k.t0 = uc.t))) * 0.7;
    uc.pf.material.uniforms.c.value.copy(ucR(CH[i].acc));
    uc.ps.add(k);
    const pr = R.getPixelRatio(),
      gw = Math.min(w, R.domElement.width),
      gh = Math.min(h, R.domElement.height);
    R.setRenderTarget(null);
    R.setScissorTest(true);
    R.setScissor(0, 0, gw / pr, gh / pr);
    R.setViewport(0, 0, gw / pr, gh / pr);
    R.render(uc.ps, cam);
    R.setScissorTest(false);
    uc.ps.remove(k);
    q.drawImage(R.domElement, 0, R.domElement.height - gh, gw, gh, 0, 0, w, h);
  })(0);
}
/* karakter resimleri: mağaza ve seçim ekranı için bir kez çizilir, sonra saklanır */
const ucRes = [];
let ucSira = [];
function ucPortre(e, i) {
  e.width = 330;
  e.height = 390;
  if (ucRes[i]) return e.getContext('2d').drawImage(ucRes[i], 0, 0);
  ucSira.push([e, i]);
  if (ucSira.length == 1) setTimeout(ucPortreCiz, 20);
}
function ucStudyo() {
  if (uc.ps) return;
  const T = T3;
  uc.ps = new T.Scene();
  uc.ps.environment = uc.S.environment;
  uc.ps.environmentIntensity = 0.9;
  uc.pc = new T.PerspectiveCamera(26, 330 / 390, 0.1, 50);
  uc.pc.position.set(0, 1.42, 4.1);
  uc.pc.lookAt(0, 1.2, 0);
  const l = new T.DirectionalLight(0xfff0e0, 2.6),
    m = new T.DirectionalLight(0x86b8ff, 3);
  l.position.set(2, 3, 5);
  m.position.set(-4, 3, -3);
  uc.pf = new T.Mesh(
    new T.PlaneGeometry(9, 9),
    new T.ShaderMaterial({
      depthWrite: false,
      uniforms: { c: { value: new T.Color() } },
      vertexShader: 'varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform vec3 c;void main(){float d=length(u*vec2(1.,.8));vec3 r=mix(c*.62,vec3(.012,.014,.045),smoothstep(0.,.23,d));float a=atan(u.x,u.y);r+=c*.07*step(.5,fract(a*4.))*smoothstep(.25,.05,d);gl_FragColor=vec4(r,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
    }),
  );
  uc.pf.position.set(0, 1.3, -3);
  uc.ps.add(l, m, new T.HemisphereLight(0xffffff, 0x2a2350, 1.1), uc.pf);
}
function ucPortreCiz() {
  const b = performance.now();
  ucStudyo();
  const R = uc.R;
  R.setPixelRatio(1);
  R.setSize(330, 390, false);
  while (ucSira.length) {
    const [e, i] = ucSira.shift();
    if (!ucRes[i]) {
      const k = ucInsan(CH[i]);
      for (let j = 0; j < 40; j++) ucPoz(k, { idle: 1 }, 1.3, 0.05);
      k.rotation.y = -0.3;
      uc.pf.material.uniforms.c.value.copy(ucR(CH[i].acc));
      uc.ps.add(k);
      R.render(uc.ps, uc.pc);
      uc.ps.remove(k);
      const s = (ucRes[i] = document.createElement('canvas'));
      s.width = 330;
      s.height = 390;
      s.getContext('2d').drawImage(R.domElement, 0, 0, 330, 390);
      k.traverse((m) => m.geometry && m.geometry.dispose());
    }
    e.getContext('2d').drawImage(ucRes[i], 0, 0);
    if (performance.now() - b > 60) break;
  }
  ucBoyut();
  if (ucSira.length) setTimeout(ucPortreCiz, 20);
}
