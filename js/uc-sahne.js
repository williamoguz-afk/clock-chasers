/* ---------- 3B sahne: motor, gökyüzü, şehir, ıslak yol, renk ve ışık efektleri ----------
   Oyun kuralları burada değil. Bu dosya yalnızca S, S.o ve pal bilgisini 3B olarak çizer.
   uc.ok false ise oyun eski 2B çizimle devam eder. */
const uc = { ok: false, kal: 2, t: 0 };
const ucRnd = (() => {
  let s = 11;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
})();
/* ortam renkleri: üst gök, ufuk, sis, pencere 1, pencere 2, neon, güneş ışığı, dolgu ışığı */
const UCB = [
  [0x04071c, 0x4b2f86, 0x17163c, 0xffb066, 0x63d8ff, 0x3df2ff, 0xb98cff, 0x86b4ff],
  [0x12030b, 0xa8202f, 0x330a18, 0xff7a55, 0xffb39a, 0xff3049, 0xff6a4d, 0xff9aa6],
  [0x1c0f1e, 0xd97e3c, 0x553024, 0xffd28a, 0xfff0c4, 0xffb52e, 0xffc070, 0xffd9b0],
  [0x060218, 0x5a26c8, 0x180b3c, 0x5dfcff, 0xff62dc, 0xff4de1, 0xb48cff, 0x74f0ff],
];
const ucGurultu = `float uh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float un(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(uh(i),uh(i+vec2(1,0)),f.x),mix(uh(i+vec2(0,1)),uh(i+1.),f.x),f.y);}`;
const ucMod = (a, b) => ((a % b) + b) % b;

