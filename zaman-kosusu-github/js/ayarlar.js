/* ---------- kayıt ---------- */
const DEF = { start: 60, hit: 15, speed: 100, drain: 100 },
  KEY = 'zaman-kosusu';
const NEW = () => ({
  cr: 0,
  best: 0,
  own: [0],
  who: 0,
  tut: 1,
  snd: 1,
  cfg: { ...DEF },
  chip: 0,
  sh: 2,
  cap: 1,
  fz: 1,
  tk: 0,
  noads: 0,
  trail: 0,
  up: { m: 1, k: 1 },
  ts: { g: 0, p: [0, 0, 0] },
  day0: 0,
  off: 0,
  cl: [],
  wd: -1,
  tr0: 0,
  trs: 0,
  runs: [],
  n: 0,
  use: 0,
  ads: 0,
  pk: [],
});
let sv = NEW();
try {
  const o = JSON.parse(localStorage.getItem(KEY) || '{}');
  sv = { ...sv, ...o, cfg: { ...DEF, ...o.cfg } };
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(sv));
  } catch (e) {}
};
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) + sv.off;
if (!sv.day0) sv.day0 = today();
if (!sv.tr0) sv.tr0 = Date.now();
const mul = () => Math.min(30, 1 + sv.ts.g);
