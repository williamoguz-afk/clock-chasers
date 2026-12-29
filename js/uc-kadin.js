/* ---------- 3B kadın karakterler: vücut, yüz, sallanan saçlar, kıyafetler ---------- */
/* saç: tel tel ışık, uca doğru ikinci renk */
function ucSacMat(c, uc2, dip = -0.45) {
  const m = new T3.MeshStandardMaterial({ color: ucR(c), roughness: 0.38, metalness: 0.12 }),
    a = ucR(uc2 || c);
  m.onBeforeCompile = (s) => {
    s.uniforms.ke = { value: uc.renk[5] };
    s.uniforms.ucr = { value: a };
    s.uniforms.dip = { value: dip };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vK;uniform vec3 ke,ucr;uniform float dip;${ucGurultu}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n{float g=atan(vK.x,vK.z);float q=.5+.5*sin(g*38.+un(vK.xy*14.)*5.);diffuseColor.rgb=mix(ucr,diffuseColor.rgb,smoothstep(dip,.06,vK.y));diffuseColor.rgb*=.7+.5*q;}')
      .replace('#include <opaque_fragment>', '{float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);outgoingLight+=ke*f*.45;}\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'sac';
  return m;
}
/* alev ve yıldızlı saç */
const ucSihir = (tur) =>
  new T3.ShaderMaterial({
    side: T3.DoubleSide,
    uniforms: { t: uc.gok.material.uniforms.t },
    vertexShader: `varying vec3 p,n;uniform float t;void main(){p=position;n=normalMatrix*normal;vec3 q=position;${tur == 'alev' ? 'float k=smoothstep(.2,.55,abs(q.y));q.x+=sin(t*9.+q.y*19.)*.03*k;q.z+=cos(t*7.+q.y*15.)*.03*k;' : ''}gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
    fragmentShader: `varying vec3 p,n;uniform float t;${ucGurultu}
    void main(){float g=atan(p.x,p.z);float i=.55+.45*max(0.,normalize(n).z);
    ${
      tur == 'alev'
        ? 'float a=un(vec2(g*3.2,p.y*8.-t*3.4))*.6+un(vec2(g*7.,p.y*17.-t*6.))*.4;a+=.16*sin(g*20.);vec3 c=mix(vec3(.55,.02,.01),vec3(1.7,.32,.03),smoothstep(.2,.5,a));c=mix(c,vec3(2.3,1.35,.35),smoothstep(.52,.8,a));c*=i;'
        : 'float a=un(vec2(g*2.+t*.12,p.y*5.-t*.25));vec3 c=mix(vec3(.05,.03,.24),vec3(.5,.14,.75),smoothstep(.3,.75,a));c=mix(c,vec3(.1,.5,.95),smoothstep(.55,.9,un(vec2(g*3.-t*.1,p.y*7.+4.)))*.8);c*=.6+.5*i;vec2 q=vec2(g*9.,p.y*34.-t*.5),b=floor(q);float r=uh(b);float s=smoothstep(.3,.0,length(fract(q)-.5))*step(.8,r);c+=vec3(1.4,1.35,1.6)*s*(.6+.6*sin(t*4.+r*60.));'
    }
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,
  });

function ucKadin(c) {
  const T = T3,
    kok = new T.Group(),
    sk = c.sk || [240, 196, 166],
    top = ucMat(c.top, { roughness: 0.46 }),
    kol = ucMat(c.slv || c.top, { roughness: 0.5 }),
    pan = ucMat(c.leg, { roughness: 0.55 }),
    ten = ucMat(sk, { roughness: 0.55 }),
    sac = c.sihir ? ucSihir(c.sihir) : ucSacMat(c.h, c.h2),
    isi = ucIsi(c.acc),
    koyu = ucMat([26, 28, 42], { roughness: 0.4, metalness: 0.4 }),
    altin = ucMet([255, 196, 92]),
    gumus = ucMet([214, 222, 244], { roughness: 0.2 }),
    ayk = ucMat(c.shoe || [240, 243, 252], { roughness: 0.32 });
  const yer = new Map();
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
    bas = ek(gv, 0, 0.645, 0.008);
  bas.scale.setScalar(1.2);
  const kup = (w, h, d, r = 0.03) => new T.RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)),
    yum = (r, sx = 1, sy = 1, sz = 1, n = 16) => new T.SphereGeometry(r, n, Math.round(n * 0.7)).scale(sx, sy, sz),
    hal = (r, k, sx = 1, sz = 1, n = 28, ar) => new T.TorusGeometry(r, k, 8, n, ar).rotateX(Math.PI / 2).scale(sx, 1, sz),
    kabuk = (r, a, eg) => new T.SphereGeometry(r, 26, 16, 0, 6.2832, 0, a).rotateX(eg);
  const say = { kal, gv, bas, dal: [], don: [], kad: 1 };

  /* gövde profili: bütün kıyafet parçaları bunun üstüne oturur */
  const PR = [[0, 0.172], [0.05, 0.166], [0.12, 0.142], [0.19, 0.134], [0.27, 0.148], [0.35, 0.169], [0.43, 0.175], [0.49, 0.154], [0.535, 0.098], [0.562, 0.056], [0.6, 0.05]],
    ry = (y) => {
      for (let i = 1; i < PR.length; i++)
        if (y <= PR[i][0]) {
          const [a, b] = [PR[i - 1], PR[i]];
          return a[1] + ((b[1] - a[1]) * (y - a[0])) / (b[0] - a[0]);
        }
      return 0.05;
    },
    /* gövdeye oturan şerit: y0-y1 arası, yönü f (0 ön, π arka), açı genişliği w */
    serit = (y0, y1, f, w, o = 0.005) =>
      new T.LatheGeometry(Array.from({ length: 9 }, (_, i) => new T.Vector2(ry(y0 + ((y1 - y0) * i) / 8) + o, y0 + ((y1 - y0) * i) / 8)), Math.max(2, Math.ceil(w * 7)), f - w / 2, w).scale(1, 1, 0.72);
  ko(kal, pan, ucTor([[-0.13, 0], [-0.12, 0.12], [-0.045, 0.19], [0.03, 0.184], [0.09, 0.164]], 1, 0.78));
  ko(gv, top, ucTor(PR.slice(0, 9).concat([[0.55, 0.075], [0.556, 0]]), 1, 0.72, 28));
  for (const s of [-1, 1]) {
    ko(gv, c.kolsuz ? ten : kol, yum(0.066, 1, 0.95, 0.95), s * 0.188, 0.452, 0);
  }
  ko(gv, top, yum(0.1, 1.36, 0.78, 0.62, 22), 0, 0.368, 0.066);
  ko(gv, ten, new T.CylinderGeometry(0.046, 0.054, 0.13, 14), 0, 0.592, 0.004);
  /* kemer */
  ko(gv, c.asil ? altin : koyu, hal(0.17, 0.016, 1, 0.73), 0, 0.045, 0);
  ko(gv, c.asil ? altin : isi, kup(0.05, 0.034, 0.018), 0, 0.045, 0.13);
  /* kollar */
  const elM = c.gl ? ucMat(c.gl, { roughness: 0.35 }) : ten,
    kl = (say.kl = [-1, 1].map((s) => {
      const u = ek(gv, s * 0.2, 0.448, 0),
        d = ek(u, 0, -0.26, 0);
      ko(u, c.kolsuz ? ten : kol, ucUz(0.063, 0.054, 0.045, 0.26));
      ko(d, c.kolsuz && !c.uzunel ? ten : c.uzunel ? elM : kol, ucUz(0.046, 0.045, 0.033, 0.22));
      ko(d, c.bilek ? altin : isi, hal(0.037, 0.0075), 0, -0.205, 0);
      if (c.bilek) for (const y of [-0.185, -0.165]) ko(d, altin, hal(0.0385, 0.005), 0, y, 0);
      ko(d, elM, kup(0.05, 0.08, 0.066, 0.024), 0, -0.265, 0.005);
      ko(d, elM, kup(0.045, 0.048, 0.05, 0.02), 0, -0.302, 0.024);
      ko(d, elM, new T.CapsuleGeometry(0.012, 0.032, 4, 8), -s * 0.031, -0.262, 0.029, 0.5, 0, s * 0.35);
      u.d = d;
      return u;
    }));
  /* bacaklar */
  const bc = (say.bc = [-1, 1].map((s) => {
    const u = ek(kal, s * 0.086, -0.045, 0),
      d = ek(u, 0, -0.4, 0),
      a = ek(d, 0, -0.4, 0);
    ko(u, pan, ucUz(0.108, 0.09, 0.063, 0.4));
    ko(d, pan, ucUz(0.063, 0.069, 0.043, 0.36));
    if (c.bot) {
      const m = ucMat(c.bot, { roughness: 0.3, metalness: 0.2 });
      ko(d, m, ucTor([[-0.38, 0.06], [-0.32, 0.055], [-0.17, 0.079], [-0.1, 0.081], [-0.085, 0.072]], 1, 1, 18));
      ko(d, c.asil ? altin : isi, hal(0.08, 0.0075), 0, -0.1, 0);
    } else ko(d, koyu, hal(0.045, 0.012), 0, -0.345, 0);
    const b = c.bot ? ucMat(c.bot, { roughness: 0.3, metalness: 0.2 }) : ayk;
    ko(a, b, kup(0.086, 0.068, 0.218, 0.032), 0, -0.012, 0.04);
    ko(a, b, kup(0.078, 0.085, 0.105, 0.032), 0, 0.026, -0.012);
    if (c.paten) {
      ko(a, gumus, kup(0.012, 0.045, 0.29, 0.005), 0, -0.078, 0.035);
      for (const z of [-0.04, 0.1]) ko(a, gumus, kup(0.03, 0.03, 0.03, 0.008), 0, -0.05, z);
    } else ko(a, isi, kup(0.093, 0.022, 0.236, 0.01), 0, -0.05, 0.04);
    if (c.cizgi) ko(u, isi, kup(0.011, 0.3, 0.012, 0.004), s * 0.09, -0.19, 0);
    if (c.cizgi) ko(d, isi, kup(0.01, 0.2, 0.012, 0.004), s * 0.066, -0.16, 0);
    u.d = d;
    u.a = a;
    return u;
  }));

  /* yüz */
  ko(bas, ten, yum(0.153, 0.92, 1.06, 0.96, 26), 0, 0.11, 0);
  ko(bas, ten, yum(0.08, 0.98, 0.7, 0.94, 24), 0, 0.0, 0.0235);
  ko(bas, ten, yum(0.0145, 0.9, 1, 1.1, 10), 0, 0.07, 0.151);
  const kir = new T.MeshBasicMaterial({ color: 0x120a16 }),
    ak = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15 }),
    par = new T.MeshBasicMaterial({ color: 0xffffff }),
    iris = ucMat(c.eye || [92, 58, 40], { roughness: 0.12, emissive: ucR(c.eye || [92, 58, 40]), emissiveIntensity: c.iap ? 0.75 : 0.3 }),
    yan = ucMat(mix(sk, [255, 96, 110], 0.34), { roughness: 0.7 }),
    kas = ucMat(mix(c.h, [20, 12, 16], 0.45));
  for (const s of [-1, 1]) {
    if (!c.kapus && !c.kask) ko(bas, ten, yum(0.028, 0.5, 1, 0.75, 10), s * 0.142, 0.09, -0.005);
    ko(bas, ak, yum(0.0365, 1.04, 1.02, 0.5), s * 0.0565, 0.104, 0.1255, 0, s * 0.22);
    ko(bas, iris, yum(0.0275, 1, 1.12, 0.45), s * 0.0545, 0.105, 0.1385, 0, s * 0.2);
    ko(bas, kir, yum(0.0135, 1, 1.25, 0.5, 10), s * 0.053, 0.105, 0.1465, 0, s * 0.2);
    ko(bas, par, yum(0.0068, 1, 1, 0.6, 8), s * 0.053 + 0.009, 0.119, 0.1515);
    ko(bas, par, yum(0.0036, 1, 1, 0.6, 6), s * 0.053 - 0.008, 0.094, 0.1515);
    /* göz kalemi ve kirpikler */
    ko(bas, kir, new T.TorusGeometry(0.0395, 0.0062, 6, 16, 2.7).rotateZ(0.22).scale(1, 0.92, 1), s * 0.0565, 0.103, 0.1375, 0, s * 0.24);
    for (const [q, w] of [[0, 0.03], [1, 0.024]]) ko(bas, kir, kup(w, 0.0062, 0.0062, 0.002), s * (0.1 - q * 0.007), 0.121 + q * 0.012, 0.119, 0, s * 0.7, s * (0.42 + q * 0.3));
    ko(bas, kas, kup(0.052, 0.0095, 0.012, 0.004), s * 0.059, 0.169, 0.127, -0.2, s * 0.3, s * (c.iap ? -0.2 : -0.12));
    ko(bas, yan, yum(0.022, 1, 0.55, 0.22, 10), s * 0.086, 0.055, 0.117, 0, s * 0.6);
    if (!c.kapus && !c.kulak && !c.hp && !c.kask) ko(bas, c.asil ? altin : isi, c.asil ? new T.OctahedronGeometry(0.018).scale(0.8, 1.7, 0.8) : new T.TorusGeometry(0.018, 0.0045, 6, 16).rotateY(Math.PI / 2), s * 0.15, 0.042, 0);
  }
  if (!c.maske) {
    const dud = ucMat(c.dud || [206, 74, 92], { roughness: 0.28 });
    ko(bas, dud, new T.TorusGeometry(0.03, 0.0066, 6, 16, 1.9).rotateZ(Math.PI + 0.62).scale(1, 0.85, 1), 0, 0.0535, 0.134, 0.14);
    ko(bas, dud, yum(0.0125, 1.5, 0.5, 0.55, 10), 0, 0.0255, 0.1265);
  }

  /* saç */
  const kuyruk = (ust, x, y, z, h, r, k, o = {}) => {
    const g = o.orgu
      ? ucBir(Array.from({ length: 9 }, (_, i) => [yum(r * (1.05 - i * 0.06), 1.12, 0.92, 0.9, 9), (i % 2 ? 1 : -1) * r * 0.16, -h * (i / 9 + 0.05), 0]).concat([[yum(r * 0.6, 0.8, 2, 0.8, 8), 0, -h, 0]]))
      : ucTor([[-h, 0], ...[0.94, 0.84, 0.7, 0.55, 0.4, 0.26, 0.13, 0.04].map((s) => [-s * h, r * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.62)) * 0.8 + 0.24 * (1 - s), 0.75)]), [0.004, r * 0.35]], o.en || 1, o.kal || 1, 13);
    const n = new T.Mesh(g, o.m || sac);
    n.position.set(x, y, z);
    ust.add(n);
    n.frustumCulled = false;
    n.userData = { p: g.attributes.position.array.slice(), k, h, tel: 1, fa: x * 9 + z };
    say.dal.push(n);
  };
  const tutam = (x, y, z, w, l, a = 0, b = 0, d = 0, kl2 = 0.4) => ko(bas, sac, yum(0.05, w, l, kl2, 11), x, y, z, a, b, d);
  const st = c.sac;
  if (st != 'kapus') {
    ko(bas, sac, kabuk(0.168, st == 'at' || st == 'topuz' ? 1.62 : 1.75, -0.52).scale(0.965, 1.08, 1.03), 0, 0.114, -0.006);
    /* arkaya taranmış tutamlar */
    for (let i = 0; i < 22; i++) {
      const a = i * 2.39996,
        y = 1 - (i / 22) * 1.05,
        r = Math.sqrt(Math.max(0, 1 - y * y)),
        x = Math.cos(a) * r,
        z = Math.sin(a) * r;
      if (z > 0.25 && y < 0.62) continue;
      const g = yum(0.055, 0.95, 0.3, 1.3 + hsh(i) * 0.3, 10);
      g.rotateX(Math.acos(cl(y, -1, 1)) - 0.12);
      g.rotateY(Math.atan2(x, z));
      ko(bas, sac, g, x * 0.15, 0.124 + y * 0.158, z * 0.156 - 0.01);
    }
  }
  /* yana taranmış perçem ve yüzü çerçeveleyen tutamlar */
  if (st == 'bob') {
    for (let i = -3; i <= 3; i++) tutam(i * 0.034, 0.205 - Math.abs(i) * 0.006, 0.128 - Math.abs(i) * 0.009, 0.5, 1.0, -0.3, i * 0.2, i * 0.05);
    for (const s of [-1, 1]) {
      ko(bas, sac, new T.CapsuleGeometry(0.047, 0.19, 5, 11).scale(0.75, 1, 1.35), s * 0.142, 0.06, 0.0, 0, 0, s * 0.1);
      ko(bas, sac, new T.CapsuleGeometry(0.034, 0.17, 5, 10).scale(0.8, 1, 1), s * 0.13, 0.055, 0.07, -0.1, 0, s * 0.05);
    }
    ko(bas, sac, ucTor([[-0.12, 0.09], [-0.09, 0.145], [0.0, 0.172], [0.12, 0.17], [0.2, 0.1]], 1, 0.78), 0, 0.045, -0.045);
  } else {
    for (let i = 0; i < 6; i++) tutam(-0.085 + i * 0.036, 0.222 - Math.pow(i - 1.2, 2) * 0.0042, 0.12 - Math.abs(i - 2.4) * 0.013, 0.62, 1.05, -0.42, (i - 2.4) * 0.3, -0.5 - i * 0.13);
    tutam(-0.112, 0.19, 0.088, 0.5, 1.15, -0.1, -0.7, 0.4);
    for (const s of [-1, 1]) if (st != 'kapus' || s) ko(bas, sac, new T.CapsuleGeometry(0.0165, st == 'at' || st == 'orgu' || st == 'topuz' ? 0.13 : 0.2, 4, 8), s * 0.137, 0.07, 0.062, 0.06, 0, s * 0.06);
  }
  if (st == 'at' || st == 'topuz') {
    const y = st == 'topuz' ? 0.285 : 0.215,
      z = st == 'topuz' ? -0.075 : -0.155;
    ko(bas, sac, yum(st == 'topuz' ? 0.062 : 0.05), 0, y, z);
    ko(bas, c.iap ? altin : isi, hal(0.036, 0.012), 0, y + 0.01, z - 0.036, -1.1);
    kuyruk(bas, 0, y + 0.03, z - 0.05, st == 'topuz' ? 0.62 : 0.52, 0.082, 1.1);
    kuyruk(bas, 0.03, y + 0.02, z - 0.04, 0.4, 0.05, 0.9);
  }
  if (st == 'orgu') for (const s of [-1, 1]) {
    ko(bas, isi, hal(0.034, 0.009), s * 0.135, 0.035, -0.055);
    kuyruk(bas, s * 0.135, 0.035, -0.055, 0.46, 0.045, 0.8, { orgu: 1 });
  }
  if (st == 'uzun') {
    kuyruk(bas, 0, 0.17, c.canta ? -0.1 : -0.075, c.canta ? 0.46 : 0.66, 0.165, 0.75, { en: 1.02, kal: 0.52 });
    for (const s of [-1, 1]) kuyruk(bas, s * 0.115, 0.12, -0.045, c.canta ? 0.36 : 0.5, 0.06, 0.7);
  }
  if (st == 'kapus') {
    const m = ucMat(c.hood, { roughness: 0.75, side: T.DoubleSide });
    ko(bas, m, new T.SphereGeometry(0.196, 26, 18, 0, 6.2832, 0, 2.15).rotateX(-0.92).scale(0.97, 1.08, 1.04), 0, 0.105, -0.018);
    ko(bas, m, hal(0.165, 0.024, 0.94, 1.12), 0, 0.118, 0.06, 1.33);
    ko(gv, m, hal(0.1, 0.045, 1.15, 0.95), 0, 0.545, -0.015, 0.2);
    for (const s of [-1, 1]) kuyruk(bas, s * 0.105, 0.02, 0.085, 0.3, 0.04, 0.35);
  }
  if (c.sihir == 'alev') for (let i = 0; i < 15; i++) {
    const a = (i / 15) * 6.2832,
      r = i % 2 ? 0.1 : 0.05;
    ko(bas, sac, new T.ConeGeometry(0.042, 0.2 + hsh(i) * 0.12, 7).scale(1, 1, 0.6), Math.cos(a) * r, 0.33, Math.sin(a) * r - 0.02, -0.35, 0, -Math.cos(a) * 0.4);
  }

  /* baş aksesuarları */
  if (c.band) ko(bas, ucMat(c.band, { emissive: ucR(c.band), emissiveIntensity: 0.5 }), hal(0.168, 0.0145, 0.95, 1.02), 0, 0.19, 0, 0.16);
  if (c.hp) {
    const m = ucMat(c.hp, { roughness: 0.25, emissive: ucR(c.hp), emissiveIntensity: 0.3 });
    ko(bas, m, new T.TorusGeometry(0.19, 0.0165, 9, 34, Math.PI), 0, 0.12, -0.012);
    for (const s of [-1, 1]) {
      ko(bas, m, new T.CylinderGeometry(0.064, 0.068, 0.046, 20), s * 0.19, 0.1, -0.004, 0, 0, Math.PI / 2);
      ko(bas, isi, new T.TorusGeometry(0.043, 0.008, 6, 22).rotateY(Math.PI / 2), s * 0.215, 0.1, -0.004);
      ko(bas, m, new T.ConeGeometry(0.036, 0.075, 4), s * 0.115, 0.31, -0.01, 0, 0, -s * 0.35);
    }
  }
  if (c.kulak) {
    ko(bas, isi, new T.TorusGeometry(0.178, 0.009, 8, 30, Math.PI), 0, 0.12, -0.01);
    for (const s of [-1, 1]) ko(bas, ucMat([246, 250, 255], { roughness: 1 }), yum(0.052, 0.6, 1, 1), s * 0.16, 0.095, -0.005);
  }
  if (c.lens) {
    ko(bas, koyu, new T.CylinderGeometry(0.168, 0.166, 0.062, 28, 1, true, -1.25, 2.5).scale(0.96, 1, 1), 0, 0.108, 0.006);
    ko(bas, ucKenar(new T.MeshStandardMaterial({ color: ucR(c.acc), emissive: ucR(c.acc), emissiveIntensity: 0.9, roughness: 0.08 })), new T.CylinderGeometry(0.17, 0.168, 0.046, 28, 1, true, -1.15, 2.3).scale(0.96, 1, 1), 0, 0.108, 0.007);
  }
  if (c.kask) {
    const m = ucMat(c.kask, { roughness: 0.18, metalness: 0.35 });
    ko(bas, m, new T.SphereGeometry(0.2, 28, 18, 0, 6.2832, 0, 1.75).rotateX(-0.42).scale(0.97, 1.04, 1.06), 0, 0.128, -0.012);
    ko(bas, isi, new T.TorusGeometry(0.203, 0.008, 6, 30, 2.5).rotateZ(0.32).rotateY(Math.PI / 2).scale(1, 1.04, 1.06), 0, 0.13, -0.012);
    ko(bas, ucMat([60, 200, 235], { roughness: 0.05, metalness: 0.7, emissive: ucR([20, 120, 170]), emissiveIntensity: 0.6 }), new T.CylinderGeometry(0.2, 0.208, 0.085, 28, 1, true, -1.2, 2.4).scale(1.0, 1, 1.09), 0, 0.172, -0.004, -0.36);
    for (const s of [-1, 1]) {
      ko(bas, m, yum(0.045, 0.6, 1.4, 1), s * 0.165, 0.06, 0.0);
      ko(bas, koyu, yum(0.022, 0.6, 1, 1), s * 0.195, 0.13, 0.02);
    }
  }
  if (c.tac) {
    ko(bas, altin, hal(0.118, 0.012, 0.98, 1), 0, 0.262, 0.005, 0.12);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.2832,
        b = i % 9 == 0 ? 0.15 : i % 2 ? 0.075 : 0.1;
      ko(bas, altin, new T.ConeGeometry(0.021, b, 4), Math.sin(a) * 0.12, 0.262 + b / 2, Math.cos(a) * 0.12 + 0.005 - 0.03 * (1 - Math.cos(a)) * 0, 0.12);
      ko(bas, i % 3 ? isi : ucIsi([255, 70, 120], 2), yum(0.0115, 1, 1, 1, 8), Math.sin(a) * 0.121, 0.27 + b, Math.cos(a) * 0.121 + 0.012);
    }
  }
  if (c.maske) {
    ko(bas, ucMat(c.maske, { roughness: 0.3, metalness: 0.5 }), ucTor([[-0.078, 0.07], [-0.055, 0.108], [-0.015, 0.138], [0.035, 0.153], [0.068, 0.155]], 0.96, 1.04, 26), 0, 0.005, 0.01);
    for (const s of [-1, 1]) for (const y of [0.0, 0.026]) ko(bas, isi, kup(0.05, 0.007, 0.008, 0.002), s * 0.055, 0.012 + y, 0.148, 0, s * 0.4, s * 0.35);
  }

  /* kıyafet ayrıntıları */
  if (c.fermuar) {
    ko(gv, isi, serit(0.06, 0.33, 0, 0.07, 0.007));
    ko(gv, top, hal(0.074, 0.026, 1.05, 0.95), 0, 0.543, 0, 0.18);
    ko(gv, isi, hal(0.077, 0.006, 1.05, 0.95), 0, 0.562, 0.004, 0.18);
  }
  if (c.cizgi) {
    for (const f of [1.25, -1.25, 2.45, -2.45]) ko(gv, isi, serit(0.06, 0.48, f, 0.075));
    ko(gv, isi, serit(0.4, 0.418, Math.PI, 1.3));
    ko(gv, isi, serit(0.355, 0.368, Math.PI, 0.85));
  }
  if (c.ceket) {
    const m = ucMat(c.ceket, { roughness: c.deri ? 0.26 : 0.5, metalness: c.deri ? 0.15 : 0.05, side: T.DoubleSide });
    ko(gv, m, serit(0.13, 0.5, Math.PI, 4.75, 0.017));
    ko(gv, koyu, serit(0.115, 0.142, Math.PI, 4.75, 0.02));
    ko(gv, m, new T.CylinderGeometry(0.108, 0.088, 0.075, 24, 1, true, 0.6, 5.08), 0, 0.555, -0.006);
    for (const s of [-1, 1]) ko(gv, c.deri ? gumus : isi, serit(0.14, 0.49, s * 0.79, 0.05, 0.022));
  }
  if (c.eq) for (let i = 0; i < 5; i++) ko(gv, ucIsi(i % 2 ? c.acc : c.h, 1.5), serit(0.28, 0.33 + [0.03, 0.09, 0.14, 0.07, 0.04][i], Math.PI + (i - 2) * 0.24, 0.13, 0.026));
  if (c.etek) {
    const n = 44,
      g = new T.LatheGeometry([[0.168, 0.05], [0.2, -0.03], [0.255, -0.12], [0.3, -0.19]].map((a) => new T.Vector2(a[0], a[1])), n),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 1 + (Math.floor(i / 4) % 2 ? 0.07 : -0.05) * cl((0.05 - p.getY(i)) * 5);
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k * 0.86);
    }
    g.computeVertexNormals();
    ko(kal, ucMat(c.etek, { side: T.DoubleSide, roughness: 0.45 }), g, 0, 0.02, 0);
    ko(kal, isi, hal(0.302, 0.006, 1, 0.86, 44), 0, -0.17, 0);
  }
  if (c.canta) {
    const m = ucMat(c.canta, { roughness: 0.4 });
    ko(gv, m, kup(0.27, 0.3, 0.13, 0.05), 0, 0.32, -0.2);
    ko(gv, isi, kup(0.18, 0.012, 0.008, 0.003), 0, 0.38, -0.268);
    if (c.roket) for (const s of [-1, 1]) {
      ko(gv, gumus, new T.CylinderGeometry(0.036, 0.05, 0.16, 16), s * 0.1, 0.18, -0.21);
      ko(gv, isi, new T.ConeGeometry(0.036, 0.12, 14).rotateX(Math.PI), s * 0.1, 0.045, -0.21);
    }
  }
  if (c.zirh) {
    const m = ucMet(c.zirh, { roughness: 0.24, side: T.DoubleSide });
    ko(gv, m, serit(0.24, 0.5, 0, 2.3, 0.013));
    ko(gv, m, serit(0.24, 0.5, Math.PI, 2.3, 0.011));
    ko(gv, m, yum(0.103, 1.36, 0.8, 0.66, 22), 0, 0.37, 0.07);
    for (const s of [-1, 1]) {
      const e = kl[s < 0 ? 0 : 1],
        b = bc[s < 0 ? 0 : 1];
      ko(e, m, new T.SphereGeometry(0.1, 18, 10, 0, 6.2832, 0, 1.6).scale(1, 0.85, 1.1), s * 0.012, 0.014, 0, 0, 0, -s * 0.3);
      ko(e, m, new T.SphereGeometry(0.088, 18, 10, 0, 6.2832, 0, 1.5).scale(1, 0.8, 1.05), s * 0.022, -0.045, 0, 0, 0, -s * 0.3);
      ko(e, isi, hal(0.1, 0.008, 1, 1.1), s * 0.012, 0.012, 0, 0, 0, -s * 0.3);
      ko(e.d, m, ucTor([[-0.19, 0.045], [-0.1, 0.056], [-0.03, 0.06]], 1, 1, 14));
      ko(b.d, m, yum(0.063, 1, 1.15, 0.75), 0, 0.01, 0.026);
      ko(b.d, m, new T.LatheGeometry([[0.05, -0.32], [0.078, -0.16], [0.076, -0.06]].map((q) => new T.Vector2(q[0], q[1])), 14, -1.3, 2.6), 0, 0, 0.004);
      for (const f of [0.95, 2.2]) ko(kal, m, new T.LatheGeometry([[0.182, 0.05], [0.206, -0.03], [0.222, -0.11], [0.214, -0.15]].map((q) => new T.Vector2(q[0], q[1])), 8, s * f - 0.46, 0.92).scale(1, 1, 0.84));
    }
    ko(gv, isi, new T.OctahedronGeometry(0.03).scale(1, 1.35, 0.5), 0, 0.42, 0.15);
  }
  if (c.asil) {
    ko(gv, altin, serit(0.47, 0.5, 0, 6.28, 0.007));
    for (const s of [-1, 1]) {
      ko(gv, altin, serit(0.06, 0.46, s * 0.62, 0.06, 0.014));
      ko(kl[s < 0 ? 0 : 1], altin, hal(0.06, 0.01), 0, -0.04, 0);
    }
    ko(gv, ucIsi([255, 70, 120], 2), new T.OctahedronGeometry(0.026).scale(1, 1.3, 0.5), 0, 0.47, 0.118);
  }
  if (c.yaka) {
    ko(gv, gumus, hal(0.13, 0.026, 1.05, 0.95), 0, 0.53, 0);
    ko(gv, isi, hal(0.133, 0.008, 1.05, 0.95), 0, 0.552, 0);
    ko(gv, koyu, kup(0.1, 0.065, 0.03, 0.012), 0, 0.27, 0.125);
    for (const s of [-1, 0, 1]) ko(gv, s ? isi : ucIsi([255, 210, 90]), yum(0.0095, 1, 1, 1, 8), s * 0.028, 0.275, 0.143);
    for (const s of [-1, 1]) for (const q of [kl[s < 0 ? 0 : 1], kl[s < 0 ? 0 : 1].d]) ko(q, gumus, hal(0.057, 0.01), 0, -0.12, 0);
  }
  if (c.kilic) {
    const e = [0, 0.3, -0.175, 0, 0, -0.62];
    ko(gv, koyu, kup(0.036, 0.78, 0.022, 0.01), ...e);
    ko(gv, isi, kup(0.008, 0.76, 0.028, 0.003), ...e);
    const u = (d) => [Math.sin(0.62) * d, 0.3 + Math.cos(0.62) * d, -0.175, 0, 0, -0.62];
    ko(gv, altin, new T.CylinderGeometry(0.05, 0.05, 0.014, 18), ...u(0.4));
    ko(gv, ucMat([190, 28, 58]), kup(0.032, 0.22, 0.03, 0.012), ...u(0.52));
    ko(gv, altin, yum(0.021), ...u(0.64));
    ko(gv, koyu, serit(0.07, 0.5, 0.55, 0.12, 0.018));
  }
  if (c.holo) {
    const m = new T.MeshBasicMaterial({ color: ucR(c.acc).multiplyScalar(0.8), transparent: true, opacity: 0.4, side: T.DoubleSide, depthWrite: false });
    ko(kl[0].d, m, new T.PlaneGeometry(0.2, 0.13), -0.075, -0.12, 0.09, -0.3, -0.3);
    for (let i = 0; i < 4; i++) ko(kl[0].d, isi, kup(0.05 + hsh(i) * 0.09, 0.007, 0.004, 0.001), -0.095 + hsh(i) * 0.02, -0.085 - i * 0.022, 0.1 - i * 0.006, -0.3, -0.3);
    ko(kl[0].d, koyu, kup(0.09, 0.09, 0.09, 0.02), 0, -0.13, 0);
  }

  /* rüzgârda dalgalanan kumaşlar */
  const kumas = (ust, w, h, m, x, y, z, k, uz = 0) => {
    const g = new T.PlaneGeometry(w, h, 6, 12).translate(0, -h / 2, 0),
      n = new T.Mesh(g, m);
    n.position.set(x, y, z);
    ust.add(n);
    n.frustumCulled = false;
    n.userData = { p: g.attributes.position.array.slice(), k, h, uz };
    say.dal.push(n);
  };
  const kum = (r, e = 0.15) => ucMat(r, { roughness: 0.45, side: T.DoubleSide, emissive: ucR(r), emissiveIntensity: e });
  if (c.cape) kumas(gv, 0.5, 1.08, kum(c.cape), 0, 0.52, -0.1, 1, c.etek ? 0.42 : 0.1);
  if (c.kusak) for (const s of [-1, 1]) kumas(kal, 0.12, 0.6, kum(c.kusak, 0.4), s * 0.1, 0.06, -0.13, 1.3);
  if (c.serpinti) for (const e of kl) kumas(e.d, 0.07, 0.5, c.sihir ? sac : kum(c.serpinti, 0.6), 0, -0.2, -0.02, 1.8);

  /* kendi dönen süsler */
  const don = (m, e, v) => say.don.push([m, e, v]);
  if (c.hale) {
    const e = ek(gv, 0, 0.72, -0.27);
    if (c.hale == 'saat') {
      const l = [[new T.TorusGeometry(0.4, 0.014, 8, 56)], [new T.TorusGeometry(0.33, 0.006, 6, 56)]];
      for (let i = 0; i < 12; i++) l.push([kup(0.018, i % 3 ? 0.05 : 0.1, 0.014, 0.004).translate(0, 0.37, 0), 0, 0, 0, 0, 0, (i * Math.PI) / 6]);
      e.add(new T.Mesh(ucBir(l.map((q) => [q[0], q[1] || 0, q[2] || 0, q[3] || 0, 0, 0, q[6] || 0])), altin));
      for (const [w, h, v] of [[0.02, 0.29, -1.6], [0.026, 0.2, -0.3]]) {
        const m = new T.Mesh(kup(w, h, 0.012, 0.004).translate(0, h / 2, 0.012), isi);
        e.add(m);
        don(m, 'z', v);
      }
    } else {
      const s = new T.Shape();
      s.absarc(0, 0, 0.36, 0.55, 2.59, true);
      s.absarc(0, 0.16, 0.315, 2.95, 0.19, false);
      const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.02, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 30 }), ucIsi([214, 224, 255], 1.35));
      m.rotation.z = 0.5;
      e.add(m);
    }
  }
  if (c.gezegen) for (const [r, a, v, q, w] of [[0.5, 0.35, 0.9, [255, 180, 90], 0.05], [0.42, -0.45, -1.3, [110, 210, 255], 0.034], [0.56, 1.0, 0.6, [255, 110, 200], 0.028]]) {
    const g = ek(gv, 0, 0.25, 0),
      m = new T.Mesh(new T.TorusGeometry(r, 0.0035, 5, 60), isi);
    g.rotation.set(Math.PI / 2 + a, 0, 0);
    g.add(m);
    const b = new T.Mesh(yum(w), ucMat(q, { emissive: ucR(q), emissiveIntensity: 0.6 }));
    b.position.x = r;
    b.add(new T.Mesh(new T.TorusGeometry(w * 1.6, w * 0.12, 5, 24).rotateX(1.1), isi));
    m.add(b);
    don(m, 'z', v);
  }
  for (const [e, k] of yer) for (const [m, l] of k) e.add(new T.Mesh(ucBir(l), m));
  say.c = c;
  kok.userData = say;
  return kok;
}
