/* ---------- dil ve ülke ----------
   Oyunun kendi yazıları Türkçedir. Dil başka seçilirse ekrana çıkan yazılar diller.js'teki satırlarla çevrilir;
   Türkçede bu dosya hiçbir şeye dokunmaz. Çevirisi olmayan yazı İngilizce çıkar */
const DILLER = { tr: 'Türkçe', en: 'English', es: 'Español', pt: 'Português', fr: 'Français', de: 'Deutsch', it: 'Italiano', nl: 'Nederlands', ru: 'Русский', ja: '日本語', ko: '한국어', zh: '简体中文', ar: 'العربية' };
const dil = (() => {
  if (DILLER[sv.dil]) return sv.dil;
  const k = (navigator.language || 'tr').slice(0, 2).toLowerCase();
  return DILLER[k] ? k : 'en';
})();
/* yalnız İngilizcesi olanlar: tabelalar, ekran okuyucu ve yayından önce kalkacak deneme yazıları */
const SZ = {
  TURBO: 'TURBO', SÜREN: 'TIME IS', DOLUYOR: 'RUNNING', SAAT: 'CLOCK', TAMİRİ: 'REPAIR', ZAMAN: 'TIME', 'AL SAT': 'TRADE', GECE: 'NIGHT', TAMİR: 'REPAIR', BORÇ: 'DEBT', REHİN: 'PAWN',
  'Klavyede ok tuşları; 1 kalkan, 2 dondurucu, 3 mıknatıs, P duraklat.': 'Keyboard: arrow keys; 1 shield, 2 freeze, 3 magnet, P pause.',
  'Reklam yeri': 'Ad', 'Asıl oyunda burada reklam oynar. Prototipte sadece kısa bir bekleme var.': 'An ad plays here in the final game. For now there is only a short wait.', 'Deneme olarak ekle': 'Add as trial',
  'Fiyatlar deneme amaçlı. Bu sürümde gerçek ödeme yok.': 'Prices are for testing. No real payments in this version.', 'Özel karakterler her koşuda %25 fazla kredi kazandırır. Fiyatlar deneme amaçlı, gerçek ödeme yok.': 'Special characters earn 25% more credits every run. Prices are for testing, no real payments.',
  'Arkadaşlarınla yarış': 'Race your friends', 'Google ile gir': 'Sign in with Google', 'Apple ile gir': 'Sign in with Apple', 'Şimdi değil': 'Not now', 'Giriş yapınca': 'By signing in you accept the', 'gizlilik metni': 'privacy policy', 'geçerli olur.': '.', 'Çıkış yap': 'Sign out',
  'Paylaşım açılamadı.': "Couldn't open sharing.", 'Listen dolu, önce birini çıkar.': 'Your list is full, remove someone first.', 'Arkadaşına gönder': 'Send to a friend', 'Zaman İzi kilidi': 'Time Trail lock',
  'Telefona kur': 'Install on your phone', 'Ana ekranına kendi simgesiyle eklenir.': 'Adds an icon to your home screen.', 'Tarayıcının menüsünü aç, Ana ekrana ekle veya Uygulamayı yükle seçeneğine bas.': 'Open the browser menu and tap Add to Home screen or Install app.', "Safari'de Paylaş düğmesine bas, sonra Ana Ekrana Ekle'yi seç. Kurulan oyun yeni bir kayıtla başlar.": 'Tap Share in Safari, then Add to Home Screen. The installed game starts with a new save.', 'Clock Chasers telefonuna kuruldu': 'Clock Chasers is installed',
  'Oyun alanı': 'Game area', 'Kronos Çipi': 'Kronos Chips', Kredi: 'Credits', 'Kredi çarpanı': 'Credit multiplier', 'Bugün gösterme': 'Hide today', 'Önceki karakter': 'Previous character', 'Sonraki karakter': 'Next character', Duraklat: 'Pause', Kapat: 'Close', 'Takma ad': 'Nickname',
};
/* kalıplar: [desen, karşılık]. $1 olduğu gibi, {1} çevrilerek, [tekil|çoğul:1] sayıya göre yazılır */
const KRL = [
  ['^([\\d.]+) adet$', 'x$1'],
  ['^(\\d) \\+ (\\d) bin$', '$1 + $2k'],
  ['^%(\\d+)$', '$1%'],
  ['^(Sende) var$', '{1}'],
  ['^(kredi), (x.+)$', '{1}, $2'],
  ['^(x2 bileti kullan|Reklam izle), \\+([\\d.]+ kredi)$', '{1}, +{2}'],
  ['^(Müzik|Ses Efektleri) (?:aç kapa|kıs|düzeyi|aç)$', '{1}'],
  ['^Oyundaki fiyatı (\\S+?)\\. Bu prototipte ödeme alınmaz, kart istenmez\\. İçeriğini denemek için ücretsiz ekleyebilirsin: (.+)\\.$', 'In-game price $1. No payment or card is needed in this version. You can add it for free to try it: {2}.'],
  ['^Arkadaşın ([\\d.]+) m koştu\\. Onu geçebilir misin\\?$', 'Your friend ran $1 m. Can you beat them?'],
  ['^(.+) listeden çıkar$', 'Remove $1 from the list'],
];
if (dil != 'tr') {
  for (const d of ['en', dil]) CVR[d][0].split('\n').forEach((y, i) => (SZ[SZT[i]] = y));
  const k = CVR[dil][1].split('\n');
  KRL.unshift(...KLP.map((d, i) => [d, k[i]]));
  KRL.push(['^(\\d+)\\. (.+)$', '$1. {2}']);
}
KRL.forEach((q) => (q[0] = new RegExp(q[0])));
const cogul = new Intl.PluralRules(dil);
const kalip = (k, m) =>
  k
    .replace(/\[([^\]]+):(\d)\]/g, (_, l, i) => {
      const f = l.split('|'),
        t = cogul.select(+m[i].replace(/[+.]/g, ''));
      return f[t == 'one' ? 0 : f.length == 3 && t == 'few' ? 1 : f.length - 1];
    })
    .replace(/\$(\d)|\{(\d)\}/g, (_, a, b) => (a ? m[a] : ce(m[b])));
