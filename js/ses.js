/* ---------- ses ---------- */
let ac,
  mg,
  nb,
  nx = 0,
  sn = 0;
function audio() {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      mg = ac.createGain();
      const cp = ac.createDynamicsCompressor();
      mg.connect(cp);
      cp.connect(ac.destination);
      nb = ac.createBuffer(1, ac.sampleRate / 2, ac.sampleRate);
      const q = nb.getChannelData(0);
      for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1;
    }
    mg.gain.value = sv.snd ? 0.5 : 0;
    ac.resume().catch(() => {});
    nx = ac.currentTime + 0.05;
  } catch (e) {
    ac = null;
  }
}
function tone(f, t, l, ty = 'square', v = 0.2, f2) {
  const o = ac.createOscillator(),
    a = ac.createGain();
  o.type = ty;
  o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + l);
  a.gain.setValueAtTime(v, t);
  a.gain.exponentialRampToValueAtTime(0.001, t + l);
  o.connect(a);
  a.connect(mg);
  o.start(t);
  o.stop(t + l);
}
function hiss(t, l, v, f) {
  const s = ac.createBufferSource(),
    a = ac.createGain(),
    q = ac.createBiquadFilter();
  s.buffer = nb;
  q.type = 'bandpass';
  q.frequency.value = f;
  a.gain.setValueAtTime(v, t);
  a.gain.exponentialRampToValueAtTime(0.001, t + l);
  s.connect(q);
  q.connect(a);
  a.connect(mg);
  s.start(t);
  s.stop(t + l);
}
let up = 0;
function sfx(k) {
  if (!ac || !sv.snd) return;
  const t = ac.currentTime;
  if (k == 'sh') {
    up = (up + 1) % 8;
    tone(660 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16][up] / 12), t, 0.12, 'triangle', 0.25);
  }
  if (k == 'cap') tone(1300, t, 0.15, 'sine', 0.2, 1900);
  if (k == 'jump') tone(260, t, 0.18, 'triangle', 0.25, 620);
  if (k == 'slide') hiss(t, 0.3, 0.3, 900);
  if (k == 'sw') hiss(t, 0.09, 0.2, 2400);
  if (k == 'gate') [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.05, 0.2, 'triangle', 0.25));
  if (k == 'hit') {
    tone(170, t, 0.4, 'sawtooth', 0.4, 40);
    hiss(t, 0.35, 0.6, 500);
  }
  if (k == 'smash') hiss(t, 0.25, 0.5, 1600);
  if (k == 'tick') tone(1500, t, 0.03, 'square', 0.12);
  if (k == 'worm') {
    tone(80, t, 1.6, 'sawtooth', 0.25, 900);
    hiss(t, 1.5, 0.4, 700);
  }
  /* hız kademesi: yumuşak, yükselen üç nota (çarpma sesine benzemesin) */
  if (k == 'fisek') {
    hiss(t, 0.5, 0.35, 700);
    hiss(t + 0.06, 0.35, 0.2, 5200);
    tone(110, t, 0.3, 'sine', 0.35, 45);
  }
  if (k == 'hiz') [440, 587, 880].forEach((f, i) => tone(f, t + i * 0.07, 0.28, 'sine', 0.16, f * 1.02));
  if (k == 'fever')
    [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.06, 0.3, 'sawtooth', 0.12));
  if (k == 'dead') {
    tone(330, t, 1.2, 'sawtooth', 0.3, 35);
    tone(1200, t, 0.08, 'square', 0.2);
  }
}
function music() {
  if (!ac || !sv.snd || mode != 'run') return;
  const t0 = ac.currentTime;
  if (nx < t0) nx = t0 + 0.02;
  const pn = S.t < 10,
    bp = S.fv > 0 ? 156 : pn ? 150 : 118;
  while (nx < t0 + 0.12) {
    const i = sn++ % 64,
      r = [55, 55, 65.4, 49][i >> 4],
      q = i % 16;
    if (q % 4 == 0) tone(130, nx, 0.16, 'sine', 0.55, 42);
    if (q % 4 == 2) hiss(nx, 0.05, 0.14, 7500);
    if (q % 8 == 4) hiss(nx, 0.13, 0.28, 1700);
    if ([0, 3, 6, 8, 11, 14].includes(q)) tone(r * (q == 14 ? 2 : 1), nx, 0.17, 'sawtooth', 0.16);
    if (S.fv > 0 || q % 2 == 0) tone(r * 4 * [1, 1.2, 1.5, 2][((i * 3) >> 1) % 4], nx, 0.09, 'square', 0.035);
    if (pn && (q % 8 == 0 || q % 8 == 2)) tone(68, nx, 0.14, 'sine', 0.8, 38);
    nx += 60 / bp / 4;
  }
}
