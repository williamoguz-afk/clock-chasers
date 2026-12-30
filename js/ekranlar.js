/* ---------- ekranlar ---------- */
let cur = '',
  tab = 0,
  wait = 0;
function open(n, t = 0) {
  cur = n;
  tab = t;
  show('sheet');
  redraw();
  $('sb').scrollTop = 0;
}
$('sX').onclick = () => {
  if (wait) return;
  cur = '';
  home();
};
const RK = { kapi: '#2fe08d', kos: '#ffb52e', zip: '#4fd4ff', egil: '#ff5fb4', kumar: '#b98bff', yol: '#ff9d2e', solucan: '#7fe4ff', alarm: '#ff4a66',  coin: '#ffb52e', bolt: '#2f9dff', shield: '#3fb6ff', caps: '#2fe08d', ice: '#7fe4ff', mag: '#ff4a66', tick: '#ff9d2e', cart: '#ff5fb4', film: '#b98bff', cup: '#ffb52e', cal: '#ff5f7a', list: '#2fe08d', glass: '#ffb52e', kutu: '#c06bff', tac: '#ffb52e', lock: '#ffb52e' };
const it = (ic, t, d, b) =>
  `<div class="it"><span class="plk" style="--k:${RK[ic] || '#4fd4ff'}">${I(ic, 36)}</span><div><b>${t}</b><i>${d}</i></div><div class="bt">${b}</div></div>`;
const on = (id, f) => {
  const e = $(id);
  if (e) e.onclick = f;
};
const geceye = () => 864e5 - ((Date.now() - new Date().getTimezoneOffset() * 6e4) % 864e5);
const PK = [
  ['Hoş Geldin paketi', '39,90', { ch: [7], cr: 25000, chip: 25, sh: 10 }, 'cart'],
  ['Reklamları Kaldır', '59,90', { noads: 1, chip: 15, sh: 20 }, 'film'],
  ['Acil Kurtarma', '29,90', { chip: 10, sh: 5 }, 'shield'],
  ['Orta Çip Paketi', '79,90', { chip: 50 }, 'bolt'],
  ['Büyük Çip Paketi', '199,90', { chip: 150 }, 'bolt'],
];
/* özel karakter paketleri: önce tekler, sonra birlikte daha ucuza gelenler */
const OZP = [
  ['Zaman Lordu Seti', '119,90', { ch: [15], cr: 50000, chip: 15, sh: 10, fz: 5 }, 'Zamanın efendisi. Altın iz bırakır.'],
  ['Kronos Avcısı Paketi', '89,90', { ch: [16], cr: 30000, chip: 10, sh: 8, cap: 3 }, 'Lazer gözlü takipçi. Kırmızı iz bırakır.'],
  ['Kuantum Sürgünü Paketi', '99,90', { ch: [17], cr: 40000, chip: 12, fz: 6 }, 'Halkalarla çevrili gezgin. Buz mavisi iz bırakır.'],
  ['Glitch Paketi', '99,90', { ch: [19], cr: 40000, chip: 12, cap: 6 }, 'Yayını bozan karakter. Pembe iz bırakır.'],
  ['Sonsuzluk Şövalyesi Seti', '119,90', { ch: [18], cr: 50000, chip: 15, sh: 10 }, 'Zırhlı son savunma. Ateş rengi iz bırakır.'],
  ['Kuantum ve Glitch İkilisi', '169,90', { ch: [17, 19], cr: 90000, chip: 30, sh: 15 }, 'İki paket birlikte.'],
  ['Efsane Koleksiyonu', '349,90', { ch: [15, 16, 17, 18, 19], cr: 250000, chip: 80, sh: 40, noads: 1 }, 'Beş özel karakterin hepsi birlikte.'],
  ['Zaman Kraliçesi Seti', '119,90', { ch: [25], cr: 50000, chip: 15, sh: 10, fz: 5 }, 'Saatlerin hükümdarı. Altın iz bırakır.'],
  ['Ay Savaşçısı Seti', '99,90', { ch: [26], cr: 40000, chip: 12, sh: 8 }, 'Gümüş zırhlı gece muhafızı. Ay ışığı izi bırakır.'],
  ['Alev Dansçısı Paketi', '99,90', { ch: [27], cr: 40000, chip: 12, cap: 6 }, 'Saçları yanan dansçı. Alev izi bırakır.'],
  ['Siber Samuray Paketi', '109,90', { ch: [28], cr: 45000, chip: 14, sh: 8 }, 'Neon şehrin kılıç ustası. Turkuaz iz bırakır.'],
  ['Yıldız Gezgini Seti', '119,90', { ch: [29], cr: 50000, chip: 15, fz: 8 }, 'Saçlarında galaksi taşır. Yıldız tozu izi bırakır.'],
  ['Kraliçeler Koleksiyonu', '359,90', { ch: [25, 26, 27, 28, 29], cr: 250000, chip: 80, sh: 40, noads: 1 }, 'Beş yeni özel kadın karakterin hepsi birlikte.'],
];
/* Zaman Atlatıcı paketleri: [adet, fiyat] */
const ATP = [
  [10, '49,90'],
  [25, '99,90'],
  [60, '199,90'],
];
/* Zaman Kasası: krediyle ya da günde bir kez reklamla açılır. [ödül, yüzde]; yk: yeni karakter */
const KSF = 3000,
  KS = [
    [{ cr: 1500 }, 28],
    [{ cr: 2500 }, 22],
    [{ sh: 2 }, 14],
    [{ fz: 1 }, 9],
    [{ cap: 2 }, 9],
    [{ cr: 5000 }, 8],
    [{ chip: 3 }, 6],
    [{ at: 2 }, 2],
    [{ cr: 10000 }, 1],
    [{ yk: 1 }, 1],
  ];
