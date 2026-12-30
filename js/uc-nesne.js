/* ---------- 3B nesneler: engeller, kapılar, parçalar, tünel ve kare çizimi ---------- */
const UCH = {}; /* havuz: her tür için hazır modeller */
/* enerji yüzeyi: kapılar ve engeller için hareketli hologram */
const ucEnerji = (c, tip = 0, k = 1) =>
  new T3.ShaderMaterial({
    transparent: true,
    /* derinliğe yazar: arkadaki panelin yazısı öndeki panelin içinden görünmez */
    depthWrite: true,
    side: T3.DoubleSide,
    uniforms: { c: { value: ucR(c) }, t: uc.gok.material.uniforms.t, k: { value: k } },
    vertexShader: 'varying vec2 u;varying float d;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}',
    fragmentShader: `varying vec2 u;varying float d;uniform vec3 c;uniform float t,k;${ucGurultu}
    void main(){vec2 q=u*vec2(9.,14.);q.x+=mod(floor(q.y),2.)*.5;vec2 e=abs(fract(q)-.5);float yk=1.-smoothstep(14.,42.,d);
    float h=smoothstep(.42,.5,max(e.x,e.y))*yk;float dal=smoothstep(.12,0.,abs(fract(u.y*.8-t*${tip ? '-.9' : '.55'})-.5));
    float ke=pow(max(abs(u.x-.5),abs(u.y-.5))*2.,6.);float a=.2+.3*(1.-u.y)+h*.22+dal*.28+ke*.5+.12*un(vec2(u.x*5.,u.y*4.-t*1.6));
    gl_FragColor=vec4(c*(.55+a*1.15),clamp(a*k,0.,.9));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,
  });
/* yazı dokusu: gövdesi beyaz, kenarı renkli parlayan hologram yazı */
function ucYazi(y, c, en = 512, boy = 256, px = 190) {
  y = ce(y);
  const k = document.createElement('canvas');
  k.width = en;
  k.height = boy;
  const q = k.getContext('2d');
  q.textAlign = 'center';
  q.textBaseline = 'middle';
  q.lineJoin = 'round';
  q.font = `700 ${px}px ${FN}`;
  while (q.measureText(y).width > en * 0.88) q.font = `700 ${(px -= 4)}px ${FN}`;
  const r = `rgb(${c})`;
  q.shadowColor = r;
  q.shadowBlur = 34;
  q.strokeStyle = `rgba(${c.map((a) => a * 0.32)},.92)`;
  q.lineWidth = px * 0.17;
  q.strokeText(y, en / 2, boy / 2);
  q.shadowBlur = 0;
  const g2 = q.createLinearGradient(0, boy / 2 - px * 0.4, 0, boy / 2 + px * 0.4);
  g2.addColorStop(0, '#fff');
  g2.addColorStop(0.55, '#fff');
  g2.addColorStop(1, `rgb(${c.map((a) => a + (255 - a) * 0.45)})`);
  q.fillStyle = g2;
  q.fillText(y, en / 2, boy / 2);
  const t = new T3.CanvasTexture(k);
  t.colorSpace = T3.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const ucLev = (t, w, h) => new T3.Mesh(new T3.PlaneGeometry(w, h), new T3.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false }));

function ucNesneKur() {
  const T = T3,
    sc = uc.S,
    kup = (w, h, d, r = 0.04) => new T.RoundedBoxGeometry(w, h, d, 2, r),
    koyu = new T.MeshStandardMaterial({ color: 0x3a3f62, roughness: 0.3, metalness: 0.88 }),
    celik = new T.MeshStandardMaterial({ color: 0x9aa4d0, roughness: 0.2, metalness: 0.95 }),
    kirm = ucIsi([255, 45, 66], 2.3),
    altin = new T.MeshStandardMaterial({ color: 0xffb84a, roughness: 0.22, metalness: 1, emissive: 0x5a2c00, emissiveIntensity: 0.55 });
  /* tehlike şeritli malzeme */
  const serit = new T.MeshStandardMaterial({ roughness: 0.35, metalness: 0.4 });
  serit.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vK;${ucGurultu}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n{float q=step(.5,fract((vK.x+vK.y)*2.1));diffuseColor.rgb=mix(vec3(.5,.012,.03),vec3(.88,.86,.84),q)*(.75+.35*un(vK.xy*9.));}');
  };
  const grup = (...l) => {
    const g = new T.Group();
    for (const [m, p] of l) g.add(new T.Mesh(ucBir(p), m));
    return g;
  };
  const yap = (UCH.yap = {});
  /* alçak engel */
  /* kendi ışığı olan parlak kırmızı-beyaz şerit: her bölümde uzaktan seçilir */
  const parlak = new T.ShaderMaterial({
    vertexShader: 'varying vec3 p,n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p,n;void main(){float q=step(.5,fract((p.x+p.y)*1.55));vec3 c=mix(vec3(1.25,.04,.07),vec3(1.5,1.45,1.35),q)*(.72+.28*abs(n.z));gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,
  });
  yap.low = () =>
    grup(
      [koyu, [[kup(1.96, 0.16, 0.66), 0, 0.09, 0], [kup(0.17, 0.92, 0.52), -0.93, 0.48, 0], [kup(0.17, 0.92, 0.52), 0.93, 0.48, 0]]],
      [parlak, [[kup(1.74, 0.6, 0.28), 0, 0.5, 0.02]]],
      [kirm, [[new T.BoxGeometry(1.92, 0.07, 0.08), 0, 0.86, 0.16], [new T.BoxGeometry(1.92, 0.045, 0.06), 0, 0.17, 0.33], ...[-0.93, 0.93].map((x) => [new T.SphereGeometry(0.12, 14, 10), x, 1.03, 0])]],
    );
  /* yüksek engel: lazer kapısı */
  const laz = new T.MeshBasicMaterial({ color: ucR([255, 60, 80]).multiplyScalar(2.6) }),
    lazH = new T.MeshBasicMaterial({ color: ucR([255, 40, 70]).multiplyScalar(0.75), transparent: true, depthWrite: false, blending: T.AdditiveBlending });
  UCH.laz = laz;
  yap.high = () => {
    const g = grup(
      [koyu, [[kup(0.24, 3.1, 0.42), -0.95, 1.55, 0], [kup(0.24, 3.1, 0.42), 0.95, 1.55, 0], [kup(2.14, 0.38, 0.5, 0.09), 0, 3.0, 0], [kup(0.38, 0.2, 0.62), -0.95, 0.1, 0], [kup(0.38, 0.2, 0.62), 0.95, 0.1, 0]]],
      [serit, [[kup(1.5, 0.2, 0.06, 0.02), 0, 3.0, 0.25]]],
      [laz, [1.12, 1.55, 1.98, 2.41].map((y) => [new T.CylinderGeometry(0.022, 0.022, 1.72, 6), 0, y, 0, 0, 0, Math.PI / 2])],
      [lazH, [1.12, 1.55, 1.98, 2.41].map((y) => [new T.CylinderGeometry(0.085, 0.085, 1.72, 8, 1, true), 0, y, 0, 0, 0, Math.PI / 2])],
    );
    return g;
  };
  /* kapılar */
  const kapi = (c, y, alt, tip) => () => {
    const g = grup(
      [koyu, [[kup(0.15, 3.1, 0.3), -0.96, 1.55, 0], [kup(0.15, 3.1, 0.3), 0.96, 1.55, 0], [kup(2.07, 0.17, 0.34), 0, 3.12, 0], [kup(0.34, 0.24, 0.5), -0.96, 0.12, 0], [kup(0.34, 0.24, 0.5), 0.96, 0.12, 0]]],
      [ucIsi(c, 1.9), [[new T.BoxGeometry(0.04, 2.85, 0.05), -0.87, 1.55, 0.13], [new T.BoxGeometry(0.04, 2.85, 0.05), 0.87, 1.55, 0.13], [new T.BoxGeometry(1.76, 0.04, 0.05), 0, 3.01, 0.13]]],
    );
    const e = new T.Mesh(new T.PlaneGeometry(1.76, 2.95), ucEnerji(c, tip));
    e.position.y = 1.52;
    g.add(e);
    g.userData.en = e;
    const yz = (g.userData.yz = []);
    if (y) {
      const l = ucLev(ucYazi(y, c), 2.05, 1.02);
      yz.push(l);
      l.position.set(0, 1.85, 0.2);
      l.renderOrder = 3;
      g.add(l);
    }
    if (alt) {
      const l = ucLev(ucYazi(alt, c, 512, 128, 92), 1.6, 0.4);
      yz.push(l);
      l.position.set(0, 1.1, 0.2);
      l.renderOrder = 3;
      g.add(l);
    }
    return g;
  };
  yap.green = kapi([60, 255, 160], '+10');
  yap.red = () => {
    const g = kapi([255, 56, 78], '−' + sv.cfg.hit, 0, 1)();
    g.userData.hit = sv.cfg.hit;
    return g;
  };
  /* turbo paneli */
  yap.tax = () => {
    const g = new T.Group(),
      k = kapi([255, 190, 50], 'TURBO')(),
      y = new T.Mesh(
        new T.PlaneGeometry(1.86, 1).rotateX(-Math.PI / 2).translate(0, 0.02, -0.5),
        new T.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
          uniforms: { t: uc.gok.material.uniforms.t, l: { value: 10 } },
          vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader: 'varying vec2 u;uniform float t,l;void main(){float y=u.y*l;float k=smoothstep(.1,0.,abs(fract((y-abs(u.x-.5)*1.6)*.42-t*1.6)-.5)-.12);float e=smoothstep(.06,.0,min(u.x,1.-u.x));gl_FragColor=vec4(vec3(1.,.6,.12)*(.07+k*.34+e*.95),1.);}',
        }),
      );
    y.layers.set(1);
    g.add(k, y);
    g.userData.y = y;
    g.userData.yz = k.userData.yz;
    g.userData.en = k.userData.en;
    return g;
  };
  /* şans kapısı ve Solucan Deliği: girdap */
  const girdap = (c1, c2, r) => {
    const g = new T.Group(),
      m = new T.Mesh(
        new T.PlaneGeometry(r * 2.5, r * 2.5),
        new T.ShaderMaterial({
          transparent: true,
          depthWrite: true,
          side: T.DoubleSide,
          uniforms: { a: { value: ucR(c1) }, b: { value: ucR(c2) }, t: uc.gok.material.uniforms.t },
          vertexShader: 'varying vec2 u;void main(){u=(uv-.5)*2.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader: `varying vec2 u;uniform vec3 a,b;uniform float t;${ucGurultu}
          void main(){float d=length(u),g=atan(u.y,u.x);float s=g*3.+log(d+.05)*6.5-t*4.2;float k=.5+.5*sin(s);k=pow(k,2.2);float n=un(vec2(g*2.6+t*.6,d*5.-t*2.6));
          vec3 c=mix(a,b,k)*(.35+k*1.25+n*.5);c*=smoothstep(.12,.52,d);c+=b*smoothstep(.15,0.,abs(d-.98))*1.5;c+=vec3(1.)*smoothstep(.05,0.,abs(d-.98))*.8;
          float al=smoothstep(1.03,.99,d)+smoothstep(1.25,1.,d)*.32;if(al<.06)discard;gl_FragColor=vec4(c,clamp(al,0.,1.));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          }`,
        }),
      );
    g.add(m, new T.Mesh(new T.TorusGeometry(r * 1.04, 0.085, 12, 56), koyu));
    return g;
  };
  /* şans kapısı: öbür paneller gibi dik kapı; yuvarlak girdap yalnız Solucan Deliği'nindir */
  yap.q = () => {
    const g = kapi([178, 96, 255], '?')(),
      l = g.children[g.children.length - 1];
    l.scale.set(1.5, 1.5, 1);
    g.userData.l = l;
    return g;
  };
  yap.worm = () => {
    const g = new T.Group(),
      v = girdap([24, 6, 74], [120, 225, 255], 1.0);
    v.position.y = 1.3;
    const h = [0, 1, 2].map((i) => {
      const m = new T.Mesh(new T.TorusGeometry(1.1 + i * 0.05, 0.018, 6, 60, 4.3), ucIsi(i % 2 ? [255, 255, 255] : V, 1.8));
      m.position.y = 1.3;
      g.add(m);
      return m;
    });
    g.add(v);
    g.userData.h = h;
    return g;
  };
  /* yerdeki solucan deliği: içine düşülür, gökyüzünden inilir */
  yap.cuk = () => {
    const g = new T.Group(),
      v = girdap([10, 2, 44], [120, 225, 255], 1.0);
    v.rotation.x = -Math.PI / 2;
    v.position.y = 0.05;
    const h = [0, 1, 2].map((i) => {
      const m = new T.Mesh(new T.TorusGeometry(1.0 + i * 0.12, 0.03, 6, 60, 4.6), ucIsi(i % 2 ? [255, 255, 255] : V, 2));
      m.rotation.x = -Math.PI / 2;
      m.position.y = 0.12 + i * 0.28;
      g.add(m);
      return m;
    });
    g.add(v);
    g.userData.h = h;
    return g;
  };
  /* saat dişlisi */
  yap.dis = () => {
    const g = new T.Group(),
      d = new T.Mesh(ucDisli(0.84, 13, 0.24), altin),
      o = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.38, 20).rotateX(Math.PI / 2), celik),
      h = new T.Mesh(new T.TorusGeometry(0.6, 0.02, 6, 40), kirm);
    h.position.z = 0.15;
    d.add(o, h);
    d.position.y = 0.84;
    g.add(d);
    g.userData.d = d;
    return g;
  };
  /* sarkaç */
  yap.sar = () => {
    const g = new T.Group(),
      sb = grup(
        [koyu, [[kup(0.42, 6.6, 0.5), -3.62, 3.3, 0], [kup(0.42, 6.6, 0.5), 3.62, 3.3, 0], [kup(7.7, 0.5, 0.62, 0.1), 0, 6.55, 0], [kup(0.8, 0.8, 0.8, 0.12), 0, 6.45, 0]]],
        [altin, [[new T.BoxGeometry(6.6, 0.05, 0.05), 0, 6.27, 0.3], [new T.TorusGeometry(0.46, 0.05, 8, 26), 0, 6.45, 0.42]]],
      ),
      kol = new T.Group();
    kol.position.y = 6.4;
    const bob = new T.Group();
    bob.add(new T.Mesh(new T.CylinderGeometry(0.72, 0.72, 0.2, 40).rotateX(Math.PI / 2), altin));
    bob.add(new T.Mesh(new T.CylinderGeometry(0.58, 0.58, 0.23, 40).rotateX(Math.PI / 2), new T.MeshStandardMaterial({ color: 0xfff1d6, roughness: 0.3, emissive: 0x6b5a40, emissiveIntensity: 0.9 })));
    bob.add(new T.Mesh(new T.TorusGeometry(0.73, 0.045, 8, 48), kirm));
    const sy = [];
    for (let i = 0; i < 12; i++) sy.push([new T.BoxGeometry(0.03, i % 3 ? 0.07 : 0.13, 0.02).translate(0, 0.48, 0.125), 0, 0, 0, 0, 0, (i * Math.PI) / 6]);
    const mk = new T.MeshBasicMaterial({ color: 0x241226 });
    bob.add(new T.Mesh(ucBir(sy), mk));
    const i1 = new T.Mesh(new T.BoxGeometry(0.045, 0.42, 0.02).translate(0, 0.18, 0.14), mk),
      i2 = new T.Mesh(new T.BoxGeometry(0.035, 0.3, 0.02).translate(0, 0.12, 0.15), new T.MeshBasicMaterial({ color: 0xd81c36 }));
    bob.add(i1, i2);
    const cu = new T.Mesh(new T.CylinderGeometry(0.06, 0.075, 1, 12).translate(0, -0.5, 0), celik);
    kol.add(cu, bob);
    g.add(sb, kol);
    Object.assign(g.userData, { kol, cu, bob, i1, i2 });
    return g;
  };
  /* süre taşıyan drone */
  yap.dr = () => {
    const g = grup(
        [celik, [[new T.SphereGeometry(0.42, 26, 16).scale(1.15, 0.5, 1.1), 0, 0, 0], [kup(1.7, 0.06, 0.1, 0.02), 0, 0.12, 0], [kup(0.1, 0.06, 1.2, 0.02), 0, 0.12, 0]]],
        [koyu, [[new T.CylinderGeometry(0.06, 0.08, 0.16, 10), -0.8, 0.2, 0], [new T.CylinderGeometry(0.06, 0.08, 0.16, 10), 0.8, 0.2, 0], [kup(0.5, 0.34, 0.42, 0.05), 0, -0.44, 0]]],
        [ucIsi(G, 1.7), [[new T.TorusGeometry(0.47, 0.018, 6, 36).rotateX(Math.PI / 2), 0, 0, 0], [new T.BoxGeometry(0.42, 0.06, 0.44), 0, -0.44, 0], [new T.SphereGeometry(0.075, 12, 8), 0, 0.02, 0.45]]],
      ),
      pm = new T.MeshBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.22, depthWrite: false, side: T.DoubleSide });
    for (const s of [-1, 1]) {
      const p = new T.Mesh(new T.CircleGeometry(0.44, 28).rotateX(-Math.PI / 2), pm);
      p.position.set(s * 0.8, 0.29, 0);
      g.add(p);
    }
    const l = ucLev(ucYazi('+10', G), 1.4, 0.7);
    l.position.y = 0.95;
    g.add(l);
    g.userData.y2 = l;
    return g;
  };
  yap.chip = () => {
    const g = new T.Group();
    g.add(new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.13, 6).rotateX(Math.PI / 2), new T.MeshStandardMaterial({ color: 0x1b62b8, emissive: 0x0a4a90, roughness: 0.12, metalness: 0.8 })));
    g.add(new T.Mesh(ucBir([[new T.TorusGeometry(0.44, 0.06, 8, 6)], [new T.TorusGeometry(0.33, 0.018, 6, 6), 0, 0, 0.07], [new T.TorusGeometry(0.33, 0.018, 6, 6), 0, 0, -0.07]]), altin));
    const s = new T.Shape([[0.05, 0.27], [-0.16, -0.03], [-0.02, -0.03], [-0.07, -0.27], [0.16, 0.06], [0.02, 0.06]].map((a) => new T.Vector2(a[0], a[1]))),
      m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: false }).translate(0, 0, -0.09), ucIsi([215, 248, 255], 1.8));
    g.add(m);
    return g;
  };
  yap.mag = () => {
    const g = new T.Group(),
      k = new T.MeshStandardMaterial({ color: 0xff2c46, roughness: 0.14, metalness: 0.6, emissive: 0xb00a24, emissiveIntensity: 0.8 });
    g.add(new T.Mesh(ucBir([[new T.TorusGeometry(0.3, 0.115, 14, 30, Math.PI).rotateZ(Math.PI), 0, -0.05, 0], [new T.CylinderGeometry(0.115, 0.115, 0.26, 16), -0.3, 0.08, 0], [new T.CylinderGeometry(0.115, 0.115, 0.26, 16), 0.3, 0.08, 0]]), k));
    g.add(new T.Mesh(ucBir([-0.3, 0.3].map((x) => [new T.CylinderGeometry(0.118, 0.118, 0.17, 16), x, 0.29, 0])), celik));
    const h = new T.Mesh(new T.TorusGeometry(0.62, 0.018, 6, 44), ucIsi([255, 110, 130], 1.8));
    g.add(h);
    return g;
  };
  /* kum saati biçimli zaman parçaları: tek seferde çizilen kopyalar */
  const cam = ucTor([[-0.4, 0.0], [-0.4, 0.25], [-0.33, 0.27], [-0.2, 0.2], [-0.06, 0.055], [0, 0.036], [0.06, 0.055], [0.2, 0.2], [0.33, 0.27], [0.4, 0.25], [0.4, 0]], 1, 1, 18),
    kum = ucTor([[-0.38, 0], [-0.38, 0.215], [-0.3, 0.205], [-0.13, 0.0]], 1, 1, 14),
    kum2 = ucTor([[0.02, 0.0], [0.17, 0.13], [0.24, 0.165], [0.25, 0]], 1, 1, 14),
    N = 110,
    cm = new T.MeshPhysicalMaterial({ color: 0xc8fff0, emissive: 0x0f7a58, emissiveIntensity: 0.55, roughness: 0.04, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false });
  uc.pr = [
    [cam, cm],
    [ucBir([[kum], [kum2]]), new T.MeshBasicMaterial({ color: ucR([60, 255, 165]).multiplyScalar(1.55) })],
    [ucBir([-0.43, 0.43].flatMap((y) => [[new T.CylinderGeometry(0.31, 0.31, 0.07, 22), 0, y, 0]]).concat([0, 2.094, 4.189].map((a) => [new T.CylinderGeometry(0.018, 0.018, 0.84, 6), Math.cos(a) * 0.275, 0, Math.sin(a) * 0.275]))), altin],
  ].map(([g, m]) => {
    const k = new T.InstancedMesh(g, m, N);
    k.frustumCulled = false;
    k.instanceMatrix.setUsage(T.DynamicDrawUsage);
    sc.add(k);
    return k;
  });
  uc.pr[0].renderOrder = 2;
  /* hareketli engelin duracağı şerit */
  uc.hed = [...Array(8)].map(() => {
    const m = new T.Mesh(
      new T.PlaneGeometry(1.86, 7).rotateX(-Math.PI / 2),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: { t: uc.gok.material.uniforms.t },
        vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'varying vec2 u;uniform float t;void main(){float s=step(.5,fract((u.y*7.+abs(u.x-.5)*1.9)*.8+t*1.5));float e=smoothstep(.05,0.,min(min(u.x,1.-u.x),min(u.y,1.-u.y)*3.));gl_FragColor=vec4(vec3(1.,.07,.13)*(.14+s*.26*(.7+.3*sin(t*12.))+e*.9)*smoothstep(0.,.35,u.y),1.);}',
      }),
    );
    m.layers.set(1);
    m.visible = false;
    sc.add(m);
    return m;
  });
  /* engel altı gölgeleri */
  uc.gol = new T.InstancedMesh(new T.PlaneGeometry(2.7, 1.8).rotateX(-Math.PI / 2), uc.golge.material.clone(), 50);
  uc.gol.material.vertexShader = 'varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}';
  uc.gol.layers.set(1);
  uc.gol.frustumCulled = false;
  sc.add(uc.gol);
  /* rekor çizgisi */
  {
    const g = (uc.rek = new T.Group()),
      c = [120, 230, 255],
      i = ucIsi(c, 1.7);
    g.add(new T.Mesh(ucBir([[new T.BoxGeometry(0.09, 5, 0.09), -3.5, 2.5, 0], [new T.BoxGeometry(0.09, 5, 0.09), 3.5, 2.5, 0], [new T.BoxGeometry(7, 0.07, 0.07), 0, 5, 0], [new T.BoxGeometry(6.6, 0.02, 0.5), 0, 0.02, 0]]), i));
    const p = new T.Mesh(new T.PlaneGeometry(6.9, 1.15), ucEnerji(c, 0, 0.8));
    p.position.y = 4.4;
    g.add(p);
    g.visible = false;
    sc.add(g);
  }
  /* parçacıklar */
  {
    const n = 640,
      g = new T.BufferGeometry();
    g.setAttribute('boy', new T.BufferAttribute(new Float32Array(n), 1));
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('renk', new T.BufferAttribute(new Float32Array(n * 4), 4));
    uc.par = new T.Points(
      g,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: { h: { value: 800 } },
        vertexShader: 'attribute vec4 renk;attribute float boy;varying vec4 r;uniform float h;void main(){r=renk;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(.27*boy*(.35+renk.a)*h/-p.z,1.,70.);gl_Position=projectionMatrix*p;}',
        fragmentShader: 'varying vec4 r;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),1.6);gl_FragColor=vec4(mix(r.rgb,vec3(1.),a*a*.7)*a*r.a*2.4,1.);}',
      }),
    );
    uc.par.frustumCulled = false;
    uc.par.layers.set(1);
    sc.add(uc.par);
  }
  /* Solucan Deliği tüneli */
  uc.tun = new T.Mesh(
    new T.CylinderGeometry(5.5, 5.5, 150, 48, 1, true).rotateX(Math.PI / 2),
    new T.ShaderMaterial({
      side: T.BackSide,
      uniforms: { t: uc.gok.material.uniforms.t },
      vertexShader: 'varying vec3 p;void main(){p=position;p.z-=65.;vec3 q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}',
      fragmentShader: `varying vec3 p;uniform float t;${ucGurultu}
      void main(){float a=atan(p.y,p.x),z=p.z*.06;float s=a*2.+z*3.4+t*2.4;float k=pow(.5+.5*sin(s*2.),3.);float n=un(vec2(a*3.+z*2.,z*7.+t*16.));float h=smoothstep(.9,1.,fract(z*2.2+t*3.2));
      float c1=step(.965,uh(vec2(floor(a*26.),1.)))*step(.45,fract(z*1.4+t*5.+uh(vec2(floor(a*26.),2.))));
      vec3 c=mix(vec3(.09,.015,.26),vec3(.52,.2,1.),k)*(.5+n);c+=vec3(.18,.85,1.)*h*.9+vec3(1.)*c1*1.1;c+=vec3(1.,.9,1.)*smoothstep(40.,150.,-p.z)*1.8;gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
    }),
  );
  uc.tun.position.set(0, 2.4, -60);
  uc.tun.visible = false;
  sc.add(uc.tun);
  UCH.M = new T.Matrix4();
  UCH.Q = new T.Quaternion();
  UCH.E = new T.Euler();
  UCH.p = new T.Vector3();
  UCH.o = new T.Vector3();
}

