/* ---------- sunucu: oturum, takma ad, rekor, arkadaşlar ---------- */
const OTK = 'zaman-kosusu-oturum',
  DVK = 'zaman-kosusu-davet',
  PKK = 'zaman-kosusu-giris',
  sunVar = () => !!(SUN.adres && SUN.anahtar);
const oku = (k) => {
    try {
      return JSON.parse(localStorage.getItem(k) || 'null');
    } catch (e) {
      return null;
    }
  },
  yaz = (k, v) => {
    try {
      v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  };
let otu = sunVar() ? oku(OTK) : null,
  ben = null,
  lig = null,
  ligT = 0,
  yen = null;
const girdi = () => !!otu;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
async function ist(yol, govde, jeton) {
  const r = await fetch(SUN.adres + yol, {
    method: 'POST',
    headers: {
      apikey: SUN.anahtar,
      'Content-Type': 'application/json',
      ...(jeton ? { Authorization: 'Bearer ' + jeton } : {}),
    },
    body: JSON.stringify(govde || {}),
  });
  const t = await r.text();
  let j = null;
  try {
    j = t ? JSON.parse(t) : null;
  } catch (e) {}
  if (!r.ok) {
    const h = new Error((j && (j.message || j.msg)) || 'hata');
    h.kod = r.status;
    throw h;
  }
  return j;
}
const otuYaz = (j) => {
  otu = j ? { a: j.access_token, r: j.refresh_token, b: Date.now() + j.expires_in * 1000 } : null;
  yaz(OTK, otu);
};
function cikti() {
  otuYaz(null);
  ben = lig = null;
  ligT = 0;
}
/* aynı anda gelen istekler tek yenilemeyi bekler, yoksa yenileme jetonu iki kez harcanır */
function jeton() {
  if (!otu) return Promise.reject(new Error('oturum yok'));
  if (otu.b - Date.now() > 6e4) return Promise.resolve(otu.a);
  if (!yen)
    yen = ist('/auth/v1/token?grant_type=refresh_token', { refresh_token: otu.r })
      .then((j) => (otuYaz(j), j.access_token))
      .catch((e) => {
        if (e.kod >= 400 && e.kod < 500 && e.kod != 429) cikti();
        throw e;
      })
      .finally(() => (yen = null));
  return yen;
}
const cagir = async (ad, g) => ist('/rest/v1/rpc/' + ad, g, await jeton());

/* ---------- giriş (OAuth, PKCE) ---------- */
const b64 = (b) =>
  btoa(String.fromCharCode(...new Uint8Array(b)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
async function gir(kim) {
  try {
    const v = b64(crypto.getRandomValues(new Uint8Array(48))),
      c = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)));
    yaz(PKK, v);
    if (mode == 'dead') kosuKaydet();
    location.assign(
      SUN.adres +
        '/auth/v1/authorize?provider=' +
        kim +
        '&code_challenge=' +
        c +
        '&code_challenge_method=s256&redirect_to=' +
        encodeURIComponent(location.origin + location.pathname),
    );
  } catch (e) {
    toast('Giriş açılamadı. Sayfayı tarayıcıda açıp tekrar dene.');
  }
}
async function donus() {
  const q = new URLSearchParams(location.search),
    dv = q.get('davet'),
    kod = q.get('code'),
    hata = q.get('error'),
    my = q.get('meydan');
  if (dv && /^[a-z0-9]{8}$/.test(dv)) yaz(DVK, dv);
  if (my && /^\d{1,5}$/.test(my) && +my > 0) {
    rkHedef = +my;
    ask('Meydan okuma', 'Arkadaşın ' + nf(rkHedef) + ' m koştu. Onu geçebilir misin?', 'Koşmaya hazırım', () => {});
  }
  if (dv || kod || hata || my) history.replaceState(null, '', location.pathname);
  if (!sunVar()) return arkLink();
  const v = oku(PKK);
  if (kod && v) {
    yaz(PKK, null);
    try {
      otuYaz(await ist('/auth/v1/token?grant_type=pkce', { auth_code: kod, code_verifier: v }));
    } catch (e) {
      toast('Giriş tamamlanamadı, tekrar dene.');
    }
  } else if (hata) toast('Giriş yapılmadı.');
  if (girdi()) await hesap();
  else davetGoster();
}
async function hesap() {
  try {
    ben = await cagir('profilim');
  } catch (e) {
    if (!girdi()) toast('Oturumun kapandı, yeniden giriş yap.');
    return;
  }
  if (!ben) return adSor();
  await rekorYolla();
  davetGoster();
}