const ceB = new Map();
/* sayılar Türkçe biçimde gelir (28.345 ve 9,5); dilin kendi biçimine çevrilir */
const SAYB = { fr: ['\u202f', ','], ru: ['\u00a0', ','], en: [',', '.'], ja: [',', '.'], ko: [',', '.'], zh: [',', '.'], ar: [',', '.'] }[dil];
const sayiYaz = (s) => (SAYB ? s.replace(/\d{1,3}(?:\.\d{3})+(?![\d])|\d+,\d+/g, (n) => (n.includes(',') ? n.replace(',', SAYB[1]) : n.replace(/\./g, SAYB[0]))) : s);
function ceH(s) {
  if (SZ[s] != null) return SZ[s];
  for (const [d, k] of KRL) {
    const m = s.match(d);
    if (m) return kalip(k, m);
  }
  /* virgülle ayrılmış ödül listesi */
  if (s.includes(', ')) {
    const p = s.split(', '),
      y = p.map((q) => ceH(q));
    if (y.some((q, i) => q != p[i])) return y.join(', ');
  }
  return s;
}
/* çevir: Türkçede olduğu gibi döner */
let ceD = 0;
function ce(s) {
  if (dil == 'tr' || typeof s != 'string' || !s) return s;
  if (!ceD && ceB.has(s)) return ceB.get(s);
  ceD++;
  const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/),
    y = ceH(m[2].replace(/\s+/g, ' ').replace(/^REKORUN /, 'REKORUN  '));
  ceD--;
  /* sayı biçimi yalnız en dışta bir kez değişir */
  if (ceD) return m[1] + y + m[3];
  const r = m[1] + sayiYaz(y) + m[3];
  if (ceB.size > 3000) ceB.clear();
  ceB.set(s, r);
  return r;
}
/* sayfadaki yazılar değiştikçe çevrilir; ekrana basılmadan önce çalıştığı için Türkçesi görünmez */
if (dil != 'tr') {
  document.documentElement.lang = dil == 'zh' ? 'zh-CN' : dil;
  const son = new WeakMap(),
    dugum = (n) => {
      if (n.nodeType == 3) {
        const t = n.data;
        if (son.get(n) === t || !/[\p{L}\d]/u.test(t)) return;
        const p = n.parentElement;
        if (p && /^(SCRIPT|STYLE|OPTION)$/.test(p.tagName)) return;
        const y = ce(t);
        son.set(n, y);
        if (y != t) n.data = y;
      } else if (n.nodeType == 1) {
        const a = n.getAttribute('aria-label');
        if (a && n.ceA !== a) {
          n.ceA = ce(a);
          if (n.ceA != a) n.setAttribute('aria-label', n.ceA);
        }
        for (let c = n.firstChild; c; c = c.nextSibling) dugum(c);
      }
    };
  dugum(document.body);
  new MutationObserver((l) => {
    for (const m of l) {
      if (m.type == 'childList') m.addedNodes.forEach(dugum);
      else dugum(m.target);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label'] });
}
/* ---------- ülke ---------- */
const ULK = 'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS XK YE ZA ZM ZW'.split(' ');
const ulkeAd = (k) => {
  try {
    return new Intl.DisplayNames([dil], { type: 'region' }).of(k);
  } catch (e) {
    return k;
  }
};
const ulkeVar = (k) => ULK.includes(k);
const bayrak = (k) => (ulkeVar(k) ? `<em class="byr">${String.fromCodePoint(...[...k].map((c) => 127397 + c.charCodeAt(0)))}</em>` : '');