/* aynı geometriyi paylaşan kopya: koşu sırasında yeni model üretilmez */
function ucKopya(g) {
  const u = new Map();
  g.traverse((m) => (u.set(m, m.userData), (m.userData = {})));
  const k = g.clone(true),
    es = new Map(),
    esle = (a, b) => (es.set(a, b), a.children.forEach((c, i) => esle(c, b.children[i])));
  esle(g, k);
  const cev = (v) => (Array.isArray(v) ? v.map(cev) : es.get(v) || v);
  for (const [m, d] of u) {
    m.userData = d;
    const y = es.get(m);
    for (const a in d) y.userData[a] = cev(d[a]);
  }
  if (k.userData.y) k.userData.y.material = k.userData.y.material.clone();
  if (k.userData.y) k.userData.y.material.uniforms.t = uc.gok.material.uniforms.t;
  return k;
}
/* şeride sığacak genişlik: yan yana kapıların ayakları birbirine girmez */
const UCG = { low: 0.92, high: 0.88, red: 0.88, green: 0.88, tax: 0.88, q: 0.88 };
/* havuzdan model al */
function ucAl(k) {
  const h = UCH[k] || (UCH[k] = { l: [], n: 0 });
  if (!h.l[h.n]) {
    const g = h.l.length ? ucKopya(h.l[0]) : UCH.yap[k]();
    g.scale.x = UCG[k] || 1;
    uc.S.add(g);
    h.l.push(g);
  }
  let g = h.l[h.n];
  if (k == 'red' && g.userData.hit != sv.cfg.hit) {
    uc.S.remove(g);
    g = h.l[h.n] = UCH.yap.red();
    g.scale.x = UCG.red;
    uc.S.add(g);
  }
  h.n++;
  g.visible = true;
  return g;
}

