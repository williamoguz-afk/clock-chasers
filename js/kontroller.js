/* ---------- giriş ---------- */
let pt = null,
  tap = 0,
  yut = 0;
addEventListener('pointerdown', (e) => {
  /* kaydırma alttaki güç düğmelerinin üstünden de başlayabilir */
  yut = 0;
  const b = e.target.closest && e.target.closest('button');
  if (mode == 'run' && (!b || b.closest('#pw'))) pt = { id: e.pointerId, x: e.clientX, y: e.clientY, b };
});
addEventListener(
  'click',
  (e) => {
    if (!yut || !e.target.closest('#pw')) return;
    yut = 0;
    e.stopPropagation();
    e.preventDefault();
  },
  true,
);
addEventListener('pointermove', (e) => {
  if (!pt || e.pointerId != pt.id) return;
  const dx = e.clientX - pt.x,
    dy = e.clientY - pt.y,
    a = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : dy < 0 ? 'u' : 'd',
    n = performance.now();
  /* parmak kaldırılmadan yön değişirse yeni hareket belirgin olmalı: zıplama kendiliğinden eğilmeye dönmesin */
  if (Math.max(Math.abs(dx), Math.abs(dy)) < (!pt.a || a == pt.a ? 22 : n - pt.t < 180 ? 80 : 46)) return;
  if (a != pt.a || ((a == 'l' || a == 'r') && Math.abs(dx) > 70)) {
    act(a);
    pt.a = a;
    pt.t = n;
    yut = 1;
  }
  pt.x = e.clientX;
  pt.y = e.clientY;
});
addEventListener('pointerup', () => {
  if (pt && !pt.a && !pt.b) {
    const n = performance.now();
    if (n - tap < 320) {
      pow('s');
      tap = 0;
    } else tap = n;
  }
  pt = null;
});
addEventListener('pointercancel', () => (pt = null));
document.addEventListener(
  'touchmove',
  (e) => {
    if (!e.target.closest('.panel>div,#sb')) e.preventDefault();
  },
  { passive: false },
);
document.addEventListener('dblclick', (e) => e.preventDefault());
addEventListener('keydown', (e) => {
  const k = {
    ArrowLeft: 'l',
    a: 'l',
    ArrowRight: 'r',
    d: 'r',
    ArrowUp: 'u',
    w: 'u',
    ' ': 'u',
    ArrowDown: 'd',
    s: 'd',
  }[e.key];
  if (mode == 'run' && k) {
    e.preventDefault();
    if (!e.repeat) act(k);
  } else if ('123'.includes(e.key)) pow('sfm'[e.key - 1]);
  else if ((e.key == 'p' || e.key == 'Escape') && !e.repeat)
    mode == 'pause' ? pause(0) : mode == 'run' ? pause(1) : !$('sheet').hidden && home();
});
/* ana ekranda karakteri parmakla 360 derece çevir */
const cev = { a: 0, v: 0, bas: 0, x: 0, t: 0 };
addEventListener('pointerdown', (e) => {
  if (mode != 'menu' || !$('sheet').hidden || !e.target.closest || e.target.closest('button,.panel,a')) return;
  if (e.clientY < vit.y - vit.h * 1.35 || e.clientY > vit.y + 130) return;
  Object.assign(cev, { bas: 1, x: e.clientX, t: e.timeStamp, v: 0, id: e.pointerId });
});
addEventListener('pointermove', (e) => {
  if (!cev.bas || e.pointerId != cev.id) return;
  const d = ((e.clientX - cev.x) / Math.min(W, 420)) * Math.PI * 2,
    dt = Math.max(1, e.timeStamp - cev.t) / 1000;
  cev.a += d;
  /* bir kez çevirene ipucu artık gösterilmez */
  if (!sv.cvr && Math.abs(cev.a) > 0.8) {
    sv.cvr = 1;
    save();
    $('cvr').hidden = true;
  }
  cev.v = cl(lerp(cev.v, d / dt, 0.5), -14, 14);
  cev.x = e.clientX;
  cev.t = e.timeStamp;
});
for (const k of ['pointerup', 'pointercancel'])
  addEventListener(k, (e) => {
    if (cev.bas && e.timeStamp - cev.t > 90) cev.v = 0;
    cev.bas = 0;
  });
$('cvr').hidden = !!sv.cvr;