const kasaHak = () => sv.kg != today();
/* karakter: krediyle açılanlardan henüz alınmamış en ucuz üçünden biri; hepsi varsa 25.000 kredi */
const kasaKar = () =>
  CH.map((_, j) => j)
    .filter((j) => CH[j].p > 0 && !sv.own.includes(j))
    .sort((a, b) => CH[a].p - CH[b].p)
    .slice(0, 3);
function kasaCek() {
  let r = Math.random() * 100,
    i = 0;
  while (i < KS.length - 1 && (r -= KS[i][1]) >= 0) i++;
  if (!KS[i][0].yk) return KS[i][0];
  const l = kasaKar();
  return l.length ? { ch: [l[ri(l.length)]] } : { cr: 25000 };
}
/* kasa sarsılır, açılır, ödül çıkar */
function kasaAc() {
  if (wait) return;
  wait = 1;
  redraw();
  audio();
  const e = $('kasaR'),
    D = calm ? 300 : 1300,
    t0 = performance.now();
  e.className = 'sars';
  let s = 0;
  (function f() {
    const t = performance.now() - t0;
    if (t > s * 130) {
      s++;
      sfx('tick');
      buzz(8);
    }
    if (t < D) return requestAnimationFrame(f);
    wait = 0;
    give(kasaCek());
    const r = $('kasaR');
    if (r) r.className = 'acik';
  })();
}
const BO = [
    ['sh', 'Zaman Kalkanı', 'Koşuda çift dokun, bir çarpışmadan korur', 1000, 'shield'],
    ['cap', 'Başlangıç Kapsülü', 'Koşuya +15 sn ekler, en çok 3 tane', 2000, 'caps'],
    ['fz', 'Kronos Dondurucusu', 'Geri sayımı 10 sn dondurur', 2500, 'ice'],
  ],
  UP = [5000, 15000, 40000, 90000];
const IZ = [
  { cr: 1000 },
  { sh: 1 },
  { cap: 1 },
  null,
  { chip: 5 },
  { cr: 5000 },
  { sh: 3 },
  { tk: 1 },
  { chip: 10 },
  { trail: 1, cr: 10000 },
];
const D30 = [
  { cr: 1000 },
  { sh: 1 },
  { cr: 1250 },
  { cap: 1 },
  { chip: 2 },
  { cr: 1500 },
  { sh: 2 },
  { cr: 1750 },
  { tk: 1 },
  { chip: 3, cr: 2000 },
  { cr: 2000 },
  { at: 2 },
  { cr: 2250 },
  { sh: 2 },
  { chip: 3 },
  { cr: 2500 },
  { tk: 1 },
  { cr: 2750 },
  { cap: 2 },
  { chip: 4, cr: 3000 },
  { cr: 3000 },
  { at: 3 },
  { cr: 3250 },
  { tk: 1 },
  { chip: 4 },
  { cr: 3500 },
  { cap: 3 },
  { cr: 4000 },
  { sh: 4 },
  { ch: [14], chip: 6 },
];
const WH = [
  [{ cr: 250 }, 25],
  [{ cr: 500 }, 22],
  [{ sh: 1 }, 15],
  [{ cr: 1000 }, 12],
  [{ cap: 1 }, 10],
  [{ fz: 1 }, 8],
  [{ chip: 1 }, 6],
  [{ cr: 2500, chip: 2 }, 2],
];
let wa = 0;
/* görev türüne göre simge */
const GSI = { sh: 'glass', gate: 'kapi', kosu: 'kos', mag: 'mag', jump: 'zip', slide: 'egil', q: 'kumar', yol: 'yol', worm: 'solucan', shield: 'shield', freeze: 'ice', panic: 'alarm', clean: 'shield' };
/* günün karakteri: henüz alınmamış özel karakterlerden her gün başka biri, önce yeniler */
function gunKar() {
  const hv = CH.map((_, i) => i).filter((i) => CH[i].iap),
    hep = hv.filter((i) => !sv.own.includes(i)),
    yni = hep.filter((i) => CH[i].yeni),
    l = yni.length ? yni : hep.length ? hep : hv;
  return l[(today() * 7) % l.length];
}
/* günde bir kez reklamsız, ücretsiz deneme koşusu */
const ucHak = () => sv.ucd != today() && !sv.own.includes(gunKar());
function ucDene() {
  if (!ucHak()) return;
  sv.ucd = today();
  save();
  cur = '';
  trial = gunKar();
  start();
}
/* ses satırı: simgeye basınca açılır kapanır, oklar ve çubuk düzeyi değiştirir */
const sesYaz = (v) => (v ? 'Açık, %' + v : 'Kapalı');
const sesSatir = (k, ad, ic) =>
  `<div class="it ses${sv[k] ? '' : ' kpl'}" id="r-${k}"><button class="plk" id="d-${k}" style="--k:${sv[k] ? '#3fb6ff' : '#5b6688'}" aria-label="${ad} aç kapa">${I(ic, 36)}</button><div><b>${ad}</b><i id="y-${k}">${sesYaz(sv[k])}</i><div class="cbk"><button id="e-${k}" aria-label="${ad} kıs">‹</button><input type="range" id="s-${k}" min="0" max="100" step="10" value="${sv[k]}" aria-label="${ad} düzeyi"><button id="a-${k}" aria-label="${ad} aç">›</button></div></div></div>`;
/* seçmeli satır: telefonun kendi listesi açılır */
const secSatir = (k, ad, ic, l, v, not) =>
  `<label class="it sec2"><span class="plk" style="--k:#3fb6ff">${I(ic, 36)}</span><div><b>${ad}</b><select id="c-${k}">${l}</select>${not ? `<i>${not}</i>` : ''}</div></label>`;