function ucNesneKare(tunel) {
  const t = uc.t,
    { M, Q, E, p, o: ol } = UCH;
  for (const k in UCH.yap) if (UCH[k]) UCH[k].n = 0;
  let n = 0,
    hn = 0,
    gn = 0;
  const kx = uc.cam.position.x,
    kz = uc.cam.position.z;
  if (!tunel)
    for (const o of S.o) {
      const z = S.d - o.z;
      if (z > 5 && o.k != 'tax') continue;
      if (z < -150) continue;
      if (o.k == 'sh') {
        if (n >= 110 || z < -105) continue;
        const b = 1 - cl((-z - 60) / 45);
        E.set(0, t * 2.4 + o.z * 0.22, 0.14);
        M.compose(p.set(o.x, o.y + Math.sin(t * 3 + o.z * 0.35) * 0.05, z), Q.setFromEuler(E), ol.setScalar(0.74 * b + 0.0001));
        for (const m of uc.pr) m.setMatrixAt(n, M);
        n++;
        continue;
      }
      const g = ucAl(o.k),
        u = g.userData;
      g.position.set(o.x, 0, z);
      if (u.yz) {
        const y = yaziGor(o, kx, kz);
        for (const m of u.yz) m.visible = y;
        /* geçilen kapının ışıklı yüzü söner, arkadaki sırayı kapatmaz */
        u.en.visible = o.z > S.d;
      }
      if (o.k == 'chip' || o.k == 'mag') {
        g.position.y = o.y + 0.2 + Math.sin(t * 3.4) * 0.09;
        g.rotation.y = o.k == 'chip' ? t * 2.6 : Math.sin(t * 2.4) * 0.6;
        g.children[2].rotation.z = o.k == 'mag' ? t : 0;
      } else if (o.k == 'dr') {
        g.position.y = o.y + 0.32 + Math.sin(t * 6) * 0.13;
        g.rotation.z = Math.sin(t * 2.3) * 0.12;
        /* kapının üstünden aşarken +10 yazısı kapının yazısı sanılmasın */
        u.y2.visible = o.y < 2;
      } else if (o.k == 'q') {
        u.l.scale.setScalar(1.5 + Math.sin(t * 4) * 0.08);
      } else if (o.k == 'worm' || o.k == 'cuk') u.h.forEach((m, i) => (m.rotation.z = t * (i % 2 ? -2.2 : 1.7) + i * 2));
      else if (o.k == 'tax') {
        u.y.scale.z = o.len;
        u.y.material.uniforms.l.value = o.len;
        g.children[0].visible = z < 4;
      } else if (o.k == 'dis') u.d.rotation.z = -o.x / 0.84;
      else if (o.k == 'sar') {
        g.position.x = 0;
        const dy = 6.4 - 1.5,
          l = Math.hypot(o.x, dy);
        u.kol.rotation.z = Math.atan2(o.x, dy);
        u.cu.scale.y = l - 0.6;
        u.bob.position.y = -l;
        u.i1.rotation.z = -t * 0.8;
        u.i2.rotation.z = -t * 4;
      }
      if ((o.k == 'dis' || o.k == 'sar') && !o.done && z > -Math.max(62, S.v * 2.4) && hn < 8) {
        const h = uc.hed[hn++];
        h.visible = true;
        h.position.set(lx(o.l), 0.022, z + 3.4);
      }
      if (gn < 50 && z > -70 && o.k != 'tax' && o.k != 'worm' && o.k != 'cuk') {
        M.makeTranslation(o.x, 0.014, z);
        uc.gol.setMatrixAt(gn++, M);
      }
    }
  for (const m of uc.pr) {
    m.count = n;
    m.instanceMatrix.needsUpdate = true;
  }
  uc.gol.count = gn;
  uc.gol.instanceMatrix.needsUpdate = true;
  while (hn < 8) uc.hed[hn++].visible = false;
  for (const k in UCH.yap) if (UCH[k]) for (let i = UCH[k].n; i < UCH[k].l.length; i++) UCH[k].l[i].visible = false;
  UCH.laz.color.copy(ucR([255, 60, 80])).multiplyScalar(2.1 + Math.sin(t * 34) * 0.6);
  /* rekor çizgisi */
  const r = uc.rek;
  const sr = siradaki();
  r.visible = !tunel && !!sr.m && sr.m < S.d + 120;
  if (r.visible) {
    r.position.z = S.d - sr.m;
    if (r.userData.m != sr.ad + sr.m) {
      r.userData.m = sr.ad + sr.m;
      if (r.userData.l) {
        r.remove(r.userData.l);
        r.userData.l.material.map.dispose();
      }
      r.userData.l = ucLev(ucYazi((sr.ad ? sr.ad.toLocaleUpperCase('tr') : 'REKORUN') + '  ' + nf(sr.m) + ' m', sr.ad ? [255, 206, 90] : [120, 230, 255], 1024, 160, 118), 6.6, 1.03);
      r.userData.l.position.set(0, 4.4, 0.08);
      r.add(r.userData.l);
    }
  }
  /* parçacıklar */
  const a = uc.par.geometry.attributes,
    np = Math.min(640, parts.length);
  for (let i = 0; i < np; i++) {
    const q = parts[i];
    a.position.array.set([q.x, q.y, S.d - q.z], i * 3);
    const c = q.rr || (q.rr = ucR(q.c));
    a.renk.array.set([c.r, c.g, c.b, cl(q.a * 1.8)], i * 4);
    a.boy.array[i] = q.b || 1;
  }
  uc.par.geometry.setDrawRange(0, np);
  a.position.needsUpdate = a.renk.needsUpdate = a.boy.needsUpdate = true;
  uc.tun.visible = tunel;
}

