# Clock Chasers (eski adları: Zaman Koşusu, Time Rush)

Tarayıcıda çalışan sonsuz koşu oyunu prototipi. Süren hem canın hem paran: saniye topla, hatanı ömründen öde, sıfıra vurmadan kaç.

Kurulum, derleme ve bağımlılık yok. Düz HTML, CSS ve JavaScript; görüntü 3B (WebGL, three.js) çiziliyor. 3B açılmayan cihazda eski Canvas 2D çizime döner. Ayarlar > Grafik ile de seçilir.

## Çalıştırma

- `index.html` dosyasını tarayıcıda aç. Hepsi bu.
- İstersen yerel sunucuyla: `python3 -m http.server 8000`, sonra `http://localhost:8000`

## Telefonda oynamak için GitHub Pages

1. Depoda **Settings > Pages** bölümünü aç.
2. **Deploy from a branch** seç, dal olarak `main`, klasör olarak `/ (root)` seçip kaydet.
3. Birkaç dakika sonra oyun `https://KULLANICI.github.io/DEPO/` adresinde açılır.

## Kontroller

| İşlem | Telefon | Klavye |
| --- | --- | --- |
| Şerit değiştir | Sağa / sola kaydır | Sol / sağ ok, A / D |
| Zıpla | Yukarı kaydır | Yukarı ok, W, boşluk |
| Eğil, havadayken hızlı in | Aşağı kaydır | Aşağı ok, S |
| Kalkan | Çift dokun | 1 |
| Dondurucu | Düğme | 2 |
| Mıknatıs | Düğme | 3 |
| Duraklat | Düğme | P, Esc |

## Dosyalar

Dosyalar modül değil, sırayla yüklenen düz script'ler ve ortak değişkenleri paylaşıyor. `index.html` içindeki sırayı bozma.

| Dosya | İçerik |
| --- | --- |
| `js/araclar.js` | Kısa yardımcı fonksiyonlar |
| `js/ayarlar.js` | Kayıt (localStorage) ve varsayılan denge değerleri |
| `js/veri.js` | 30 karakter (`kad: 1` kadın, `SIRA` gezinme sırası), 4 ortam, yükseltme süreleri |
| `js/durum.js` | Bir koşunun durumu (`S`) ve sıfırlanması |
| `js/parkur.js` | Engel ve kapı üretimi, hız, süre akışı |
| `js/gorevler.js` | Görevler ve kredi çarpanı |
| `js/oynanis.js` | Hareket, çarpışma, Solucan Deliği, öğretici, güçler |
| `js/akis.js` | Başlat, bitir, devam et, ana ekrana dön |
| `js/kontroller.js` | Dokunma ve klavye |
| `js/ses.js` | Müzik ve efektler (dosya yok, kodla üretiliyor) |
| `js/izdusum.js` | 3B noktayı ekrana çeviren çizim araçları |
| `js/cevre.js` | Gökyüzü, binalar, yol |
| `js/nesneler.js` | Kapı, engel, parça, çip, solucan deliği çizimleri |
| `js/karakterler.js` | Karakter çizimi, vitrin, tünel |
| `js/avci.js` | Zaman Avcısı |
| `js/simgeler.js` | Menü simgeleri |
| `js/oduller.js` | Ödül verme, reklam ve satın alma yer tutucuları |
| `js/ana-ekran.js` | Ana ekran |
| `js/ekranlar.js` | Mağaza, görev, takvim, çark, Zaman İzi, ayarlar |
| `js/three-paket.js` | three.js 3B kütüphanesi (MIT), hazır paket, elle değiştirme |
| `js/uc-sahne.js` | 3B motor: gökyüzü, şehir, ıslak yol, bitkiler, panolar, renk ayarı. Ortam renkleri `UCB` |
| `js/uc-karakter.js` | Ortak iskelet, duruşlar, Zaman Avcısı, mağaza resimleri ve dönen vitrin |
| `js/uc-kadin.js` | Kadın karakterlerin 3B modeli: vücut, yüz, sallanan saç, kıyafet |
| `js/uc-nesne.js` | 3B engeller, kapılar, parçalar, tünel, kamera |
| `yazi/` | Yazı tipleri: Chakra Petch ve Exo 2 (açık lisans) |
| `js/uygulama.js`, `manifest.json`, `ikon/` | Telefona kurulum. Oyun internetle açılır |
| `js/sunucu-ayar.js` | Sunucu adresi ve herkese açık anahtar. Boşken giriş, davet ve lig görünmez |
| `js/sunucu.js` | Google / Apple girişi, takma ad, davet, arkadaş ligi |
| `sunucu/kurulum.sql` | Supabase tabloları ve kuralları |
| `gizlilik.html` | Gizlilik metni (taslak) |
| `js/dongu.js` | Kare döngüsü, çizim sırası, koşu göstergeleri |

## Neyi nereden değiştirirsin

