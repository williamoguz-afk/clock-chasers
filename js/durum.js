/* ---------- durum ---------- */
let S,
  mode = 'menu',
  W = 0,
  H = 0,
  F = 0,
  hz = 0,
  cx = 0,
  cam = 0,
  bx = 0,
  shake = 0,
  T = 0,
  parts = [],
  floats = [],
  rain = [],
  trial = -1,
  trl = [];
const who = () => (trial >= 0 ? trial : sv.who);
function fresh(tut) {
  S = {
    t: sv.cfg.start,
    d: 0,
    v: tut ? 13 : 19,
    lane: 1,
    x: 0,
    y: 0,
    vy: 0,
    sl: 0,
    ph: 0,
    hurt: 0,
    inv: 0,
    sh: 0,
    mg: 0,
    fz: 0,
    fv: 0,
    sk: 0,
    gk: 0,
    cr: 0,
    o: [],
    nz: tut ? 150 : 38,
    cz: tut ? 150 : 14,
    cl: 1,
    cn: 0,
    last: '',
    tut,
    ogr: tut,
    hk: 1,
    itme: 0,
    pan: -99,
    gec: [],
    fis: [],
    step: 0,
    rev: 0,
    rc: 0,
    hd: tut ? 3.2 : 4.2,
    near: 3,
    slow: 1,
    buf: 0,
    b: 0,
    rec: sv.best > 60 ? sv.best : 0,
    rd: 0,
    hs: 1.7,
    tot: 0,
    dbl: 0,
    hits: 0,
    since: 0,
    catch: 0,
    wt: 0,
    nw: rnd(420, 540),
    nc: rnd(2600, 3400),
    nm: rnd(260, 420),
    clean: 0,
    seri: 0,
    pt: 0,
    sn: 0,
    adil: adil(),
    kay: 0,
    mul: mul() * (CH[who()].iap ? OZEL : 1),
  };
  if (tut) {
    for (let i = 0; i < 5; i++) add('sh', 2, 16 + i * 2.4);
    for (let i = 0; i < 5; i++) add('sh', 0, 32 + i * 2.4);
    for (let l = 0; l < 3; l++) {
      add('low', l, 64);
      add('high', l, 94);
    }
    add('green', 0, 126);
    add('red', 1, 126);
    add('red', 2, 126);
  }
  parts = [];
  floats = [];
  trl = [];
}
const lx = (l) => (l - 1) * LW;
function add(k, l, z, e) {
  const o = { k, l, x: lx(l), y: 0.9, z, r: rnd(6), ...e };
  S.o.push(o);
  return o;
}