function ucKur() {
  const T = T3,
    rn = ucRnd;
  try {
    uc.R = new T.WebGLRenderer({ canvas: $('c3'), antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    return;
  }
  const R = uc.R;
  R.toneMapping = T.ACESFilmicToneMapping;
  R.toneMappingExposure = 1;
  const sc = (uc.S = new T.Scene());
  uc.cam = new T.PerspectiveCamera(60, 1, 0.1, 700);
  uc.cam.layers.enable(1); /* 1. katman yansımada görünmez */
  uc.renk = UCB[0].map((c) => new T.Color(c));
  uc.renkler = UCB.map((b) => b.map((c) => new T.Color(c)));
  sc.fog = new T.FogExp2(uc.renk[2], 0.0115);

  /* çevre ışığı: metal ve camda parlayan yansımalar */
  {
    const e = new T.Scene(),
      kutu = (x, y, z, w, h, d, c, k) => {
        const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k) }));
        m.position.set(x, y, z);
        e.add(m);
      };
    const g = new T.Mesh(new T.SphereGeometry(60, 16, 12), new T.MeshBasicMaterial({ color: 0x1c1a44, side: T.BackSide }));
    e.add(g);
    kutu(0, 14, -30, 30, 14, 1, 0xff9a6a, 3);
    kutu(-22, 6, 0, 1, 10, 40, 0x46d9ff, 3.2);
    kutu(22, 6, 0, 1, 10, 40, 0xff5fb8, 2.6);
    kutu(0, 26, 8, 14, 1, 26, 0xdfe8ff, 5);
    kutu(0, 5, 30, 26, 5, 1, 0x7f9cff, 2);
    kutu(0, -14, 0, 60, 1, 60, 0x0b0a1c, 1);
    const p = new T.PMREMGenerator(R);
    sc.environment = p.fromScene(e, 0.03).texture;
    sc.environmentIntensity = 0.6;
  }
  uc.hemi = new T.HemisphereLight(0x9a96ff, 0x1c1030, 0.9);
  uc.gun = new T.DirectionalLight(0xffffff, 1.35);
  uc.gun.position.set(-5, 13, -18);
  uc.dol = new T.DirectionalLight(0xffffff, 1.55);
  uc.dol.position.set(6, 9, 12);
  sc.add(uc.hemi, uc.gun, uc.dol);

  /* gökyüzü: atmosfer saçılımı, bulut, yıldız */
  uc.gok = new T.Mesh(
    new T.SphereGeometry(480, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { t: { value: 0 }, a: { value: uc.renk[0] }, b: { value: uc.renk[1] }, s: { value: uc.renk[2] }, g: { value: uc.renk[6] } },
      vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 p;uniform float t;uniform vec3 a,b,s,g;${ucGurultu}
      void main(){vec3 q=normalize(p);float y=max(q.y,0.);
        vec3 c=mix(b,mix(b,a,.62),smoothstep(0.,.2,y));c=mix(c,a,smoothstep(.12,.6,y));c=mix(c,s,exp(-y*16.)*.55);
        float gu=max(dot(q,normalize(vec3(0.,.17,-1.))),0.);c+=g*(pow(gu,10.)*.2+pow(gu,60.)*.25);
        vec2 u=q.xz/(y+.12);float bl=un(u*1.5+t*.012)*.55+un(u*3.7-t*.02)*.3+un(u*9.)*.15;bl=smoothstep(.5,.85,bl)*smoothstep(.02,.2,y)*(1.-smoothstep(.45,.9,y));
        c=mix(c,b*.75+g*.18,bl*.42);
        vec2 k=floor(q.xy*330.);float yz=step(.9982,uh(k))*smoothstep(.22,.5,y);c+=yz*(.55+.45*sin(t*2.+uh(k.yx)*40.));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }),
  );
  uc.gok.renderOrder = -10;
  sc.add(uc.gok);

  /* dev saat: kalan süreyi gösterir */
  {
    const c = document.createElement('canvas');
    c.width = c.height = 1024;
    const q = c.getContext('2d');
    q.translate(512, 512);
    const r = q.createRadialGradient(0, -60, 30, 0, 0, 505);
    r.addColorStop(0, '#ffffff');
    r.addColorStop(0.75, '#e9e2ee');
    r.addColorStop(1, '#a99cc4');
    q.fillStyle = r;
    q.beginPath();
    q.arc(0, 0, 505, 0, 7);
    q.fill();
    q.lineWidth = 20;
    q.strokeStyle = '#4a3d6a';
    q.beginPath();
    q.arc(0, 0, 494, 0, 7);
    q.stroke();
    q.lineWidth = 5;
    q.beginPath();
    q.arc(0, 0, 330, 0, 7);
    q.stroke();
    for (let i = 0; i < 60; i++) {
      q.save();
      q.rotate((i * Math.PI) / 30);
      q.fillStyle = '#2a2145';
      const b = i % 5 == 0;
      q.fillRect(b ? -11 : -3, -462, b ? 22 : 6, b ? 88 : 30);
      q.restore();
    }
    const m = new T.CanvasTexture(c);
    m.anisotropy = 8;
    const s = (uc.saat = new T.Group());
    s.position.set(0, 33, -300);
    s.scale.setScalar(1.35);
    uc.saatM = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { m: { value: m }, k: { value: new T.Color(1, 1, 1) }, s: { value: uc.renk[1] } },
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform sampler2D m;uniform vec3 k,s;void main(){vec4 c=texture2D(m,u);float h=smoothstep(.62,.0,u.y);vec3 r=c.rgb*c.rgb*k;gl_FragColor=vec4(mix(r,s,.16+h*.6),smoothstep(.5,.494,distance(u,vec2(.5))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
    });
    const yuz = new T.Mesh(new T.PlaneGeometry(82, 82), uc.saatM);
    s.add(yuz);
    const hal = new T.Mesh(
      new T.PlaneGeometry(190, 190),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: { k: { value: uc.renk[6] } },
        vertexShader: 'varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'varying vec2 u;uniform vec3 k;void main(){float d=length(u);gl_FragColor=vec4(k,pow(max(0.,1.-d*2.),2.4)*.34);}',
      }),
    );
    hal.position.z = -2;
    s.add(hal);
    const ib = (w, l, c) => {
      const h = new T.Mesh(new T.BoxGeometry(w, l, 0.2), new T.MeshBasicMaterial({ color: c, fog: false }));
      h.geometry.translate(0, l / 2 - 3, 0);
      h.position.z = 1;
      s.add(h);
      return h;
    };
    uc.ak = ib(2.4, 21, 0x231a3c);
    uc.yk = ib(1.6, 32, 0x231a3c);
    uc.sn = ib(0.8, 37, 0xff2f45);
    sc.add(s);
  }

  ucYol();
  ucSehir(rn);
  ucKarakterKur();
  ucNesneKur();

  /* son işlem: yarım çözünürlükte ışıma, sonra tek geçişte ton ve renk ayarı */
  const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 2 });
  uc.C = new T.EffectComposer(R, rt);
  uc.C.addPass(new T.RenderPass(sc, uc.cam));
  uc.bloom = new T.UnrealBloomPass(new T.Vector2(128, 128), 0.36, 0.5, 1);
  const bb = uc.bloom.setSize.bind(uc.bloom);
  uc.bloom.setSize = (w, h) => bb(w / 2, h / 2);
  uc.C.addPass(uc.bloom);
  uc.son = new T.ShaderPass({
    name: 'renk',
    uniforms: { tDiffuse: { value: null }, neon: { value: uc.renk[5] }, h: { value: 0 }, z: { value: 0 }, t: { value: 0 }, buz: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform vec3 neon;uniform float h,z,t,buz;
    void main(){vec2 k=u-.5;float r=dot(k,k);vec2 o=k*r*(.006+h*.05+z*.016);
      vec4 m=texture2D(tDiffuse,u);gl_FragColor=vec4(texture2D(tDiffuse,u+o).r,m.g,texture2D(tDiffuse,u-o).b,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 c=gl_FragColor.rgb;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.14);
      c=mix(c,c*c*(3.-2.*c),.42);c+=mix(vec3(.012,.0,.045),neon*.05,.5)*(1.-l);
      c=mix(c,vec3(l*.8,l*1.02,l*1.25)+vec3(0.,.03,.07),buz*.55);c*=1.-r*.72;gl_FragColor=vec4(c,1.);}`,
  });
  uc.C.addPass(uc.son);
  uc.ok = true;
  /* yazı tipi sonradan inerse yazılı yüzeyler yeniden çizilir */
  document.fonts &&
    document.fonts.load(`700 40px ${FN}`, 'ĞAğ0').then(() => {
      uc.panoYaz.forEach((f) => f());
      for (const k in UCH.yap)
        if (UCH[k]) {
          UCH[k].l.forEach((g) => sc.remove(g));
          delete UCH[k];
        }
      ucIsit();
      uc.rek.userData.m = 0;
    });
}

/* kalite basamakları: 0 en güzel, 4 en hızlı. Oyun yavaşlarsa kendisi bir basamak iner */
const UCK = [
  { r: 2, isima: 1, yan: [512, 1024], her: 1 },
  { r: 1.5, isima: 1, yan: [384, 768], her: 1 },
  { r: 1.25, isima: 1, yan: [256, 512], her: 2 },
  { r: 1.1, isima: 0, yan: [256, 512], her: 2 },
  { r: 0.9, isima: 0, yan: null, her: 0 },
];
/* kare süresini izler. Uzun süre yavaşsa kaliteyi bir basamak indirir, akıcı giderse sonraki koşuda geri çıkarır.
   Anlık takılmalar, arka plandaki sekme ve menü geçişleri sayılmaz */
const ucOl = { l: [], kotu: 0, iyi: 0, bek: 90, tavan: 0 };
function ucOlc(ms) {
  if (!uc.ok || !uc.hazir || mode != 'run' || ms > 120 || document.hidden || !document.hasFocus()) {
    ucOl.l.length = 0;
    ucOl.bek = Math.max(ucOl.bek, 30);
    return;
  }
  if (ucOl.bek > 0) return void ucOl.bek--;
  ucOl.l.push(ms);
  if (ucOl.l.length < 60) return;
  const o = ucOl.l.sort((a, b) => a - b)[36];
  ucOl.l.length = 0;
  if (o > 20) {
    ucOl.iyi = 0;
    if (++ucOl.kotu < 2 || uc.kad >= UCK.length - 1) return;
    ucOl.kotu = 0;
    /* bu basamak bu cihaza ağır: bu oturumda tekrar denenmez */
    ucOl.tavan = Math.max(ucOl.tavan, uc.kad + 1);
    ucKad(Math.min(UCK.length - 1, uc.kad + (o > 32 ? 2 : 1)));
  } else {
    ucOl.kotu = 0;
    ucOl.iyi++;
  }
}
function ucKad(k) {
  uc.kad = sv.kd = k;
  save();
  ucBoyut();
  ucOl.bek = 60;
}
/* koşu başında: son koşu akıcıydıysa bir basamak daha güzelini dene */
function ucYukselt() {
  if (!uc.ok) return;
  const en = Math.max(ucOl.tavan, ucTaban());
  if (ucOl.iyi >= 8 && uc.kad > en) {
    ucOl.iyi = 0;
    ucKad(uc.kad - 1);
  }
}
const ucTaban = () => (sv.gfx == 1 ? 3 : matchMedia('(pointer:coarse)').matches ? 1 : 0);

/* ilk koşuda takılma olmasın: bütün modeller açılışta bir kez çizilip hazırlanır */
const UCS = { low: 9, high: 9, red: 11, green: 5, tax: 3, q: 4, dis: 4, sar: 4, mag: 2, cuk: 1 };
function ucIsit() {
  uc.hazir = false;
  const bitir = () => {
    const g = [uc.avci, uc.tun, uc.kalkan, uc.aura, uc.manyet, uc.rek, uc.iz, uc.hc, uc.toz, uc.yagmur, ...uc.hed];
    g.forEach((m) => (m.visible = true));
    for (const k in UCH.yap) UCH[k].l.forEach((m) => ((m.visible = true), m.position.set(0, 0, -20)));
    const ay = [];
    uc.S.traverse((m) => {
      if (m.frustumCulled || !m.visible) ay.push([m, m.visible, m.frustumCulled]);
      m.frustumCulled = false;
      if (!m.isLight) m.visible = true;
    });
    ucCizdir();
    ay.forEach(([m, v, f]) => ((m.visible = v), (m.frustumCulled = f)));
    g.forEach((m) => (m.visible = false));
    uc.hazir = true;
    const y = $('yuk');
    if (y) y.remove();
  };
  for (const k in UCH.yap) for (let i = 0; i < (UCS[k] || 1); i++) ucAl(k).visible = false;
  const R = uc.R,
    h = R.getRenderTarget();
  R.setRenderTarget(UCK[uc.kad].isima ? uc.C.readBuffer : null);
  const s = R.compileAsync ? R.compileAsync(uc.S, uc.cam) : Promise.resolve();
  R.setRenderTarget(h);
  Promise.race([s, new Promise((f) => setTimeout(f, 6000))]).then(bitir, bitir);
}
function ucCizdir() {
  if (UCK[uc.kad].isima) uc.C.render();
  else uc.R.render(uc.S, uc.cam);
}

/* ıslak yol: düzlemsel yansıma, su birikintisi, asfalt dokusu */
function ucYol() {
  const T = T3;
  uc.yol = new T.Reflector(new T.PlaneGeometry(LW * 3 + 0.7, 460), {
    textureWidth: 512,
    textureHeight: 1024,
    clipBias: 0.002,
    multisample: 0,
    shader: {
      name: 'yol',
      uniforms: {
        color: { value: null },
        tDiffuse: { value: null },
        textureMatrix: { value: null },
        z: { value: 0 },
        s: { value: null },
        neon: { value: null },
        ufuk: { value: null },
        gu: { value: null },
        ya: { value: 1 },
      },
      vertexShader: `uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;varying float d;
      void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}`,
      fragmentShader: `uniform sampler2D tDiffuse;uniform float z,ya;uniform vec3 s,neon,ufuk,gu;varying vec4 u;varying vec3 w;varying float d;${ucGurultu}
      void main(){
        vec2 q=vec2(w.x,w.z-z);
        float bir=un(q*vec2(.5,.16)+3.)*.65+un(q*vec2(1.3,.5))*.35;float su=smoothstep(.47,.62,bir);
        float ince=un(q*37.),orta=un(q*6.);float yakin=1.-smoothstep(5.,17.,d);
        vec2 eg=(vec2(un(q*13.),un(q*13.+7.))-.5)*(1.-smoothstep(12.,45.,d));
        vec2 k=eg*mix(.013,.003,su)+(vec2(un(q*1.7),un(q*1.7+5.))-.5)*.006;
        vec2 b=u.xy/u.w+k;float yay=mix(.02,.003,su)*(1.+orta*.6);
        vec3 r=vec3(0.);
        if(ya>.5){r=texture2D(tDiffuse,b).rgb*.4+texture2D(tDiffuse,b+vec2(.0015,yay*1.6)).rgb*.34+texture2D(tDiffuse,b+vec2(-.0015,yay*3.8)).rgb*.26;}else r=ufuk*.5+neon*.06;
        vec3 bak=normalize(cameraPosition-w);float fr=pow(1.-max(bak.y,0.),3.);
        vec3 as=vec3(.036,.038,.052)*(.62+orta*.45+(ince-.5)*.6*yakin*(1.-su));as*=mix(1.,.45,su);
        vec3 c=as+ufuk*.035*fr+r*mix(.16,.62,su)*(.3+fr*.8);
        vec3 yan=normalize(vec3(eg.x*.22,1.,eg.y*.22));vec3 yr=normalize(bak+normalize(vec3(0.,.2,-1.)));c+=gu*pow(max(dot(yan,yr),0.),mix(26.,220.,su))*mix(.05,.5,su);
        float as1=.65+.35*step(.22,un(q*vec2(9.,5.)));
        float ser=abs(abs(w.x)-1.025);float cz=smoothstep(.06,.045,ser)*step(.42,fract(q.y/6.))*as1;c=mix(c,vec3(.62,.66,.78)*(.5+fr*.4)+neon*.22,cz*.85);
        float kn=abs(abs(w.x)-3.2);c+=neon*(smoothstep(.055,.03,kn)*2.1+exp(-kn*5.)*.12);
        float izg=smoothstep(.5,.44,abs(fract(q.y/18.)-.5)*18.-8.4+.44);c*=1.-izg*.0;
        c=mix(c,s,1.-exp(-d*d*.000115));gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    },
  });
  const m = uc.yol.material.uniforms;
  m.s.value = uc.renk[2];
  m.neon.value = uc.renk[5];
  m.ufuk.value = uc.renk[1];
  m.gu.value = uc.renk[6];
  uc.yol.rotation.x = -Math.PI / 2;
  uc.yol.position.z = -200;
  uc.S.add(uc.yol);
  const yk = uc.yol.onBeforeRender;
  let ks = 0;
  uc.yol.onBeforeRender = (...a) => {
    const k = UCK[uc.kad];
    if (k.her && ks++ % k.her == 0) yk.apply(uc.yol, a);
  };
}