/* ---------- rekor ---------- */
const adil = () => Object.keys(DEF).every((k) => sv.cfg[k] == DEF[k]);
/* denge ayarıyla oynanan koşular sıralamaya girmez */
function rekorAday() {
  const m = Math.floor(S.d);
  if (!S.adil || m < 1 || (sv.aday && sv.aday.m >= m)) return;
  sv.aday = { m, s: Math.ceil(S.sn) };
  save();
}
async function rekorYolla() {
  if (!girdi() || !ben || !sv.aday || sv.aday.m <= ben.rekor) return;
  try {
    ben.rekor = await cagir('rekor_gonder', { p_metre: sv.aday.m, p_saniye: sv.aday.s });
    ligT = 0;
  } catch (e) {}
}

/* ---------- davet ---------- */
async function davetGoster() {
  const k = oku(DVK);
  if (!k || !sunVar()) return;
  try {
    const d = await ist('/rest/v1/rpc/davet_bak', { p_kod: k }, girdi() ? await jeton() : null);
    if (!d || (ben && ben.kod == k)) return yaz(DVK, null);
    if (mode != 'menu') return;
    const r = d.rekor ? d.ad + ' ' + nf(d.rekor) + ' m koştu, geçebilir misin?' : d.ad + ' seni yarışa çağırıyor.';
    if (ben)
      ask('Arkadaş daveti', r + ' Kabul edersen birbirinizin takma adını ve rekorunu görürsünüz.', 'Arkadaş ol', async () => {
        yaz(DVK, null);
        try {
          await cagir('arkadas_ol', { p_kod: k });
          ligT = 0;
          toast(d.ad + ' ile arkadaş oldunuz');
          open('lig');
        } catch (e) {
          yaz(DVK, k);
          toast('Olmadı, birazdan tekrar dene.');
        }
      });
    else ask('Meydan okuma', r, 'Koşmaya hazırım', () => {});
  } catch (e) {}
}
/* ---------- sunucusuz arkadaş listesi ----------
   Link: #m=metre&k=kimlik&a=takma ad. '#' sonrası internete gönderilmez, yalnızca linki açan telefonda okunur */
let rkHedef = 0;
const ADK = /^[a-zA-Z0-9çğıöşüÇĞİÖŞÜ _.-]{3,16}$/;
let adSonra = null;
async function davetEt() {
  if (sunVar() && !ben) return girGoster();
  if (!ben && !sv.ad) {
    adSonra = davetEt;
    return adSor();
  }
  const rk = ben ? ben.rekor : Math.max(sv.best, Math.floor(mode == 'dead' ? S.d : 0));
  if (!ben && !sv.kim) {
    sv.kim = Array.from({ length: 6 }, () => 'abcdefghijkmnpqrstuvwxyz23456789'[ri(32)]).join('');
    save();
  }
  const url = location.origin + location.pathname + (ben ? '?davet=' + ben.kod : '#' + new URLSearchParams({ m: rk, k: sv.kim, a: sv.ad, ...(sv.ulke ? { u: sv.ulke } : {}) })),
    text = ce(rk ? "Clock Chasers'ta " + nf(rk) + ' m koştum, önündeyim! Beni geçebilir misin?' : "Clock Chasers'ta yarışalım. Beni geçebilir misin?");
  try {
    if (navigator.share) await navigator.share({ title: 'Clock Chasers', text, url });
    else {
      await navigator.clipboard.writeText(text + ' ' + url);
      toast('Link kopyalandı, arkadaşına yapıştır');
    }
  } catch (e) {
    if (e.name != 'AbortError') toast('Paylaşım açılamadı.');
  }
}
/* arkadaşın linki açıldı: listeye ekle ya da rekorunu yenile */
function arkLink() {
  if (sunVar() || mode == 'run') return;
  const q = new URLSearchParams(location.hash.slice(1)),
    m = +q.get('m'),
    k = q.get('k') || '',
    ad = (q.get('a') || '').trim(),
    u = ulkeVar(q.get('u')) ? q.get('u') : '';
  if (!location.hash) return;
  history.replaceState(null, '', location.pathname + location.search);
  if (!(m >= 0 && m < 1e5) || m % 1 || !/^[a-z0-9]{6}$/.test(k) || !ADK.test(ad)) return;
  if (k == sv.kim) return toast('Bu senin linkin, arkadaşına gönder.');
  const e = sv.ark.find((r) => r.k == k);
  if (!e && sv.ark.length >= 50) return toast('Listen dolu, önce birini çıkar.');
  const yaz2 = () => {
    if (e) Object.assign(e, { ad, m, u, d: today() });
    else sv.ark.push({ k, ad, m, u, d: today() });
    save();
    toast(ad + (e ? ' güncellendi: ' : ' listene eklendi: ') + nf(m) + ' m');
    open('lig');
  };
  if (e) return yaz2();
  ask(ad + ' sana meydan okuyor', (m ? nf(m) + ' m koştu. ' : '') + 'Listene ekle, onun önüne geç!', 'Listeme ekle', yaz2);
}
addEventListener('hashchange', arkLink);
/* koşuda arkadaşın rekoru geçilince havai fişek */
function arkGec() {
  for (const r of sv.ark)
    if (r.m > 0 && S.d > r.m && !S.gec.includes(r.k)) {
      S.gec.push(r.k);
      pop(r.ad + ' geride kaldı!', Y, 1.15);
      havai();
    }
  if (rkHedef && !S.hg && S.d > rkHedef) {
    S.hg = 1;
    pop('Arkadaşını geçtin!', Y, 1.2);
    havai();
  }
}
/* sıradaki çizgi: kendi rekorun ya da önündeki en yakın arkadaş */
function siradaki() {
  let m = S.rec && S.rec > S.d - 5 ? S.rec : 0,
    ad = '';
  if (mode == 'menu' || S.tut) return { m: 0, ad };
  for (const r of sv.ark) if (r.m > S.d - 5 && (!m || r.m < m)) (m = r.m), (ad = r.ad);
  return { m, ad };
}