function sesBagla(k, ornek) {
  const c = $('s-' + k),
    yaz = (v, cal) => {
      sv[k] = cl(v, 0, 100);
      c.value = sv[k];
      $('y-' + k).textContent = sesYaz(sv[k]);
      $('r-' + k).classList.toggle('kpl', !sv[k]);
      $('d-' + k).style.setProperty('--k', sv[k] ? '#3fb6ff' : '#5b6688');
      save();
      audio();
      if (cal) ornek();
    };
  c.oninput = () => yaz(+c.value);
  c.onchange = () => yaz(+c.value, 1);
  on('e-' + k, () => yaz(sv[k] - 10, 1));
  on('a-' + k, () => yaz(sv[k] + 10, 1));
  on('d-' + k, () => yaz(sv[k] ? 0 : 100, 1));
}
/* yenilikler: en yeni sürüm başta; yeni yazılar diller.js'e de eklenir */
const YNL = [
  { v: 30, m: ['Yerdeki solucan deliğine düş, gökyüzünden süzülerek in', 'Zaman Kasası açıldı', 'Zaman Atlatıcı ile reklamları geç', 'Müzik ve ses efektleri ayrı ayrı ayarlanıyor', '13 dil ve ülke seçimi geldi', 'Yeni oyunculara adım adım öğretici', 'Hız arttıkça engeller sıklaşıyor'] },
];
const yeniVar = () => sv.n > 0 && sv.yg < YNL[0].v;
const SC = {
  shop() {
    const b = $('sb');
    if (tab == 0) {
      b.innerHTML =
        `<div class="tk" style="--k:#4dffa0">${kasaHak() ? '<span class="rz">Bugün reklamla</span>' : ''}<div class="tb">${I('kasa', 84)}</div><div><b>Zaman Kasası</b><i>Kredi, çip, kalkan ya da yeni bir karakter</i><button class="go" data-s="kasa">${I('coin', 22)}${nf(KSF)}</button></div></div>` +
        PK.map((p, i) =>
            i == 0 && (sv.pk.includes('hg') || sv.own.includes(p[2].ch[0])) ? '' : `<div class="tk" style="--k:${['#ff5fb4', '#b98bff', '#3fb6ff', '#2f9dff', '#ffb52e'][i]}">${i == 0 || i == 4 ? `<span class="rz">${i ? 'En çok çip' : 'Bir kez alınır'}</span>` : ''}<div class="tb">${I(['kutu', 'film', 'shield', 'bolt', 'bolt'][i], i == 4 ? 84 : 68)}</div><div><b>${p[0]}</b><div class="cp">${(p[2].ch || []).map((c) => `<span>${I('man', 22)}${CH[c].n}</span>`).join('')}${cip(p[2])}</div><button class="go buy" id="p${i}" ${i == 1 && sv.noads ? 'disabled' : ''}>${i == 1 && sv.noads ? 'Sende var' : '₺' + p[1]}</button></div></div>`,
        ).join('') + `<h3>${I('atla', 24)}Zaman Atlatıcılar (${sv.at})</h3><p>Bir tane harca, reklam izlemeden ödülünü al.</p><div class="atg">${ATP.map((p, i) => `<div class="att"><b class="num">${p[0]}</b>${I('atla', 62)}<button class="go buy" id="at${i}">₺${p[1]}</button></div>`).join('')}</div>` +
        '<p>Fiyatlar deneme amaçlı. Bu sürümde gerçek ödeme yok.</p>';
      ATP.forEach((p, i) => on('at' + i, () => pay('Zaman Atlatıcı', p[1], { at: p[0] })));
      PK.forEach((p, i) =>
        on('p' + i, () =>
          pay(p[0], p[1], p[2], () => {
            if (i) return;
            sv.pk.push('hg');
            save();
            redraw();
          }),
        ),
      );
    } else if (tab == 2) {
      const tl = (t) => +t.replace(',', '.'),
        tek = (i) => tl(OZP.find((p) => p[2].ch.length == 1 && p[2].ch[0] == i)[1]);
      const kart = (i, en) => {
          const p = OZP[i],
            y = p[2].ch.filter((c) => !sv.own.includes(c)),
            top = p[2].ch.reduce((t, c) => t + tek(c), 0),
            kar = y.length == p[2].ch.length && y.length > 1 ? Math.round((1 - tl(p[1]) / top) * 100) : 0,
            c = CH[p[2].ch[0]];
          return `<div class="oz${y.length ? '' : ' var'}${en ? ' en' : ''}" style="--k:${en ? '#ff5fb4' : rgb(c.acc)}"><span class="rz">${kar ? '%' + kar + ' ucuz' : !y.length ? 'Sende' : c.yeni ? 'Yeni' : 'Özel'}</span><div class="ozr">${p[2].ch.map((c) => `<canvas data-p="${c}"></canvas>`).join('')}</div><b>${p[2].ch.length == 1 ? c.n : p[0]}</b>${kar ? `<em>Ayrı ayrı almaktan %${kar} ucuz</em>` : ''}<i>${p[3]}</i><div class="cp">${cip(p[2])}</div>${p[2].ch.includes(SOV) && p[2].ch.length == 1 && y.length ? `<i>Bedava yolu: ${SOVG} görev üçlüsü (${Math.min(SOVG, sv.ts.g)} / ${SOVG})</i>` : ''}<button class="go buy" id="oz${i}" ${y.length ? '' : 'disabled'}>${y.length ? '₺' + p[1] : 'Sende var'}</button></div>`;
        },
        gk = gunKar(),
        yok = CH.map((_, i) => i).filter((i) => CH[i].iap && !sv.own.includes(i)),
        uc1 = ucHak(),
        gp = OZP.findIndex((p) => p[2].ch.length == 1 && p[2].ch[0] == gk);
      b.innerHTML =
        `<div class="vit" style="--k:${rgb(CH[gk].acc)}"><canvas id="vit" width="560" height="600"></canvas><span class="rz">Günün karakteri</span><div class="vy"><b class="num">${CH[gk].n}</b><i>${OZP[gp][3]}</i><div class="cp">${cip(OZP[gp][2])}</div><div class="two"><button class="sec${uc1 ? ' bd' : ''}" id="vD">${uc1 ? 'Ücretsiz dene' : 'Dene'}</button><button class="go buy" id="vA" ${yok.length ? '' : 'disabled'}>${yok.length ? '₺' + OZP[gp][1] : 'Sende var'}</button></div></div></div>` +
        `<p>Özel karakterler her koşuda %25 fazla kredi kazandırır. Fiyatlar deneme amaçlı, gerçek ödeme yok.</p>` +
        kart(12, 1) +
        `<h3>${I('tac', 24)}Yeni özel karakterler</h3><div class="ozg">${[7, 8, 9, 10, 11].map((i) => kart(i)).join('')}</div>` +
        `<h3>${I('coin', 24)}Krediyle açılan yeniler</h3><div class="ozg uc">${[20, 21, 22, 23, 24].map((i) => `<button class="kk" data-w="${i}" style="--k:${rgb(CH[i].acc)}"><canvas data-p="${i}"></canvas><b>${CH[i].n}</b><small>${sv.own.includes(i) ? 'Sende var' : I('coin', 16) + nf(CH[i].p)}</small></button>`).join('')}</div>` +
        `<h3>${I('shield', 24)}Efsaneler</h3><div class="ozg">${[0, 1, 2, 3, 4].map((i) => kart(i)).join('')}</div>` +
        `<h3>${I('kutu', 24)}Birlikte daha ucuz</h3>` +
        kart(5, 1) +
        kart(6, 1);
      document.querySelectorAll('[data-p]').forEach((e) => portrait(e, +e.dataset.p));
      const git = (i) => {
        sv.who = i;
        save();
        cur = '';
        home();
      };
      document.querySelectorAll('[data-w]').forEach((e) => (e.onclick = () => git(+e.dataset.w)));
      on('vD', () => (uc1 ? ucDene() : git(gk)));
      on('vA', () => pay(OZP[gp][0], OZP[gp][1], OZP[gp][2]));
      if (uc.ok) ucVitrin($('vit'), gk);
      else portrait($('vit'), gk);
      OZP.forEach((p, i) => on('oz' + i, () => pay(p[0], p[1], p[2])));
    } else {
      b.innerHTML =
        BO.map((q) =>
          it(
            q[4],
            q[1] + ' (' + sv[q[0]] + ')',
            q[2],
            `<button class="pr" id="b-${q[0]}" ${sv.cr < q[3] ? 'disabled' : ''}>${nf(q[3])} kredi</button><button class="pr a" id="a-${q[0]}">İzle</button>`,
          ),
        ).join('') +
        '<h3>Kalıcı yükseltmeler</h3>' +
        [
          ['m', 'Mıknatıs süresi', MAGT, 'mag'],
          ['k', 'Kalkan süresi', SHT, 'shield'],
        ]
          .map((u) => {
            const l = sv.up[u[0]];
            return it(
              u[3],
              u[1] + ', seviye ' + l,
              l < 5
                ? `${u[2][l - 1]} sn, sonraki ${u[2][l]} sn`.replace(/\./g, ',')
                : u[2][4] + ' sn, en üst seviye',
              `<button class="pr" id="u-${u[0]}" ${l > 4 || sv.cr < UP[l - 1] ? 'disabled' : ''}>${l > 4 ? 'Tamam' : nf(UP[l - 1]) + ' kredi'}</button>`,
            ).replace(/<\/i>/, `</i><div class="pg"><u style="width:${l * 20}%"></u></div>`);
          })
          .join('');
      for (const q of BO) {
        on('b-' + q[0], () => {
          if (sv.cr < q[3]) return;
          sv.cr -= q[3];
          give({ [q[0]]: 1 });
        });
        on('a-' + q[0], () => ad(() => give({ [q[0]]: 1 })));
      }
      for (const k of ['m', 'k'])
        on('u-' + k, () => {
          if (sv.up[k] > 4 || sv.cr < UP[sv.up[k] - 1]) return;
          sv.cr -= UP[sv.up[k] - 1];
          sv.up[k]++;
          save();
          audio();
          sfx('fever');
          toast('Seviye ' + sv.up[k]);
          redraw();
        });
    }
  },
  task() {
    const q = tasks();
    const gl = gunluk();
    $('sb').innerHTML =
      `<h3>Bugünün görevleri</h3><p>Üçünü de bitirene +1 Kronos Çipi. ${hm(geceye())} sonra yenilenir.</p>` +
      gl
        .map((t, i) => {
          const p = sv.gn.p[i];
          return it(
            GSI[t[0]] || 'list',
            gyaz(t),
            nf(p) + ' / ' + nf(t[1]),
            `<span class="odl${p >= t[1] ? ' ok' : ''}">${I(p >= t[1] ? 'onay' : 'coin', 26)}${p >= t[1] ? 'Alındı' : '+' + nf(GO[i])}</span>`,
          ).replace(/<\/i>/, `</i><div class="pg"><u style="width:${(p / t[1]) * 100}%"></u></div>`);
        })
        .join('') +
      `<h3>Çarpan görevleri</h3><p>Üç görevi bitir, kredi çarpanın ${mul() < MAXMUL ? mulY() + ' yerine ' + mulY(Math.min(MAXMUL, mul() + ADIM)) + ' olsun' : 'en üstte: ' + mulY()}. En fazla ${mulY(MAXMUL)}.${sv.own.includes(SOV) ? '' : ` ${SOVG} üçlü bitirene Sonsuzluk Şövalyesi bedava (${sv.ts.g} / ${SOVG}).`}</p>` +
      q
        .map((t, i) => {
          const p = sv.ts.p[i],
            d = p >= t[1];
          return it(
            GSI[t[0]] || 'list',
            gyaz(t),
            nf(p) + ' / ' + nf(t[1]),
            d
              ? `<span class="odl ok">${I('onay', 26)}Tamam</span>`
              : /* kalkanı ya da dondurucusu bitene mağaza yolu */
                (t[0] == 'shield' && !sv.sh) || (t[0] == 'freeze' && !sv.fz)
                ? '<button class="pr" data-s="shop:1">Mağazadan al</button>'
                : '',
          ).replace(/<\/i>/, `</i><div class="pg"><u style="width:${(p / t[1]) * 100}%"></u></div>`);
        })
        .join('');
  },
  me() {
    $('sb').innerHTML =
      `<p>${sv.own.length} / ${CH.length} karakter açık. ${sv.n} koşu, rekor ${nf(sv.best)} m.</p><div id="roster">` +
      SIRA.map((i) => {
        const c = CH[i],
          v = sv.own.includes(i);
        return `<button data-c="${i}" class="${i == sv.who ? 'on' : ''}${v ? '' : ' kp'}" style="--k:${rgb(c.acc)}"><canvas></canvas>${c.yeni && !v ? '<span class="rz">Yeni</span>' : ''}${c.n}<small>${v ? 'Açık' : c.iap ? I('tac', 15) + 'Özel' : c.p < 0 ? I('cal', 15) + '30 gün' : I('coin', 15) + nf(c.p)}</small></button>`;
      }).join('') +
      '</div>';
    document.querySelectorAll('#roster button').forEach((b) => {
      portrait(b.firstChild, +b.dataset.c);
      b.onclick = () => {
        sv.who = +b.dataset.c;
        save();
        cur = '';
        home();
      };
    });
  },
  lig() {
    $('sb').innerHTML =
      ligHtml() +
      (sv.runs.length
        ? sv.runs
            .map((r, i) =>
              `<div class="it kosu k${i}"><span class="md num">${i + 1}</span><div><b class="num">${nf(r.m)} m</b><i>${r.d == today() ? 'bugün' : today() - r.d + ' gün önce'}</i></div><div class="cub"><u style="width:${(r.m / sv.runs[0].m) * 100}%"></u></div></div>`,
            )
            .join('')
        : '<p>Henüz bitmiş koşu yok. İlk koşundan sonra en iyi 10 mesafen burada durur.</p>') +
      (sunVar() ? '' : '<p>Bu liste sadece bu cihazdaki koşuların.</p>');
    document.querySelectorAll('#sb [data-p]').forEach((e) => portrait(e, +e.dataset.p));
    ligBagla();
  },
  cal() {
    const d = dayN();
    if (d > 30 && sv.cl.length >= 30) {
      sv.day0 = today();
      sv.cl = [];
      save();
      return SC.cal();
    }
    $('sb').innerHTML =
      `<div class="tkh"><canvas data-p="14"></canvas><div><b class="num">Gölge Ninja seni bekliyor</b><i>30 günün ödülünü topla, karakter senin olsun. Kaçırdığın günler reklamla açılır.</i><div class="yol"><u style="width:${(sv.cl.length / 30) * 100}%"></u>${[10, 20, 30].map((n) => `<span class="${sv.cl.length >= n ? 'ok' : ''}" style="left:${(n / 30) * 100}%">${I(n == 30 ? 'tac' : 'kutu', 26)}</span>`).join('')}</div><small>${sv.cl.length} / 30 gün</small></div></div><div id="cal">` +
      D30.map((o, i) => {
        const n = i + 1,
          k = Object.keys(o)[0],
          ok = sv.cl.includes(n),
          st = ok
            ? 'ok'
            : n == 30 && sv.cl.length < 29
              ? 'lock'
              : n == Math.min(d, 30)
                ? 'now'
                : n < d
                  ? 'miss'
                  : 'lock';
const by = n % 10 == 0;
        return `<button data-d="${n}" class="${st}${by ? ' by' : ''}" ${ok || st == 'lock' ? 'disabled' : ''} aria-label="Gün ${n}: ${rs(o)}"><small>${n}</small>${k == 'ch' ? '<canvas data-p="14"></canvas>' : I(by ? 'kutu' : RI[k], by ? 38 : 30)}<span>${k == 'ch' ? 'Ninja' : k == 'cr' ? nf(o.cr) : Object.keys(o).length > 1 ? nf(o[k]) + ' + ' + o.cr / 1000 + ' bin' : o[k] + ' adet'}</span>${ok ? '<em>Alındı</em>' : st == 'miss' ? `<q>${I('film', 18)}</q>` : ''}</button>`;
      }).join('') +
      '</div>';
    document.querySelectorAll('#sb [data-p]').forEach((e) => portrait(e, +e.dataset.p));
    document.querySelectorAll('#cal button').forEach(
      (b) =>
        (b.onclick = () => {
          const n = +b.dataset.d,
            f = () => {
              if (sv.cl.includes(n)) return;
              sv.cl.push(n);
              give(D30[n - 1]);
            };
          b.classList.contains('miss') ? ad(f) : f();
        }),
    );
  },
  iz() {
    /* 4. adımı satın alana süre işlemez */
    const ode = sv.trs > 3,
      l = ode ? 1 : left();
    $('sb').innerHTML =
      `<p>${sv.trs > 9 ? 'On adımın hepsini açtın.' : ode ? 'Kilidi açtın, süre sınırı kalktı. Kalan adımları istediğin zaman al.' : l ? 'Adımları sırayla aç. Kalan süre: ' + hm(l) + '.' : '48 saatlik süre doldu.'}</p>` +
      IZ.map((o, i) => {
        const q = o || { ch: [sv.own.includes(16) ? 15 : 16], noads: 1 },
          d = i < sv.trs;
        return it(
          d ? 'cal' : i == 3 ? 'lock' : RI[Object.keys(q)[0]] || 'glass',
          i + 1 + '. ' + (d && i == 3 ? 'Kilit açıldı' : rs(q)),
          i == 3 ? 'Zincirin kilidi' : 'Ücretsiz',
          `<button class="pr ${i == 3 ? '' : 'f'}" id="z${i}" ${i != sv.trs || !l ? 'disabled' : ''}>${d ? 'Alındı' : i == 3 ? '₺59,90' : 'Al'}</button>`,
        );
      }).join('');
    const i = sv.trs;
    on('z' + i, () => {
      const n = () => {
        sv.trs++;
        save();
      };
      if (i == 3) {
        const q = { ch: [sv.own.includes(16) ? 15 : 16], noads: 1 };
        pay('Zaman İzi kilidi', '59,90', q, () => {
          n();
          redraw();
        });
      } else {
        n();
        give(IZ[i]);
      }
    });
  },
  wheel() {
    $('sb').innerHTML =
      `<canvas id="wheel" width="720" height="760"></canvas><button class="go ${wheelFree() ? '' : 'ad'}" id="spin">${wheelFree() ? 'Ücretsiz çevir' : 'Reklam izle ve çevir'}</button><p style="text-align:center">${wheelFree() ? 'Günde bir kez ücretsiz.' : 'Sonraki ücretsiz hakka ' + hm(geceye()) + ' var.'}</p><h3>Ödüller ve şansın</h3><div class="sans">${WH.map((w, i) => `<div class="${i == 7 ? 'by' : ''}" style="--k:${WR[i][0]}">${cip(w[0], 26)}<b class="num">%${w[1]}</b></div>`).join('')}</div>`;
    carkDon();
    on('spin', () => {
      if (wait) return;
      if (wheelFree()) {
        sv.wd = today();
        save();
        spin();
      } else ad(spin);
    });
  },
  kasa() {
    const g = kasaHak();
    $('sb').innerHTML =
      `<div id="kasaR">${I('kasa', 190)}</div><button class="go buy" id="kA" ${sv.cr < KSF || wait ? 'disabled' : ''}>${nf(KSF)} krediye aç</button><button class="go ad" id="kR" ${g && !wait ? '' : 'disabled'}>${g ? 'Reklam izle ve aç' : 'Bugünkü hakkını kullandın'}</button><p style="text-align:center">Reklamla günde bir kasa açılır.</p>` +
      `<h3>İçindekiler ve şansın</h3><div class="sans">${KS.map((w, i) => `<div class="${i > 7 ? 'by' : ''}" style="--k:${WR[i % 8][0]}">${w[0].yk && kasaKar().length ? `<span>${I('man', 26)}</span><small>Yeni karakter</small>` : cip(w[0].yk ? { cr: 25000 } : w[0], 26)}<b class="num">%${w[1]}</b></div>`).join('')}</div>`;
    on('kA', () => {
      if (sv.cr < KSF || wait) return;
      sv.cr -= KSF;
      save();
      kasaAc();
    });
    on('kR', () => {
      if (!kasaHak() || wait) return;
      ad(() => {
        sv.kg = today();
        save();
        kasaAc();
      });
    });
  },
  yeni() {
    sv.yg = YNL[0].v;
    save();
    $('sb').innerHTML = YNL.map((y) => `<div class="it yn"><div><b>Sürüm ${y.v}</b>${y.m.map((q) => `<i>${q}</i>`).join('')}</div></div>`).join('');
  },
  set() {
    $('sb').innerHTML =
      sesSatir('ms', 'Müzik', 'nota') +
      sesSatir('fx', 'Ses Efektleri', 'ses') +
      `<h3>Oyun</h3><button class="sec" id="oTut">Öğretici: ${sv.tut ? 'açık' : 'kapalı'}</button>` +
      `<h3>Görüntü</h3><button class="sec" id="oGfx">Grafik: ${['eski 2B', 'orta', 'yüksek'][sv.gfx ?? 2]}</button>` +
      secSatir('ulke', 'Ülke/Bölge', 'dunya', `<option value="">${ce('Seçilmedi')}</option>` + ULK.map((k) => [ulkeAd(k), k]).sort((a, b) => a[0].localeCompare(b[0], dil)).map((q) => `<option value="${q[1]}">${q[0]}</option>`).join(''), sv.ulke, 'Ligde adının yanında görünür') +
      secSatir('dil', 'Dil', 'konus', Object.keys(DILLER).map((k) => `<option value="${k}">${DILLER[k]}</option>`).join(''), dil) +
      hesapHtml() +
      kurHtml() +
      `<button class="sec${yeniVar() ? ' dot' : ''}" data-s="yeni">Yenilikler</button><p class="alt">Doktor Bilişim A.Ş. tarafından geliştirilmiştir</p>`;
    $('c-ulke').value = sv.ulke;
    $('c-dil').value = dil;
    $('c-ulke').onchange = (e) => {
      sv.ulke = e.target.value;
      save();
    };
    $('c-dil').onchange = (e) => {
      sv.dil = e.target.value;
      save();
      location.reload();
    };
    sesBagla('ms', muzikOrnek);
    sesBagla('fx', () => sfx('gate'));
    hesapBagla();
    on('oGfx', () => {
      sv.gfx = [2, 0, 1][sv.gfx ?? 2];
      sv.kd = 0;
      save();
      location.reload();
    });
    on('kur', kur);
    on('oTut', () => {
      sv.tut = sv.tut ? 0 : 1;
      save();
      redraw();
    });
  },
};
const TT = {
  shop: 'Mağaza',
  task: 'Görevler',
  me: 'Karakterler',
  lig: 'En iyi koşular',
  cal: 'Giriş takvimi',
  iz: 'Zaman İzi',
  wheel: 'Zaman Çarkı',
  set: 'Ayarlar',
  yeni: 'Yenilikler',
  kasa: 'Zaman Kasası',
};
function redraw() {
  if (!cur || $('sheet').hidden) return;
  const y = $('sb').scrollTop;
  $('sT').textContent = TT[cur];
  $('wal').innerHTML =
    `<span>${I('coin', 22)}${nf(sv.cr)}</span><span>${I('bolt', 22)}${nf(sv.chip)}</span><span>${I('shield', 22)}${sv.sh}</span><span>${I('tick', 22)}${sv.tk}</span><span>${I('atla', 22)}${sv.at}</span>`;
  $('tabs').hidden = cur != 'shop';
  $('tabs').innerHTML = [
    [2, 'Karakterler', 'tac'],
    [0, 'Teklifler', 'kutu'],
    [1, 'Takviyeler', 'caps'],
  ]
    .map(([i, t, s]) => `<button class="${i == tab ? 'on' : ''}" data-s="shop:${i}">${I(s, 24)}${t}</button>`)
    .join('');
  SC[cur]();
  $('sb').scrollTop = y;
}
/* çark: disk bir kez çizilip saklanır, her karede sadece döndürülür; ampuller ve ışık üstüne çizilir */
const WR = [
  ['#3fa2ff', '#123a8f'],
  ['#ff5fb4', '#8c1263'],
  ['#2fe08d', '#08694a'],
  ['#ffb52e', '#a34a08'],
  ['#b98bff', '#4c1fa6'],
  ['#4fe3ff', '#0b6b96'],
  ['#ff6a5c', '#97182c'],
  ['#ffe27a', '#d06a00'],
];
let disk = null,
  wk = null,
  wvur = 0;