/* yordamsal ve parçalı şehir */
function ucSehir(rn) {
  const T = T3,
    sc = (uc.sehir = new T.Group()),
    M = new T.Matrix4(),
    Q = new T.Quaternion(),
    say = (uc.say = []);
  /* kayan parça: her karede yalnızca z değişir, sonuna gelen parça başa döner */
  const seri = (geo, mat, list, L, renk, kat) => {
    const m = new T.InstancedMesh(geo, mat, list.length);
    list.forEach((b, i) => {
      M.compose(new T.Vector3(b[0], b[1], 0), Q.setFromEuler(new T.Euler(0, b[6] || 0, 0)), new T.Vector3(b[3], b[4], b[5]));
      m.setMatrixAt(i, M);
      if (renk) m.setColorAt(i, renk(b, i));
    });
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.frustumCulled = false;
    if (kat) m.layers.set(kat);
    sc.add(m);
    say.push({ m, z: list.map((b) => b[2]), L });
    return m;
  };
  const kutu = new T.BoxGeometry(1, 1, 1);
  kutu.translate(0, 0.5, 0);

  /* cephe malzemesi: pencereler, kat çizgileri, cam yansıması gölgelendiricide üretilir */
  const cephe = new T.MeshStandardMaterial({ roughness: 0.6, metalness: 0.35, envMapIntensity: 1.1 });
  cephe.onBeforeCompile = (s) => {
    s.uniforms.w1 = { value: uc.renk[3] };
    s.uniforms.w2 = { value: uc.renk[4] };
    s.uniforms.nn = { value: uc.renk[5] };
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vK;varying vec3 vM;varying float vI;varying vec3 vB;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vB=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vK=position*vB;vM=normal;vI=float(gl_InstanceID);`,
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vK;varying vec3 vM;varying float vI;varying vec3 vB;uniform vec3 w1,w2,nn;float pK,pC,pL;vec3 pR;${ucGurultu}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
{vec2 q=abs(vM.x)>.5?vec2(vK.z,vK.y):vec2(vK.x,vK.y);float tip=uh(vec2(vI,1.7));
        /* yola bakan yüz çok yandan görünür: pencereler orada geniş bant olur */
        float yn=step(.5,abs(vM.x));vec2 bo=tip<.33?vec2(mix(1.7,5.2,yn),2.1):tip<.66?vec2(mix(2.6,7.,yn),1.8):vec2(mix(1.25,3.6,yn),2.9);vec2 c=q/bo,f=fract(c),i=floor(c);
        vec2 aa=fwidth(c);vec2 kn=vec2(mix(.11,.05,yn),.15);
        vec2 ke=smoothstep(kn-aa,kn+aa,f)*smoothstep(kn-aa,kn+aa,1.-f);
        /* uzakta ve çok yandan bakınca tek tek pencere yerine katın ortalaması: titreme ve çizgi olmaz */
        float ux=smoothstep(.22,.7,aa.x),uy=smoothstep(.3,.9,aa.y);
        pC=mix(ke.x,.78,ux)*mix(ke.y,.74,uy)*step(abs(vM.y),.5)*step(.7,q.y);
        float kat=uh(vec2(i.y,vI*3.1)),a=uh(i+vI*7.3),blok=uh(vec2(floor(c.x/3.),i.y)+vI);
        float tek=step(.66,a)*(.55+.45*uh(i+3.))+step(.86,kat)*.5;
        float ort=smoothstep(.35,1.,kat)*.62;
        pL=mix(min(tek,1.),ort,ux);pL=mix(pL,.3,uy);
        /* perde, oda ışığı */
        float pr=mix(1.,.5+.5*step(uh(i+9.)*.8,1.-f.y),1.-ux);pL*=mix((.55+.55*(1.-f.y))*pr,.62,max(ux,uy));
        pR=mix(w1,w2,step(.72,uh(vec2(i.y,vI+4.))));pR=mix(pR,nn,step(.95,blok)*.8);
        diffuseColor.rgb*=mix(1.,.3,pC);diffuseColor.rgb*=.86+.28*un(q*vec2(.35,.12)+vI);
        /* kat silmesi ve dikey sütunlar */
                diffuseColor.rgb*=1.+.5*step(.94,fract(c.y/5.))*(1.-uy);
        diffuseColor.rgb*=.5+.5*smoothstep(0.,6.,vK.y);
        /* zemin kat: ışıklı dükkân vitrinleri */
        if(vB.y<5.&&abs(vM.y)<.5){vec2 d=vec2(q.x/mix(3.1,5.2,yn)+.5,q.y),e=vec2(fract(d.x),d.y),j=vec2(floor(d.x),vI);float ax=fwidth(d.x);
          float cam=smoothstep(.07-ax,.07+ax,e.x)*smoothstep(.07-ax,.07+ax,1.-e.x)*smoothstep(.35,.42,e.y)*smoothstep(2.6,2.5,e.y);
          cam=mix(cam,.8*smoothstep(.35,.42,e.y)*smoothstep(2.6,2.5,e.y),smoothstep(.3,.8,ax));
          float te=smoothstep(2.68,2.74,e.y)*smoothstep(3.25,3.19,e.y);float ac=step(.3,uh(j+2.));vec3 rn=uh(j)<.4?w1:uh(j)<.7?nn:w2;
          float raf=.6+.4*step(.45,un(vec2(q.x*mix(5.,1.6,yn),floor(q.y*2.6)*3.+vI)));
          pC=max(cam,0.);pL=cam*ac*raf*(.55+.45*smoothstep(.4,2.5,e.y))*1.15;pR=mix(w1,rn,.35);
          pL+=te*ac*.95;pC=max(pC,te);pR=mix(pR,rn,te);diffuseColor.rgb*=1.3;}}`,
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.12,pC);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,.85,pC);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=pR*pC*pL*.85;');
  };
  const neonM = (uc.neonM = new T.MeshBasicMaterial({ color: 0xffffff }));
  const govde = [],
    neon = [],
    cati = [],
    L = 252;
  for (let i = 0; i < 42; i++) {
    const s = i % 2 ? 1 : -1,
      z = -Math.floor(i / 2) * 12 - rn() * 1.5,
      w = 8 + rn() * 4,
      d = 9.5 + rn() * 1.5,
      h = 12 + rn() * 20,
      x = s * (7.6 + w / 2 + rn() * 1.2),
      ren = [0.6 + rn() * 0.14, 0.28, 0.16 + rn() * 0.12];
    const ek = (xx, y, zz, a, b, c) => govde.push([xx, y, zz, a, b, c, 0, ren]);
    ek(x, 0, z, w + 1.1, 3.6 + rn(), d + 0.7);
    ek(x, 3.4, z, w, h, d);
    if (rn() < 0.7) ek(x + s * 0.6, h + 3.4, z, w * 0.72, 5 + rn() * 9, d * 0.72);
    if (rn() < 0.5) ek(x + s * 1, h + 9, z + 1, w * 0.4, 6 + rn() * 8, d * 0.4);
    const iy = x - (s * w) / 2;
    if (rn() < 0.62) neon.push([iy - s * 0.06, 4.5, z + (rn() < 0.5 ? 1 : -1) * d * 0.47, 0.12, h * (0.55 + rn() * 0.4), 0.12, 0, rn()]);
    if (rn() < 0.55) neon.push([iy - s * 0.62, 3.5 + rn() * 0.4, z, 0.1, 0.12, d + 0.7, 0, rn()]);
    if (rn() < 0.4) neon.push([iy - s * 0.06, h + 3.1, z, 0.14, 0.16, d, 0, rn()]);
    cati.push([x, h + 3.4 + (rn() < 0.5 ? 8 : 0), z - 2, 0.16, 7 + rn() * 6, 0.16]);
    cati.push([x + s * 2, h + 3.4, z + 2.5, 2.2, 1.4, 2.6]);
  }
  for (let i = 0; i < 40; i++) {
    const s = i % 2 ? 1 : -1,
      w = 11 + rn() * 9;
    govde.push([s * (27 + w / 2 + rn() * 16), 0, -Math.floor(i / 2) * 12.6, w, 26 + rn() * 44, w, 0, [0.6 + rn() * 0.12, 0.3, 0.1]]);
  }
  const col = new T.Color();
  seri(kutu, cephe, govde, L, (b) => col.setHSL(b[7][0], b[7][1], b[7][2]).clone());
  uc.nr = neon.map((b) => b[7]);
  uc.neon = seri(kutu, neonM, neon, L, () => new T.Color(1, 1, 1));
  const metal = (uc.metal = new T.MeshStandardMaterial({ color: 0x34365c, roughness: 0.32, metalness: 0.85 }));
  seri(kutu, metal, cati, L, null, 1);
  uc.uyari = new T.MeshBasicMaterial({ color: 0xff2030 });
  seri(new T.SphereGeometry(0.16, 8, 6), uc.uyari, cati.filter((b) => b[3] < 0.2).map((b) => [b[0], b[1] + b[4], b[2], 1, 1, 1]), L, null, 1);

  /* kaldırım, bordür, korkuluk */
  const kal = new T.MeshStandardMaterial({ color: 0x2a2c48, roughness: 0.42, metalness: 0.25 });
  kal.onBeforeCompile = (s) => {
    s.uniforms.z = uc.yol.material.uniforms.z;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vW;uniform float z;${ucGurultu}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n{vec2 q=vec2(vW.x,vW.z-z);vec2 f=abs(fract(q/vec2(1.15,1.6))-.5);float d=max(f.x,f.y);diffuseColor.rgb*=mix(1.,.42,smoothstep(.47,.49,d))*(.7+.45*uh(floor(q/vec2(1.15,1.6)))+.2*un(q*14.));}')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n{vec2 q=vec2(vW.x,vW.z-z);roughnessFactor=mix(.6,.3,smoothstep(.3,.8,un(q*vec2(.7,.3))*.7+un(q*2.3)*.3));}');
  };
  for (const s of [-1, 1]) {
    const m = new T.Mesh(new T.BoxGeometry(4.6, 0.3, 460), kal);
    m.position.set(s * 5.75, 0.02, -200);
    m.layers.set(1);
    sc.add(m);
  }

  /* sokak lambası */
  {
    const g = ucBir([
      [new T.CylinderGeometry(0.06, 0.1, 5, 8), 0, 2.5, 0],
      [new T.BoxGeometry(1.5, 0.08, 0.14), 0.7, 4.95, 0],
      [new T.CylinderGeometry(0.2, 0.24, 0.35, 10), 0, 0.17, 0],
    ]);
    const y = [],
      l = [];
    for (let i = 0; i < 22; i++) {
      const s = i % 2 ? 1 : -1,
        z = -Math.floor(i / 2) * 22 - 6;
      y.push([s * 4.25, 0.15, z, 1, 1, 1, s > 0 ? Math.PI : 0]);
      l.push([s * 3.35, 5, z, 1, 1, 1]);
    }
    seri(g, metal, y, 242);
    uc.lamba = new T.MeshBasicMaterial({ color: 0xffffff });
    seri(new T.BoxGeometry(0.95, 0.05, 0.2), uc.lamba, l, 242);
  }

  /* bitkiler: rüzgârda sallanan palmiyeler (tepe noktası canlandırması) */
  {
    const p = [],
      n = 15;
    for (let i = 0; i < 6; i++) {
      const c = new T.CylinderGeometry(0.085 - i * 0.006, 0.1 - i * 0.006, 0.62, 7);
      p.push([c, 0.02 * i * i, 0.3 + i * 0.6, 0]);
    }
    const yap = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283,
        v = [],
        ix = [],
        u = 1.35 + (i % 3) * 0.3,
        kat = i % 3;
      for (let j = 0; j <= 7; j++) {
        const t = j / 7,
          r = t * u,
          y = (0.3 + kat * 0.28) * Math.sin(t * 2.2) - t * t * (0.95 - kat * 0.2),
          w = 0.34 * Math.sin(Math.min(1, t * 1.25 + 0.12) * Math.PI) + 0.012;
        for (const k of [-1, 0, 1]) v.push(Math.cos(a) * r - Math.sin(a) * w * k + 0.5, 3.72 + y - Math.abs(k) * (0.13 + (j % 2) * 0.05), Math.sin(a) * r + Math.cos(a) * w * k);
        if (j < 7) for (const k of [0, 1]) { const q = j * 3 + k; ix.push(q, q + 1, q + 3, q + 1, q + 4, q + 3); }
      }
      const b = new T.BufferGeometry();
      b.setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3));
      b.setIndex(ix);
      b.computeVertexNormals();
      yap.push([b, 0, 0, 0]);
    }
    /* saksıda yuvarlak çalı */
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4,
        q = i ? 0.3 : 0;
      yap.push([new T.IcosahedronGeometry(0.25 + (i % 3) * 0.05, 1), Math.cos(a) * q, 0.52 + (i % 2) * 0.14, Math.sin(a) * q]);
    }
    const sal = (m) => {
      m.onBeforeCompile = (s) => {
        s.uniforms.t = uc.gok.material.uniforms.t;
        s.vertexShader = s.vertexShader
          .replace('#include <common>', '#include <common>\nuniform float t;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\n{float k=transformed.y*transformed.y*.018,f=float(gl_InstanceID)*1.7;transformed.x+=sin(t*1.3+f)*k*.7;transformed.z+=cos(t*1.7+f+transformed.x*1.4)*k*.5;transformed.y+=sin(t*3.1+f+transformed.x*3.)*.05*step(3.,transformed.y);}');
      };
      return m;
    };
    const y = [],
      sk = [];
    for (let i = 0; i < 18; i++) {
      const s = i % 2 ? 1 : -1,
        z = -Math.floor(i / 2) * 26 - 17,
        b = 0.95 + rn() * 0.35;
      y.push([s * 5.5, 0.55, z, b, b, b, rn() * 6]);
      sk.push([s * 5.5, 0.1, z, 1, 1, 1]);
    }
    seri(ucBir(p), sal(new T.MeshStandardMaterial({ color: 0x6b4a3c, roughness: 0.85 })), y, 234, null, 1);
    seri(ucBir(yap), sal(new T.MeshStandardMaterial({ color: 0x27b87a, emissive: 0x0a5a3c, roughness: 0.45, side: T.DoubleSide })), y, 234);
    seri(new T.CylinderGeometry(0.62, 0.48, 0.7, 6), new T.MeshStandardMaterial({ color: 0x3a3c66, roughness: 0.3, metalness: 0.7 }), sk, 234, null, 1);
    seri(new T.TorusGeometry(0.6, 0.035, 6, 6).rotateX(Math.PI / 2).rotateY(Math.PI / 6), neonM, sk.map((b) => [b[0], 0.46, b[2], 1, 1, 1]), 234, null, 1);
  }

  /* kemerler */
  {
    const k = [],
      l = 240;
    for (let i = 0; i < 5; i++) k.push([0, 0, -i * 48 - 30, 1, 1, 1]);
    const ayak = [-1, 1].flatMap((s) => [
      [new T.RoundedBoxGeometry(0.75, 5.2, 0.9, 2, 0.1), s * 4.55, 2.6, 0],
      [new T.BoxGeometry(1.1, 0.5, 1.25), s * 4.55, 0.3, 0],
      [new T.BoxGeometry(0.95, 0.25, 1.1), s * 4.55, 3.4, 0],
    ]);
    seri(ucBir([...ayak, [new T.TorusGeometry(4.55, 0.42, 8, 36, Math.PI).scale(1, 0.62, 1), 0, 5.1, 0], [new T.BoxGeometry(2.6, 0.9, 0.7), 0, 8, 0]]), metal, k, l);
    uc.kemer = seri(ucBir([[new T.TorusGeometry(4.12, 0.055, 6, 40, Math.PI).scale(1, 0.62, 1), 0, 5.1, 0.3], ...[-1, 1].map((s) => [new T.BoxGeometry(0.07, 4.4, 0.07), s * 4.14, 2.7, 0.3])]), neonM, k, l);
  }

  /* hologram panolar: kayan doku (UV canlandırması) */
  uc.pano = [];
  const pn = ['CLOCK\nCHASERS', 'SÜREN\nDOLUYOR', 'SAAT\nTAMİRİ', 'KRONOS\nBANK', 'ZAMAN\nAL SAT', 'GECE\nMETRO'];
  uc.panoYaz = [];
  pn.forEach((y, i) => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 384;
    const yaz = () => {
    const q = c.getContext('2d');
    q.fillStyle = '#000';
    q.fillRect(0, 0, 256, 384);
    q.strokeStyle = '#fff';
    q.lineWidth = 6;
    q.strokeRect(12, 12, 232, 360);
    q.fillStyle = '#fff';
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    const s = y.split('\n').map(ce);
    s.forEach((r, j) => {
      let p = 74;
      q.font = `700 ${p}px ${FN}`;
      while (q.measureText(r).width > 206) q.font = `700 ${--p}px ${FN}`;
      q.fillText(r, 128, 246 + j * 72);
    });
    q.lineWidth = 9;
    q.beginPath();
    q.arc(128, 116, 66, 0, 7);
    q.stroke();
    q.lineCap = 'round';
    q.beginPath();
    q.moveTo(128, 116);
    q.lineTo(128, 74);
    q.moveTo(128, 116);
    q.lineTo(156, 132);
    q.stroke();
    };
    yaz();
    const dk = new T.CanvasTexture(c);
    uc.panoYaz.push(() => {
      yaz();
      dk.needsUpdate = true;
    });
    const m = new T.Mesh(
      new T.PlaneGeometry(4.4, 6.6),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        blending: T.AdditiveBlending,
        uniforms: { m: { value: dk }, t: uc.gok.material.uniforms.t, k: { value: i % 2 ? uc.renk[5] : uc.renk[4] }, f: { value: i * 3.1 } },
        vertexShader: 'varying vec2 u;varying float d;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}',
        fragmentShader: `varying vec2 u;varying float d;uniform sampler2D m;uniform float t,f;uniform vec3 k;${ucGurultu}
        void main(){vec2 q=u;float g=step(.93,uh(vec2(floor(t*7.),f)));q.x+=g*(uh(vec2(floor(q.y*18.),floor(t*20.)))-.5)*.16;
        float a=texture2D(m,q).r;float s=.72+.28*sin((u.y+t*.09)*230.);float ban=smoothstep(.08,0.,abs(fract(u.y-t*.22+f)-.5));
        float kn=smoothstep(0.,.04,u.x)*smoothstep(0.,.04,1.-u.x);vec3 c=k*(a*1.5*s+.1+ban*.35);gl_FragColor=vec4(c*kn*exp(-d*.011),1.);}`,
      }),
    );
    const s2 = i % 2 ? 1 : -1;
    m.position.set(s2 * 6.6, 7.4 + (i % 3), 0);
    m.rotation.y = -s2 * 0.72;
    m.userData.z = -i * 40 - 22;
    sc.add(m);
    uc.pano.push(m);
  });

  /* uçan araçlar */
  uc.arac = [];
  const go = ucBir([
    [new T.RoundedBoxGeometry(1.5, 0.42, 3.2, 3, 0.18), 0, 0, 0],
    [new T.RoundedBoxGeometry(1.15, 0.4, 1.5, 3, 0.18), 0, 0.32, -0.1],
    [new T.BoxGeometry(2.1, 0.1, 0.9), 0, 0.02, 1.0],
  ]);
  uc.arM = new T.InstancedMesh(go, new T.MeshStandardMaterial({ color: 0x6f79b8, roughness: 0.18, metalness: 0.9 }), 14);
  uc.arI = new T.InstancedMesh(ucBir([[new T.BoxGeometry(1.4, 0.09, 0.06), 0, 0.05, 1.62], [new T.BoxGeometry(1.7, 0.05, 2.4), 0, -0.24, 0]]), new T.MeshBasicMaterial({ color: 0xffffff }), 14);
  for (let i = 0; i < 14; i++) {
    uc.arac.push({ x: (i % 2 ? 1 : -1) * (2.6 + rn() * 4), y: 11.5 + rn() * 11, z: -rn() * 230, v: i % 2 ? 34 + rn() * 18 : -8 - rn() * 16, f: rn() * 6 });
    uc.arI.setColorAt(i, i % 2 ? new T.Color(2.6, 0.4, 0.5) : new T.Color(1.6, 2.1, 2.8));
  }
  uc.S.add(sc);
  uc.arM.frustumCulled = uc.arI.frustumCulled = false;
  sc.add(uc.arM, uc.arI);

  /* yağmur, toz, hız çizgileri */
  const nk = 380,
    y = new Float32Array(nk * 6);
  for (let i = 0; i < nk; i++) {
    const x = (rn() - 0.5) * 24,
      yy = rn() * 15,
      z = -rn() * 42 + 6;
    y.set([x, yy, z, x, yy + 0.5, z - 0.1], i * 6);
  }
  uc.yagmur = new T.LineSegments(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(y, 3)), new T.LineBasicMaterial({ color: 0xb8ccff, transparent: true, opacity: 0.22, depthWrite: false }));
  const tz = new Float32Array(260 * 3);
  for (let i = 0; i < 260; i++) tz.set([(rn() - 0.5) * 22, rn() * 9, -rn() * 60 + 5], i * 3);
  uc.toz = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(tz, 3)), new T.PointsMaterial({ size: 0.07, transparent: true, opacity: 0.75, depthWrite: false, blending: T.AdditiveBlending }));
  const hc = new Float32Array(90 * 6);
  uc.hcv = [...Array(90)].map(() => ({ a: rn() * 6.283, r: 3.4 + rn() * 5, z: -rn() * 60, u: 2 + rn() * 5 }));
  uc.hc = new T.LineSegments(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(hc, 3)), new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending }));
  for (const m of [uc.yagmur, uc.toz, uc.hc]) {
    m.frustumCulled = false;
    m.layers.set(1);
    (m == uc.hc ? uc.S : sc).add(m);
  }
}