/* ---------- ekranlar ---------- */
function girGoster() {
  const m = Math.max(sv.best, Math.floor(S.d || 0) * (mode == 'dead'));
  $('gP').textContent = (m ? 'Rekorun ' + nf(m) + ' m. ' : '') + 'Giriş yap, rekorunu kaydet ve arkadaşlarınla yarış.';
  $('gA').hidden = !SUN.apple;
  $('gir').hidden = false;
}
/* ilk koşudan sonra bir kez sorulur */
function girSor() {
  if (!sunVar() || girdi() || sv.sordu) return;
  sv.sordu = 1;
  save();
  girGoster();
}
$('gG').onclick = () => gir('google');
$('gA').onclick = () => gir('apple');
$('gN').onclick = () => ($('gir').hidden = true);
function adSor() {
  $('aI').value = ben ? ben.ad : sv.ad;
  $('aH').textContent = '';
  $('aN').textContent = ben || !sunVar() ? 'Vazgeç' : 'Çıkış yap';
  $('adi').hidden = false;
}
$('aI').addEventListener('keydown', (e) => {
  e.stopPropagation();
  if (e.key == 'Enter') $('aY').click();
});
$('aN').onclick = () => {
  $('adi').hidden = true;
  adSonra = null;
  if (!ben && sunVar()) cikis();
};
$('aY').onclick = async () => {
  const a = $('aI').value.trim().replace(/\s+/g, ' ');
  if (!ADK.test(a)) return ($('aH').textContent = '3 ile 16 karakter arası harf veya rakam yaz.');
  if (!sunVar()) {
    sv.ad = a;
    save();
    $('adi').hidden = true;
    const f = adSonra;
    adSonra = null;
    if (cur == 'lig') redraw();
    return f && f();
  }
  $('aY').disabled = true;
  try {
    ben = await cagir('ad_sec', { p_ad: a });
    $('adi').hidden = true;
    ligT = 0;
    toast('Hoş geldin ' + ben.ad);
    await rekorYolla();
    redraw();
    davetGoster();
  } catch (e) {
    $('aH').textContent = 'Kaydedilemedi, tekrar dene.';
  }
  $('aY').disabled = false;
};
async function cikis() {
  try {
    await ist('/auth/v1/logout?scope=local', {}, await jeton());
  } catch (e) {}
  cikti();
  redraw();
  toast('Çıkış yapıldı');
}
const hesapSil = () =>
  ask(
    'Hesap silinsin mi?',
    'Takma adın, sıralamadaki rekorun ve arkadaş listen kalıcı olarak silinir. Bu cihazdaki kredi ve karakterlerin kalır.',
    'Evet, hesabımı sil',
    async () => {
      try {
        await cagir('hesap_sil');
        cikti();
        redraw();
        toast('Hesabın silindi');
      } catch (e) {
        toast('Silinemedi, tekrar dene.');
      }
    },
  );