function carkDisk() {
  const l = WH.map((w) => Object.keys(w[0]).map((k) => icImg(RI[k], () => (disk = null))));
  const e = document.createElement('canvas'),
    q = e.getContext('2d'),
    r = 292,
    A = Math.PI / 4;
  e.width = e.height = 640;
  q.translate(320, 320);
  WH.forEach((w, i) => {
    q.save();
    q.rotate(i * A);
    const d = q.createRadialGradient(0, 0, 40, 0, 0, r);
    d.addColorStop(0, WR[i][1]);
    d.addColorStop(0.55, WR[i][0]);
    d.addColorStop(1, WR[i][1]);
    q.beginPath();
    q.moveTo(0, 0);
    q.arc(0, 0, r, 0, A);
    q.closePath();
    q.fillStyle = d;
    q.fill();
    q.save();
    q.clip();
    /* büyük ödül dilimi: ışık çizgileri */
    if (i == 7)
      for (let j = 0; j < 7; j++) {
        q.fillStyle = 'rgba(255,255,255,.22)';
        q.beginPath();
        q.moveTo(0, 0);
        q.arc(0, 0, r, (j * A) / 7, ((j + 0.5) * A) / 7);
        q.fill();
      }
    q.rotate(A / 2);
    const c = q.createLinearGradient(0, -120, 0, 120);
    c.addColorStop(0, 'rgba(255,255,255,.28)');
    c.addColorStop(0.5, 'rgba(255,255,255,0)');
    c.addColorStop(1, 'rgba(0,0,30,.28)');
    q.fillStyle = c;
    q.fillRect(0, -140, r, 280);
    q.restore();
    q.lineWidth = 5;
    q.strokeStyle = '#ffe9a8';
    q.stroke();
    /* ödülün resmi dışta, sayısı içte */
    q.rotate(A / 2 + Math.PI / 2);
    const o = w[0],
      k = Object.keys(o),
      n = k.length;
    q.shadowColor = 'rgba(0,0,20,.6)';
    q.shadowBlur = 10;
    q.shadowOffsetY = 5;
    k.forEach((_, j) => {
      const m = l[i][j],
        b = n > 1 ? 82 : 96;
      if (m) q.drawImage(m, (j - (n - 1) / 2) * 78 - b / 2, -r + 24, b, b);
    });
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    q.lineJoin = 'round';
    const s = ce(n > 1 ? nf(o.cr) : nf(o[k[0]]));
    q.font = `800 ${s.length > 3 ? 38 : 46}px ${FN}`;
    q.lineWidth = 9;
    q.strokeStyle = 'rgba(6,8,30,.75)';
    q.strokeText(s, 0, -146);
    q.shadowColor = 'transparent';
    q.fillStyle = '#fff';
    q.fillText(s, 0, -146);
    if (n > 1) {
      q.font = `800 27px ${FN}`;
      q.lineWidth = 7;
      q.strokeText(ce('+2 çip'), 0, -112);
      q.fillText(ce('+2 çip'), 0, -112);
    }
    q.restore();
  });
  if (l.flat().every(Boolean)) e.tam = 1;
  return e;
}
function drawWheel() {
  const e = $('wheel');
  if (!e) return;
  const q = e.getContext('2d'),
    t = performance.now() / 1000,
    A = Math.PI / 4,
    TP = Math.PI * 2;
  if (!disk || !disk.tam) disk = carkDisk();
  q.clearRect(0, 0, 720, 760);
  q.save();
  q.translate(360, 396);
  /* arkadaki ışık demeti */
  q.save();
  q.rotate(calm ? 0 : t * 0.15);
  for (let i = 0; i < 12; i++) {
    q.rotate(TP / 12);
    const d = q.createRadialGradient(0, 0, 250, 0, 0, 362);
    d.addColorStop(0, wait ? 'rgba(255,207,82,.6)' : 'rgba(127,120,255,.45)');
    d.addColorStop(1, 'rgba(127,120,255,0)');
    q.fillStyle = d;
    q.beginPath();
    q.moveTo(0, 0);
    q.arc(0, 0, 362, -0.13, 0.13);
    q.fill();
  }
  q.restore();
  /* metal çerçeve */
  const hk = (r, a, b, c) => {
    const d = q.createLinearGradient(-r, -r, r, r);
    d.addColorStop(0, a);
    d.addColorStop(0.35, b);
    d.addColorStop(0.55, a);
    d.addColorStop(1, c);
    q.fillStyle = d;
    q.beginPath();
    q.arc(0, 0, r, 0, TP);
    q.fill();
  };
  q.fillStyle = 'rgba(0,0,10,.45)';
  q.beginPath();
  q.arc(0, 10, 338, 0, TP);
  q.fill();
  hk(336, '#fff1b8', '#f0a01c', '#7a3d04');
  hk(328, '#5a2c9c', '#2a1160', '#150735');
  hk(300, '#fff1b8', '#d98a12', '#8a4604');
  q.save();
  q.rotate(wa);
  q.drawImage(disk, -320, -320);
  /* kazanan dilim yanıp söner */
  if (wk && t - wk.t < 2.6) {
    q.globalAlpha = 0.5 * Math.abs(Math.sin((t - wk.t) * 7)) * (1 - (t - wk.t) / 2.6);
    q.fillStyle = '#fff';
    q.beginPath();
    q.moveTo(0, 0);
    q.arc(0, 0, 292, wk.i * A, wk.i * A + A);
    q.fill();
    q.globalAlpha = 1;
  }
  q.restore();
  /* cam parlaması */
  const cm = q.createLinearGradient(0, -292, 0, 60);
  cm.addColorStop(0, 'rgba(255,255,255,.26)');
  cm.addColorStop(1, 'rgba(255,255,255,0)');
  q.fillStyle = cm;
  q.beginPath();
  q.ellipse(0, -110, 235, 170, 0, 0, TP);
  q.fill();
  /* ampuller */
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TP,
      y = calm ? 1 : wait ? (Math.floor(t * 16) + i) % 3 == 0 : (Math.floor(t * 2.4) + i) % 2 == 0,
      x0 = Math.cos(a) * 314,
      y0 = Math.sin(a) * 314;
    if (y) {
      const d = q.createRadialGradient(x0, y0, 2, x0, y0, 22);
      d.addColorStop(0, 'rgba(255,240,180,.95)');
      d.addColorStop(1, 'rgba(255,190,60,0)');
      q.fillStyle = d;
      q.fillRect(x0 - 22, y0 - 22, 44, 44);
    }
    q.fillStyle = y ? '#fffbe2' : '#a87a3a';
    q.beginPath();
    q.arc(x0, y0, 8, 0, TP);
    q.fill();
  }
  /* göbek: çalışan küçük saat */
  hk(64, '#fff1b8', '#f0a01c', '#7a3d04');
  hk(52, '#ffffff', '#dfe8ff', '#8fa4d8');
  q.strokeStyle = '#1a1446';
  q.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    q.save();
    q.rotate((i * TP) / 12);
    q.lineWidth = i % 3 ? 3 : 6;
    q.beginPath();
    q.moveTo(0, -45);
    q.lineTo(0, i % 3 ? -40 : -36);
    q.stroke();
    q.restore();
  }
  for (const [u, k, v, c] of [
    [20, 8, t * 0.1, '#1a1446'],
    [33, 5, t * 1.2 + wa * 0.5, '#e01f4f'],
  ]) {
    q.save();
    q.rotate(v);
    q.lineWidth = k;
    q.strokeStyle = c;
    q.beginPath();
    q.moveTo(0, 6);
    q.lineTo(0, -u);
    q.stroke();
    q.restore();
  }
  q.fillStyle = '#e01f4f';
  q.beginPath();
  q.arc(0, 0, 7, 0, TP);
  q.fill();
  /* ibre: dilim geçtikçe seker */
  wvur *= 0.86;
  q.translate(0, -342);
  q.rotate(-wvur * 0.35);
  q.shadowColor = 'rgba(0,0,20,.6)';
  q.shadowBlur = 12;
  q.shadowOffsetY = 6;
  const pg = q.createLinearGradient(-36, 0, 36, 0);
  pg.addColorStop(0, '#ff8a9b');
  pg.addColorStop(0.5, '#ff2f55');
  pg.addColorStop(1, '#93092c');
  q.fillStyle = pg;
  q.strokeStyle = '#fff1b8';
  q.lineWidth = 6;
  q.lineJoin = 'round';
  q.beginPath();
  q.moveTo(-36, -34);
  q.lineTo(36, -34);
  q.lineTo(0, 74);
  q.closePath();
  q.fill();
  q.shadowColor = 'transparent';
  q.stroke();
  q.fillStyle = 'rgba(255,255,255,.55)';
  q.beginPath();
  q.moveTo(-24, -26);
  q.lineTo(4, -26);
  q.lineTo(-6, 26);
  q.fill();
  q.restore();
}
/* çark ekranı açıkken ışıklar yanıp söner */
let cdA = 0;
function carkDon() {
  const n = ++cdA;
  let s = 0;
  (function f(t) {
    if (n != cdA || cur != 'wheel' || $('sheet').hidden) return;
    if (!wait && (!s || t - s > 40)) {
      s = t;
      drawWheel();
    }
    requestAnimationFrame(f);
  })(0);
}
const pickW = () => {
  let r = Math.random() * 100,
    i = 0;
  while (i < 7 && (r -= WH[i][1]) >= 0) i++;
  return i;
};
function spin() {
  const i = pickW(),
    A = Math.PI / 4;
  wait = 1;
  $('spin').disabled = true;
  audio();
  const a0 = wa % (Math.PI * 2),
    to = -Math.PI / 2 - (i + rnd(0.8, 0.2)) * A,
    a1 = to + Math.PI * 2 * (6 + Math.ceil((a0 - to) / (Math.PI * 2))),
    t0 = performance.now(),
    D = calm ? 500 : 3800;
  let last = 0;
  (function f() {
    const t = cl((performance.now() - t0) / D),
      k = 1 - (1 - t) ** 3;
    wa = lerp(a0, a1, k);
    const n = Math.floor(wa / A);
    if (n != last) {
      last = n;
      wvur = 1;
      sfx('tick');
      buzz(8);
    }
    drawWheel();
    if (t < 1) requestAnimationFrame(f);
    else {
      wait = 0;
      wk = { i, t: performance.now() / 1000 };
      give(WH[i][0]);
    }
  })();
}
$('bS').innerHTML = I('shield', 24) + '<span>Kalkan<em></em></span>';
$('bF').innerHTML = I('ice', 24) + '<span>Dondur<em></em></span>';
$('bM').innerHTML = I('mag', 24) + '<span>Mıknatıs<em class="c">−10 sn</em></span>';