- **Başlangıç süresi, çarpma cezası, hız:** `ayarlar.js` içinde `DEF`
- **Hızın artışı:** `parkur.js` içinde `vel()`
- **Temiz koşu ödülü:** `oynanis.js` içinde `S.seri`, çarpmadan her 300 m'de +4 ile +10 sn
- **Süre her zaman normal akar** (saniyede 1 sn). Zorluk `parkur.js` içindeki hız kademelerinden (`KH`), sıklaşan engellerden (`ARA`) ve seyrekleşen süre ödüllerinden gelir.
- **Yoldaki zaman parçaları:** `ayarlar.js` içinde `PAR` (süre, kredi, aşırı yüklenme adedi), sıklığı `parkur.js` içinde `dizi()`
- **Kredi çarpanı sınırı:** `ayarlar.js` içinde `MAXMUL`
- **Karakter adı, fiyatı, rengi:** `veri.js` içinde `CH`
- **Görevler:** `gorevler.js` içinde `TK`, günlük görevler `GH`, ödülleri `GO`
- **Dişli ve sarkaç:** `parkur.js` içinde `gen()` (sıklık) ve `enine()` (hareket)
- **Paketler, çark oranları, takvim ödülleri:** `ekranlar.js` içinde `PK`, `OZP` (özel karakterler), `WH`, `D30`

### Kısa değişken adları

`S` o anki koşu, `sv` kalıcı kayıt demek.

| Ad | Anlamı |
| --- | --- |
| `S.t` | kalan süre |
| `S.d` | mesafe (m) |
| `S.x`, `S.y`, `S.lane` | konum, yükseklik, şerit |
| `S.o` | yoldaki nesneler |
| `S.sh`, `S.fz`, `S.mg`, `S.fv` | kalkan, dondurucu, mıknatıs, aşırı yüklenme için kalan saniye |
| `S.wt` | Solucan Deliği'nde kalan saniye |
| `S.cr` | koşuda biriken, çarpansız kredi |
| `sv.cr`, `sv.chip` | kredi, Kronos Çipi |
| `sv.own`, `sv.who` | açık karakterler, seçili karakter |

## Prototipte olmayanlar

- Gerçek reklam ve ödeme. `oduller.js` içindeki `ad()` kısa bir bekleme, `pay()` ücretsiz deneme.
- Dünya ve ülke sıralaması. Arkadaş ligi var, imkânsız rekorları sunucu reddeder ama bu hileyi tamamen önlemez.
- Güvenli kayıt. İlerleme tarayıcıda durur, oyuncu değiştirebilir.
- **EN SON YAPILACAK:** Ayarlar'daki test araçları (100.000 kredi, takvim ilerletme) ve denge ayarları yayından önce kaldırılacak. Şimdilik deneme için duruyor.

## Tasarımda açık kalan sorular

1. Çözüldü: kredi çarpanı x30 yerine en fazla x3 (her görev üçlüsü +0,25).
2. Çözüldü: Sonsuzluk Şövalyesi 25 görev üçlüsü bitince bedava açılır, mağazada da paketi var.
3. Çözüldü: mıknatıs yolda bedava çıkar, düğmeyle 10 saniyeye de açılır.
4. Çözüldü: sunucudaki hız / mesafe sınırı Solucan Deliği'ni hesaba katar.

## Akıcılık, aralık ve sürüm notu

- Grafik kalitesi 5 basamaktır (`UCK`, js/uc-sahne.js). Oyun uzun süre yavaşlarsa kendisi bir basamak iner, akıcı giderse sonraki koşuda geri çıkar; Ayarlar > Grafik düğmesi sıfırlar.
- Bütün 3B modeller açılışta bir kez hazırlanır (`ucIsit`). Yeni nesne eklersen `UCS` listesine kaç kopya gerektiğini yaz.
- Engel araları saniye cinsindendir (`ARA`, js/parkur.js). Hız arttıkça mesafe kendiliğinden açılır.
- Her yayında index.html içindeki `?v=` sayısını bir artır; telefonlar böylece eski dosyayı kullanmaz.
- Hız kademeleri `KD` (kaç metrede bir) ve `KH` (her kademenin hızı), js/parkur.js içindedir.
- Kod içinde `tax` adını taşıyan turuncu panel turbodur: süre vermez, 5 sn hız ve engel kırma verir.
- Sunucu yokken davet, `?meydan=metre` linkiyle çalışır; linkte sadece rekor vardır.
- Arkadaş listesi sunucusuzdur (js/sunucu.js): link `#m=metre&k=kimlik&a=ad` taşır, arkadaşlar telefondaki kayıtta (`sv.ark`) durur. `havai()` arkadaş geçilince çalışır.
- Satış yerleri: ana ekrandaki "Bugün ... ile ücretsiz koş" şeridi (`#gun`, 3. koşudan sonra, günde bir), oyun sonu kartı (`teklif()`), mağaza vitrini. Açılır pencere yok.
- Turbo yalnız turuncu panelden gelir. 90 zaman parçasının açtığı güç "Aşırı yüklenme"dir ve panellerin yanında açılmaz (`combo()`).
- Yuvarlak girdap yalnız Solucan Deliği'dir; mor ? öbür paneller gibi dik kapıdır.