async function ligAl() {
  if (!ben || Date.now() - ligT < 15000) return;
  ligT = Date.now();
  try {
    lig = await cagir('ligim');
  } catch (e) {
    ligT = Date.now() - 10000;
  }
  if (cur == 'lig') redraw();
}
function ligHtml() {
  if (!sunVar())
    return (
      `<div class="rekor"><canvas data-p="${sv.own.includes(sv.who) ? sv.who : 0}"></canvas><div><small>En iyi koşun</small><b class="num">${nf(sv.best)} m</b><i>Rekorunu arkadaşına gönder, onun önünde ol!</i><button class="go" id="lD">Rekorunu gönder</button></div></div>` +
      `<h3>${I('man', 24)}Arkadaşların</h3>` +
      (sv.ark.length
        ? [...sv.ark, { ben: 1, ad: sv.ad || 'Sen', m: sv.best, u: sv.ulke }]
            .sort((x, y) => y.m - x.m || (x.ben ? -1 : 1))
            .map(
              (r, i) =>
                `<div class="it kosu k${i}${r.ben ? ' me' : ''}"><span class="md num">${i + 1}</span><div><b>${esc(r.ad)}${r.ben && sv.ad ? ' (sen)' : ''}</b>${bayrak(r.u)}<i>${nf(r.m)} m${r.ben ? '' : r.m > sv.best ? ', önünde ' + nf(r.m - sv.best) + ' m var' : ', onu geçtin'}</i></div>${r.ben ? '' : `<button class="sec cks" data-ark="${esc(r.k)}" aria-label="${esc(r.ad)} listeden çıkar">Çıkar</button>`}</div>`,
            )
            .join('') + '<p>Arkadaşın yeni linkini gönderince rekoru burada yenilenir.</p>'
        : '<p>Liste boş. Linkini gönder; arkadaşın da kendi linkini sana atsın, açınca burada görünür.</p>') +
      `${sv.ad ? `<button class="sec" id="lA">Takma adın: ${esc(sv.ad)}</button>` : ''}<h3>${I('cup', 24)}En iyi 10 koşu</h3>`
    );
  if (!ben)
    return '<p>Giriş yap, arkadaşlarını davet et ve aynı listede yarışın.</p><button class="go" id="lG">Giriş yap</button>';
  return (
    '<h3>Arkadaş ligi</h3>' +
    (lig
      ? lig
          .map(
            (r, i) =>
              `<div class="it${r.ben ? ' me' : ''}">${I('cup', 34)}<div><b>${i + 1}. ${esc(r.ad)}${r.ben ? ' (sen)' : ''}</b><i>${r.rekor ? nf(r.rekor) + ' m' : 'Henüz rekoru yok'}</i></div><div class="bt">${r.ben ? '' : `<button class="sec" data-sil="${esc(r.kod)}" aria-label="${esc(r.ad)} arkadaşlıktan çıkar">Çıkar</button>`}</div></div>`,
          )
          .join('') + (lig.length < 2 ? '<p>Henüz arkadaşın yok. Davet linkini gönder, yarış başlasın.</p>' : '')
      : '<p>Sıralama yükleniyor.</p>') +
    '<button class="go" id="lD">Arkadaşını davet et</button><h3>Bu cihazdaki en iyi koşular</h3>'
  );
}
function ligBagla() {
  on('lG', girGoster);
  on('lD', davetEt);
  on('lA', () => {
    adSonra = null;
    adSor();
  });
  document.querySelectorAll('[data-ark]').forEach(
    (b) =>
      (b.onclick = () => {
        const r = sv.ark.find((q) => q.k == b.dataset.ark);
        ask('Listeden çıkar', r.ad + ' listenden silinir. Linkini tekrar açarsan geri gelir.', 'Çıkar', () => {
          sv.ark = sv.ark.filter((q) => q != r);
          save();
          redraw();
        });
      }),
  );
  document.querySelectorAll('[data-sil]').forEach(
    (b) =>
      (b.onclick = () => {
        const r = lig.find((q) => q.kod == b.dataset.sil);
        ask('Arkadaşlıktan çıkar', r.ad + ' ile artık birbirinizi listede görmezsiniz.', 'Çıkar', async () => {
          try {
            await cagir('arkadas_sil', { p_kod: r.kod });
            ligT = 0;
            ligAl();
          } catch (e) {
            toast('Olmadı, tekrar dene.');
          }
        });
      }),
  );
  ligAl();
}
const hesapHtml = () =>
  !sunVar()
    ? ''
    : '<h3>Hesap</h3>' +
      (ben
        ? `<p>${esc(ben.ad)} olarak giriş yaptın.</p><div class="two"><button class="sec" id="hA">Takma adı değiştir</button><button class="sec" id="hC">Çıkış yap</button></div><button class="sec" id="hS">Hesabımı sil</button>`
        : '<button class="sec" id="lG">Giriş yap</button>') +
      '<p><a href="gizlilik.html" target="_blank" rel="noopener">Gizlilik ve aydınlatma metni</a></p>';
function hesapBagla() {
  on('lG', girGoster);
  on('hA', adSor);
  on('hC', cikis);
  on('hS', hesapSil);
}
/* oyun sonunda sıradaki rakip */
function rakip() {
  if (!lig || !ben) return '';
  const m = Math.floor(S.d),
    r = lig.filter((q) => !q.ben && q.rekor > m).pop();
  return r ? ' ' + r.ad + ' ile aranda ' + nf(r.rekor - m) + ' m var.' : lig.length > 1 ? ' Arkadaşlarının hepsini geçtin!' : '';
}