/* parça listesini tek geometride birleştirir: [geometri, x, y, z, rx, ry, rz] */
function ucBir(l) {
  return T3.mergeGeometries(
    l.map(([g, x = 0, y = 0, z = 0, a = 0, b = 0, c = 0]) => {
      g = g.index ? g.toNonIndexed() : g.clone();
      for (const k in g.attributes) if (k != 'position' && k != 'normal') g.deleteAttribute(k);
      if (a || b || c) g.applyMatrix4(new T3.Matrix4().makeRotationFromEuler(new T3.Euler(a, b, c)));
      return g.translate(x, y, z);
    }),
  );
}

function ucBoyut() {
  if (!uc.ok) return;
  const k = UCK[uc.kad],
    r = Math.min(devicePixelRatio || 1, k.r);
  uc.R.setPixelRatio(r);
  uc.R.setSize(W, H, false);
  uc.C.setPixelRatio(r);
  uc.C.setSize(W, H);
  if (k.yan) uc.yol.getRenderTarget().setSize(k.yan[0], k.yan[1]);
  uc.yol.material.uniforms.ya.value = k.yan ? 1 : 0;
}

/* şehrin ve havanın her karesi */
function ucSehirKare(dt, D) {
  const T = T3,
    i = Math.floor(D / BL) % 4,
    q = cl(((D % BL) - BL + 110) / 110),
    A = uc.renkler[i],
    B = uc.renkler[(i + 1) % 4],
    t = (uc.t += dt);
  uc.renk.forEach((c, j) => c.copy(A[j]).lerp(B[j], q));
  uc.S.fog.color.copy(uc.renk[2]);
  uc.gun.color.copy(uc.renk[6]);
  uc.dol.color.copy(uc.renk[7]);
  uc.hemi.color.copy(uc.renk[7]).lerp(uc.renk[1], 0.35);
  const ag = (k) => (i == k ? 1 - q : 0) + ((i + 1) % 4 == k ? q : 0);
  uc.gok.material.uniforms.t.value = t % 1000;
  uc.yol.material.uniforms.z.value = D % 3000;
  for (const s of uc.say) {
    const a = s.m.instanceMatrix.array;
    for (let j = 0; j < s.z.length; j++) a[j * 16 + 14] = ucMod(s.z[j] + D + s.L - 16, s.L) - s.L + 16;
    s.m.instanceMatrix.needsUpdate = true;
  }
  uc.neonM.color.copy(uc.renk[5]).multiplyScalar(1.9);
  uc.uyari.color.setRGB(Math.floor(t * 1.4) % 2 ? 3 : 0.25, 0.1, 0.12);
  uc.lamba.color.copy(uc.renk[3]).multiplyScalar(2.2);
  if (!uc.nb || Math.abs(uc.nb - (i + q)) > 0.04) {
    uc.nb = i + q || 0.0001;
    const c = new T.Color();
    uc.nr.forEach((r, j) => uc.neon.setColorAt(j, r < 0.5 ? c.setRGB(1, 1, 1) : c.copy(uc.renk[r < 0.78 ? 4 : 3]).multiplyScalar(1.3)));
    uc.neon.instanceColor.needsUpdate = true;
  }
  for (const m of uc.pano) m.position.z = ucMod(m.userData.z + D + 226, 240) - 226;
  const M = new T.Matrix4();
  uc.arac.forEach((a, j) => {
    a.z += (a.v + (mode == 'run' ? S.v : 0) * 0.6) * dt;
    if (a.z > 25) a.z = -235;
    if (a.z < -240) a.z = 20;
    M.makeRotationY(a.v > 0 ? 0 : Math.PI);
    M.setPosition(a.x, a.y + Math.sin(t * 1.2 + a.f) * 0.3, a.z);
    uc.arM.setMatrixAt(j, M);
    uc.arI.setMatrixAt(j, M);
  });
  uc.arM.instanceMatrix.needsUpdate = uc.arI.instanceMatrix.needsUpdate = true;
  const yg = ag(0) + ag(1) * 0.5;
  uc.yagmur.visible = yg > 0.05;
  uc.yagmur.material.opacity = 0.3 * yg;
  uc.yagmur.position.y = -((t * 19) % 3);
  const tz = ag(2) + ag(3) + ag(1) * 0.7;
  uc.toz.visible = tz > 0.05;
  uc.toz.material.opacity = 0.7 * tz;
  uc.toz.material.color.copy(uc.renk[ag(3) > 0.5 ? 5 : 3]);
  uc.toz.position.set(Math.sin(t * 0.4) * 0.8, Math.sin(t * 0.6) * 0.5, ucMod(D * 0.6, 12));
  /* saat, süre azalınca kızarır */
  const s = mode == 'menu' ? t * 0.6 : S.t,
    az = mode != 'menu' && S.t < 10;
  uc.sn.rotation.z = (-s / 60) * Math.PI * 2;
  uc.yk.rotation.z = -t * 0.02 - 0.6;
  uc.ak.rotation.z = 1.05;
  uc.saatM.uniforms.k.value.lerp(new T.Color(az ? 1.7 : 0.62, az ? 0.1 : 0.6, az ? 0.14 : 0.68), 0.08);
  const h = mode == 'run' ? cl((S.v - 17) / 14) + (S.fv > 0 ? 0.8 : 0) + S.itme * 1.3 : 0;
  uc.hc.visible = h > 0.02 && !calm;
  if (uc.hc.visible) {
    const a = uc.hc.geometry.attributes.position;
    uc.hcv.forEach((c, j) => {
      c.z += S.v * 2.6 * dt;
      if (c.z > 8) c.z = -62;
      const x = Math.cos(c.a) * c.r + S.x * 0.6,
        y = 2.8 + Math.sin(c.a) * c.r * 0.8;
      a.array.set([x, Math.max(0.1, y), c.z, x, Math.max(0.1, y), c.z - c.u], j * 6);
    });
    a.needsUpdate = true;
    uc.hc.material.opacity = Math.min(0.5, h * 0.3);
    uc.hc.material.color.copy(S.fv > 0 ? uc.sari || (uc.sari = new T.Color(0xffd566)) : uc.renk[7]);
  }
}
