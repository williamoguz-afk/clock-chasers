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
const it = (ic, t, d, b) =>
  `<div class="it">${I(ic, 34)}<div><b>${t}</b><i>${d}</i></div><div class="bt">${b}</div></div>`;
const on = (id, f) => {
  const e = $(id);
  if (e) e.onclick = f;
};
const geceye = () => 864e5 - ((Date.now() - new Date().getTimezoneOffset() * 6e4) % 864e5);
const PK = [
  ['Hoş Geldin paketi', '119,90', { ch: [2], cr: 25000, chip: 25, sh: 10, noads: 1 }, 'cart'],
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
];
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
  { cap: 2 },
  { cr: 2250 },
  { sh: 2 },
  { chip: 3 },
  { cr: 2500 },
  { tk: 1 },
  { cr: 2750 },
  { cap: 2 },
  { chip: 4, cr: 3000 },
  { cr: 3000 },
  { sh: 3 },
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
const SC = {
  shop() {
    const b = $('sb');
    if (tab == 0) {
      b.innerHTML =
        '<p>Fiyatlar tasarım dokümanından. Prototipte gerçek ödeme yok.</p>' +
        PK.map((p, i) => it(p[3], p[0], rs(p[2]), `<button class="pr" id="p${i}">₺${p[1]}</button>`)).join(
          '',
        );
      PK.forEach((p, i) => on('p' + i, () => pay(p[0], p[1], p[2])));
    } else if (tab == 2) {
      const tl = (t) => +t.replace(',', '.'),
        tek = (i) => tl(OZP.find((p) => p[2].ch.length == 1 && p[2].ch[0] == i)[1]);
      b.innerHTML =
        '<p>Özel karakterler her koşuda %25 fazla kredi kazandırır. Fiyatlar deneme amaçlı, gerçek ödeme yok.</p>' +
        OZP.map((p, i) => {
          const y = p[2].ch.filter((c) => !sv.own.includes(c)),
            top = p[2].ch.reduce((t, c) => t + tek(c), 0),
            kar = y.length == p[2].ch.length && y.length > 1 ? Math.round((1 - tl(p[1]) / top) * 100) : 0;
          return `<div class="oz${y.length ? '' : ' var'}"><div class="ozr">${p[2].ch.map((c) => `<canvas data-p="${c}"></canvas>`).join('')}</div><b>${p[0]}</b>${kar ? `<em>Ayrı ayrı almaktan %${kar} ucuz</em>` : ''}<i>${p[3]}</i><i>${rs({ ...p[2], ch: [] })}</i>${p[2].ch.includes(SOV) && p[2].ch.length == 1 && y.length ? `<i>Bedava yolu: ${SOVG} görev üçlüsü bitir (${Math.min(SOVG, sv.ts.g)} / ${SOVG}).</i>` : ''}<button class="go buy" id="oz${i}" ${y.length ? '' : 'disabled'}>${y.length ? '₺' + p[1] : 'Sende var'}</button></div>`;
        }).join('');
      document.querySelectorAll('[data-p]').forEach((e) => portrait(e, +e.dataset.p));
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
          sv.cr -= q[3];
          give({ [q[0]]: 1 });
        });
        on('a-' + q[0], () => ad(() => give({ [q[0]]: 1 })));
      }
      for (const k of ['m', 'k'])
        on('u-' + k, () => {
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
    const q = tasks(),
      c = SKIP[sv.ts.g % 3];
    const gl = gunluk();
    $('sb').innerHTML =
      `<h3>Bugünün görevleri</h3><p>Üçünü de bitirene +1 Kronos Çipi. ${hm(geceye())} sonra yenilenir.</p>` +
      gl
        .map((t, i) => {
          const p = sv.gn.p[i];
          return it(
            'cal',
            nf(t[1]) + ' ' + t[2],
            nf(p) + ' / ' + nf(t[1]),
            `<button class="pr f" disabled>${p >= t[1] ? 'Tamam' : '+' + nf(GO[i])}</button>`,
          ).replace(/<\/i>/, `</i><div class="pg"><u style="width:${(p / t[1]) * 100}%"></u></div>`);
        })
        .join('') +
      `<h3>Çarpan görevleri</h3><p>Üç görevi bitir, kredi çarpanın ${mul() < MAXMUL ? mulY() + ' yerine ' + mulY(Math.min(MAXMUL, mul() + ADIM)) + ' olsun' : 'en üstte: ' + mulY()}. En fazla ${mulY(MAXMUL)}. Günde bir görevi krediyle geçebilirsin.${sv.own.includes(SOV) ? '' : ` ${SOVG} üçlü bitirene Sonsuzluk Şövalyesi bedava (${sv.ts.g} / ${SOVG}).`}</p>` +
      q
        .map((t, i) => {
          const p = sv.ts.p[i],
            d = p >= t[1];
          return it(
            'list',
            nf(t[1]) + ' ' + t[2],
            nf(p) + ' / ' + nf(t[1]),
            d
              ? '<button class="pr f" disabled>Tamam</button>'
              : `<button class="pr" id="t${i}" ${sv.cr < c || sv.atla == today() ? 'disabled' : ''}>${sv.atla == today() ? 'Yarın geçilir' : nf(c) + ' krediye geç'}</button>`,
          ).replace(/<\/i>/, `</i><div class="pg"><u style="width:${(p / t[1]) * 100}%"></u></div>`);
        })
        .join('');
    q.forEach((t, i) =>
      on('t' + i, () => {
        sv.cr -= c;
        sv.atla = today();
        sv.ts.p[i] = t[1];
        audio();
        sfx('gate');
        done(t);
        redraw();
      }),
    );
  },
  me() {
    $('sb').innerHTML =
      `<p>${sv.own.length} / 20 karakter açık. ${sv.n} koşu, rekor ${nf(sv.best)} m.</p><div id="roster">` +
      CH.map(
        (c, i) =>
          `<button data-c="${i}" class="${i == sv.who ? 'on' : ''}"><canvas></canvas>${c.n}<small>${sv.own.includes(i) ? 'Açık' : c.iap ? 'Özel' : c.p < 0 ? '30 gün' : nf(c.p) + ' kredi'}</small></button>`,
      ).join('') +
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
              it(
                'cup',
                i + 1 + '. ' + nf(r.m) + ' m',
                r.d == today() ? 'bugün' : today() - r.d + ' gün önce',
                '',
              ),
            )
            .join('')
        : '<p>Henüz bitmiş koşu yok. İlk koşundan sonra en iyi 10 mesafen burada durur.</p>') +
      (sunVar() ? '' : '<p>Bu liste sadece bu cihazdaki koşuların.</p>');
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
      `<p>Gölge Ninja için 30 günün ödülünü topla: ${sv.cl.length} / 30. Kaçırdığın günler reklamla açılır.</p><div id="cal">` +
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
        return `<button data-d="${n}" class="${st}" ${ok || st == 'lock' ? 'disabled' : ''} aria-label="Gün ${n}: ${rs(o)}"><small>${n}</small>${I(ok ? 'cal' : st == 'miss' ? 'film' : k == 'ch' ? 'man' : RI[k], 22)}<span>${ok ? 'Alındı' : k == 'ch' ? 'Ninja' : k == 'cr' ? nf(o.cr) : Object.keys(o).length > 1 ? nf(o[k]) + ' + ' + o.cr / 1000 + ' bin' : o[k] + ' adet'}</span></button>`;
      }).join('') +
      '</div>';
    document.querySelectorAll('#cal button').forEach(
      (b) =>
        (b.onclick = () => {
          const n = +b.dataset.d,
            f = () => {
              if (sv.cl.includes(n)) return;
              sv.cl.push(n);
              give(D30[n - 1]);
            };
          b.className == 'miss' ? ad(f) : f();
        }),
    );
  },
  iz() {
    const l = left();
    $('sb').innerHTML =
      `<p>${sv.trs > 9 ? 'On adımın hepsini açtın.' : l ? 'Adımları sırayla aç. Kalan süre: ' + hm(l) + '.' : '48 saatlik süre doldu.'}</p>${l ? '' : '<button class="sec" id="zR">Test için baştan başlat</button>'}` +
      IZ.map((o, i) => {
        const q = o || { ch: [sv.own.includes(16) ? 15 : 16], noads: 1 },
          d = i < sv.trs;
        return it(
          d ? 'cal' : i == 3 ? 'lock' : RI[Object.keys(q)[0]] || 'glass',
          i + 1 + '. ' + rs(q),
          i == 3 ? 'Zincirin kilidi' : 'Ücretsiz',
          `<button class="pr ${i == 3 ? '' : 'f'}" id="z${i}" ${i != sv.trs || !l ? 'disabled' : ''}>${d ? 'Alındı' : i == 3 ? '₺59,90' : 'Al'}</button>`,
        );
      }).join('');
    on('zR', () => {
      sv.trs = 0;
      sv.tr0 = Date.now();
      save();
      redraw();
    });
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
      `<canvas id="wheel" width="660" height="690"></canvas><button class="go ${wheelFree() ? '' : 'ad'}" id="spin">${wheelFree() ? 'Ücretsiz çevir' : 'Reklam izle ve çevir'}</button><p style="text-align:center">${wheelFree() ? 'Günde bir kez ücretsiz.' : 'Sonraki ücretsiz hakka ' + hm(geceye()) + ' var.'}</p><div class="odds">${WH.map((w) => `<span>${rs(w[0])}</span><span>%${w[1]}</span>`).join('')}</div>`;
    drawWheel();
    on('spin', () => {
      if (wait) return;
      if (wheelFree()) {
        sv.wd = today();
        save();
        spin();
      } else ad(spin);
    });
  },
  set() {
    $('sb').innerHTML =
      `<div class="two"><button class="sec" id="oSnd">Ses: ${sv.snd ? 'açık' : 'kapalı'}</button><button class="sec" id="oTut">Öğretici: ${sv.tut ? 'açık' : 'kapalı'}</button></div>` +
      `<h3>Görüntü</h3><button class="sec" id="oGfx">Grafik: ${['eski 2B', 'orta', 'yüksek'][sv.gfx ?? 2]}</button>` +
      hesapHtml() +
      kurHtml() +
      `<h3>Denge ayarları</h3>${sunVar() ? '<p>Bu değerleri değiştirirsen koşuların arkadaş ligine girmez.</p>' : ''}` +
      SL.map(
        ([k, n, a, b, s, u]) =>
          `<label>${n}<output id="o-${k}">${sv.cfg[k]}${u}</output><input type="range" id="s-${k}" min="${a}" max="${b}" step="${s}" value="${sv.cfg[k]}"></label>`,
      ).join('') +
      `<button class="sec" id="sDef">Dokümandaki değerlere dön</button><h3>Test araçları</h3><p>Mağazayı ve takvimi beklemeden denemek için.</p><button class="sec" id="tC">100.000 kredi ve 50 çip ekle</button><button class="sec" id="tD">Takvimi 1 gün ilerlet</button><button class="sec" id="tR">Her şeyi sıfırla</button>`;
    SL.forEach(
      ([k, , , , , u]) =>
        ($('s-' + k).oninput = (e) => {
          sv.cfg[k] = +e.target.value;
          $('o-' + k).textContent = sv.cfg[k] + u;
          save();
        }),
    );
    hesapBagla();
    on('oGfx', () => {
      sv.gfx = [2, 0, 1][sv.gfx ?? 2];
      sv.kad = 0;
      save();
      location.reload();
    });
    on('kur', kur);
    on('oSnd', () => {
      sv.snd = sv.snd ? 0 : 1;
      save();
      audio();
      redraw();
    });
    on('oTut', () => {
      sv.tut = sv.tut ? 0 : 1;
      save();
      redraw();
    });
    on('sDef', () => {
      sv.cfg = { ...DEF };
      save();
      redraw();
    });
    on('tC', () => give({ cr: 100000, chip: 50 }));
    on('tD', () => {
      sv.off++;
      save();
      toast('Takvimde ' + Math.min(30, dayN()) + '. gün');
    });
    on('tR', () =>
      ask(
        'Sıfırlansın mı?',
        'Bu cihazdaki kredi, karakter, rekor ve ayarların hepsi silinir.',
        'Evet, sıfırla',
        () => {
          sv = NEW();
          sv.day0 = today();
          sv.tr0 = Date.now();
          save();
          cur = '';
          home();
        },
      ),
    );
  },
};
const SL = [
  ['start', 'Başlangıç süresi', 30, 120, 5, ' sn'],
  ['hit', 'Çarpma cezası', 5, 30, 1, ' sn'],
  ['speed', 'Koşu hızı', 70, 150, 5, '%'],
  ['drain', 'Sürenin akış hızı', 50, 200, 10, '%'],
];
const TT = {
  shop: 'Mağaza',
  task: 'Görevler',
  me: 'Karakterler',
  lig: 'En iyi koşular',
  cal: 'Giriş takvimi',
  iz: 'Zaman İzi',
  wheel: 'Zaman Çarkı',
  set: 'Ayarlar',
};
function redraw() {
  if (!cur || $('sheet').hidden) return;
  const y = $('sb').scrollTop;
  $('sT').textContent = TT[cur];
  $('wal').innerHTML =
    `<span>${I('coin', 18)}${nf(sv.cr)}</span><span>${I('bolt', 18)}${nf(sv.chip)}</span><span>${I('shield', 18)}${sv.sh}</span><span>${I('tick', 18)}${sv.tk}</span>`;
  $('tabs').hidden = cur != 'shop';
  $('tabs').innerHTML = [
    [2, 'Karakterler'],
    [0, 'Teklifler'],
    [1, 'Takviyeler'],
  ]
    .map(([i, t]) => `<button class="${i == tab ? 'on' : ''}" data-s="shop:${i}">${t}</button>`)
    .join('');
  SC[cur]();
  $('sb').scrollTop = y;
}
function drawWheel() {
  const e = $('wheel');
  if (!e) return;
  const q = e.getContext('2d'),
    r = 310,
    A = Math.PI / 4;
  q.clearRect(0, 0, 660, 690);
  q.save();
  q.translate(330, 370);
  q.fillStyle = '#ffd566';
  q.beginPath();
  q.arc(0, 0, r + 8, 0, 7);
  q.fill();
  q.rotate(wa);
  WH.forEach((w, i) => {
    q.beginPath();
    q.moveTo(0, 0);
    q.arc(0, 0, r - 6, i * A, i * A + A);
    q.fillStyle = i == 7 ? '#7a32d6' : i % 2 ? '#24356c' : '#33509c';
    q.fill();
    if (i == 7) {
      q.lineWidth = 10;
      q.strokeStyle = '#ffd566';
      q.stroke();
    }
    q.save();
    q.rotate(i * A + A / 2);
    q.textAlign = 'right';
    q.textBaseline = 'middle';
    q.fillStyle = i == 7 ? '#ffd566' : '#fff';
    q.font = `800 ${i == 7 ? 38 : 50}px ${FN}`;
    const o = w[0],
      k = Object.keys(o)[0],
      s =
        i == 7
          ? ['2.500 kredi', '+ 2 Çip']
          : k == 'cr'
            ? [nf(o.cr), 'kredi']
            : ['1', { sh: 'Kalkan', cap: 'Kapsül', fz: 'Dondurucu', chip: 'Çip' }[k]];
    q.fillText(s[0], r - 34, -20);
    q.font = `600 32px Saira,sans-serif`;
    q.fillText(s[1], r - 34, 22);
    q.restore();
  });
  q.fillStyle = '#fff';
  q.beginPath();
  q.arc(0, 0, 42, 0, 7);
  q.fill();
  q.fillStyle = '#0d1531';
  q.beginPath();
  q.arc(0, 0, 26, 0, 7);
  q.fill();
  q.restore();
  q.fillStyle = '#ff4a5c';
  q.beginPath();
  q.moveTo(296, 18);
  q.lineTo(364, 18);
  q.lineTo(330, 92);
  q.fill();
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
      sfx('tick');
      buzz(8);
    }
    drawWheel();
    if (t < 1) requestAnimationFrame(f);
    else {
      wait = 0;
      give(WH[i][0]);
    }
  })();
}
$('bS').innerHTML = I('shield', 24) + '<span>Kalkan<em></em></span>';
$('bF').innerHTML = I('ice', 24) + '<span>Dondur<em></em></span>';
$('bM').innerHTML = I('mag', 24) + '<span>Mıknatıs<em class="c">−10 sn</em></span>';