/* bir kareyi çizer */
let ucSon = 0;
function ucCiz() {
  const n = performance.now(),
    dt = cl((n - ucSon) / 1000, 0, 0.05) * (mode == 'pause' ? 0 : 1),
    menu = mode == 'menu',
    tunel = !menu && S.wt > 0;
  ucSon = n;
  const cam = uc.cam,
    dik = W < H * 0.8;
  ucSehirKare(dt, S.d);
  ucKarakterKare(dt, menu);
  ucNesneKare(tunel);
  for (const m of [uc.yol, uc.saat, uc.gok, uc.sehir]) m.visible = !tunel;
  /* kamera ve görüş açısı */
  if (menu) {
    const f = 34;
    cam.fov = f;
    const h = Math.max(120, vit.h),
      /* taçlı ve alev saçlı karakterler daha uzun */
      u = ((CH[sv.who].tac || CH[sv.who].sihir == 'alev' ? 2.68 : 2.42) * H) / (h * 2 * Math.tan((f * Math.PI) / 360));
    cam.position.set(Math.sin(uc.t * 0.23) * 0.3, 1.75, u);
    cam.lookAt(0, 1.18, 0);
    cam.aspect = W / H;
    cam.clearViewOffset();
    cam.updateMatrixWorld();
    cam.updateProjectionMatrix();
    const v = UCH.p.set(0, 0.05, 0).project(cam);
    cam.setViewOffset(W, H, 0, (0.5 - v.y / 2) * H - vit.y, W, H);
  } else {
    if (cam.view) cam.clearViewOffset();
    const hz2 = cl((S.v - 12) / 18),
      f = (dik ? 63 : 50) + (calm ? 0 : hz2 * 9 + (S.fv > 0 ? 7 : 0) + S.itme * 9 + (tunel ? 22 : 0));
    uc.fov = uc.fov ? lerp(uc.fov, f, Math.min(1, dt * 4)) : f;
    cam.fov = uc.fov;
    cam.aspect = W / H;
    const q = calm ? 0 : shake,
      ka = lx(S.lane) - S.x;
    /* düşüş: kamera koşucuyla iner, aşağı bakar, yere yaklaşınca normale döner */
    const du = S.dus ? cl(S.y / 14) : 0,
      sy = Math.max(0, S.y);
    cam.position.set(S.x * 0.64 + (Math.random() - 0.5) * q * 0.4, 4.35 + lerp(sy * 0.16, sy + 3.2, du) + (Math.random() - 0.5) * q * 0.25, lerp(6.5, 5.2, du));
    cam.up.set(calm ? 0 : ka * 0.012, 1, 0);
    cam.lookAt(S.x * 0.74, lerp(1.35 + sy * 0.14, sy - 6.5, du), lerp(-9, -7, du));
    cam.updateProjectionMatrix();
  }
  uc.par.material.uniforms.h.value = (H * uc.R.getPixelRatio()) / (2 * Math.tan((cam.fov * Math.PI) / 360));
  const s = uc.son.uniforms;
  s.h.value = calm ? 0 : S.hurt;
  s.z.value = calm || menu ? 0 : cl((S.v - 14) / 14) * 0.6 + (tunel ? 2 : 0);
  s.t.value = uc.t % 10;
  s.buz.value += ((!menu && S.fz > 0 ? 1 : 0) - s.buz.value) * 0.1;
  ucCizdir();
}
/* 3B noktayı ekran pikseline çevirir */
function ucP(x, y, z) {
  const v = UCH.p.set(x, y, z).project(uc.cam);
  return [(v.x / 2 + 0.5) * W, (0.5 - v.y / 2) * H];
}
