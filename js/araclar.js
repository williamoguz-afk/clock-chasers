const $ = (i) => document.getElementById(i),
  cv = $('c'),
  G0 = cv.getContext('2d', { alpha: false });
let g = G0;
const rnd = (a = 1, b = 0) => b + Math.random() * (a - b),
  ri = (n) => Math.floor(Math.random() * n),
  cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v),
  lerp = (a, b, t) => a + (b - a) * t;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
  nf = (n) => Math.floor(n).toLocaleString('tr-TR');
const FN = '"Saira Extra Condensed","Arial Narrow",Impact,sans-serif';
