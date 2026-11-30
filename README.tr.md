# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 5.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce (PT), Almanca, Macarca**

Tarayıcıda eksiksiz bir ses üreteci: osilatörler, binaural, filtreler, efektler, piyano, analizörler ve işitme testleri.

**Canlı uygulama:** https://chiuta.github.io/FrequencyLaboratory/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Frequency Laboratory (uygulamanın başlığında v4.2.0), Web Audio API'ye dayanan, tek bir HTML dosyasındaki bir ses laboratuvarıdır. Ton üretecini, sentezi, efektleri, programlanabilir oturumları, mikrofon tabanlı ölçüm araçlarını ve bir frekans veritabanını (Solfeggio, Schumann, binaural, akort sistemleri vb.) bir araya getirir. Uygulama, tıbbi bir tedavi olmadığını ve frekans kategorilerinin bilgilendirme amaçlı olduğunu belirtir.

## Özellikler

Aşağıdaki özellikler arayüzde bölümler/kontroller olarak yer alır:

- **Üretim:** Osc A ve Osc B (sinüs, kare, üçgen, testere dişi), binaural mod (binaural Δ), hard sync, ADSR, portamento, filtreler (alçak/yüksek/bant geçiren, notch, shelf, peaking, comb), sweep, AM/izokronik modülasyon (ISO 2/6/10/40 Hz), beyaz/pembe/kahverengi gürültü.
- **Sentez ve efektler:** akorlar ve arpej, alt osilatör ve supersaw, FM, ring, auto-pan, drive/kompresör/5 bantlı EQ/gate/chorus/flanger/delay/reverb, vokal formant filtresi, LFO modülasyon matrisi, akor ilerleyişi çalıcısı, 8 adımlı step sequencer, Karplus-Strong, granüler sentezleyici, looper, akort sistemleri (12-TET, just, Pisagor, 19-TET, 31-TET, raga, gamelan vb.).
- **Piyano ve MIDI:** klavye, yazılan notalar (örn. A4), tap tempo, MIDI IN (Web MIDI, yalnızca bunu destekleyen tarayıcılarda), MIDI eşlemeleri.
- **Analiz:** osiloskop, FFT spektrumu, spektrogram, histogram, faz osiloskobu (Lissajous), 1/3 oktav RTA, tahmini THD, mikrofonlu akort aleti, kalibrasyonlu SPL ölçer, CSV dışa aktarımlı oda ölçümü (room sweep).
- **Testler:** kanal tanımlama, polarite, dürtü/chirp, hoparlör alıştırma, etkileşimli odyogram (PNG dışa aktarımı), "frekansı tanı" oyunu, notch maskelemeli kulak çınlaması eşleştirici, "sivrisinek" tonları.
- Prosedürel olarak üretilen **ortam sesleri** (yağmur, okyanus, rüzgâr, ateş, orman).
- **Oturumlar:** çapraz geçişli programlanabilir aşamalar, Meditasyon / Uyku / Solfeggio şablonları, solmalı uyku zamanlayıcısı, ön kayıtlı (pre-roll) 16 bit WAV kaydı.
- **Veriler:** kullanıcı ön ayarları, sık kullanılanlar, JSON dışa/içe aktarma, geri al/yinele, URL ile yapılandırma paylaşımı, WAV/JSON paylaşımı (Web Share), renk temaları (Phosphor, Amber, Blue, Mono), Wake Lock, öğretici.
- 8 dilde arayüz (RO, EN, FR, IT, ES, PT, DE, HU); önce kaydedilen dil, ardından tarayıcı dili kullanılır (aksi halde EN) ve dil seçicisiyle yapılan seçim korunur. Yardım (ELI5), kullanım notları, öğretici, değişiklik günlükleri ve frekans kataloğu (adlı ve açıklamalı yaklaşık 230 giriş) 8 dilin hepsinde bulunur; yaklaşık 800 metnin eskiden yalnızca İngilizce olduğu Rumence sürüm ise artık çevrilmiştir; özel adlar, biçimler/kodlar ve müzikal kipların standart adları olduğu gibi bırakılmıştır. RO ve EN dışındaki çeviriler otomatiktir ve anadili konuşanlarca doğrulanmamıştır.

## Kullanım kılavuzu

1. Sayfayı açın ve gerekirse öğreticiyi izleyin (`★ TUTORIAL`).
2. "Osc A" içinde frekansı ve dalga biçimini ayarlayın; "master" ses seviyesini başlangıçta %20'nin altında tutun (uygulamadan uyarı).
3. `START ▶` (veya Boşluk) düğmesine basın; `STOP ◼` durdurur; `PANIC ✕` (veya `P`) anında durdurur.
4. Binaural için "Osc B"yi başlatın, "binaural modu" etkinleştirin ve "binaural Δ" değerini ayarlayın; kulaklık kullanın.
5. Modül çubuğundaki bölümleri keşfedin (Akorlar, Efektler, Piyano, RTA, Odyogram, Ortam, Ön ayarlar, Veritabanı vb.).
6. Kısayollar: Boşluk başlat/durdur, `P` panik, `R` kayıt, `↑/↓` A frekansı ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` dalga biçimi, `[` / `]` ana ses seviyesi ∓%5, `S` notaya yapıştır, `D` drone, `?` kısayol listesi, `Esc` kapatır.
7. Kayıt: `▶ START RECORDING`, ardından `↓ DOWNLOAD WAV`.
8. Ön ayarlar: bir adla kaydedin, ardından yedekleme için `↑ EXPORT JSON` ve geri yükleme için `↓ IMPORT JSON` kullanın (içe aktarma mevcut ön ayarlarla birleştirilir).
9. Mikrofon (SPL, akort aleti, mikrofonlu RTA, room sweep) yalnızca istek üzerine etkinleştirilir; tarayıcı izin ister.

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage`, `frequencylaboratory.` önekli anahtarlar (dil, tema, ön ayarlar, sık kullanılanlar, MIDI eşlemeleri, modül sırası/durumu, tanıtım işaretleri). Site verilerini temizlemek ön ayarları siler; yedekleme için JSON dışa aktarımını kullanın.
- **Ağ:** uygulama hiçbir `fetch` isteği yapmaz ve harici betik veya yazı tipi yüklemez. Sayfadaki CSP, `connect-src` değerini `'self'` ile sınırlar. Bağlantılar (Buy Me a Coffee, alexio.tf, creativecommons.org) yalnızca tıklandığında açılan köprülerdir.
- Mikrofon yalnızca izin verildikten sonra yerel olarak kullanılır; uygulama sesi hiçbir yere göndermez.

## Sorumluluk reddi

Bilgilendirme/eğitim amaçlı içerik. Uygulama tıbbi bir cihaz veya tedavi değildir ve tıbbi tavsiyenin yerini tutmaz (kulak çınlaması, ağrı veya işitme sorunları dahil). "Solfeggio", "Schumann" frekanslarının, binaural/izokronik ritimlerin ve arayüzde "Pain Relief" veya "Peak Performance" adlı ön ayarların bir terapi olarak bilimsel doğrulaması ve kanıtlanmış bir tıbbi etkisi yoktur (ön ayar adları gösterge niteliğindeki etiketler olarak korunmuştur; arayüz, sorumluluk reddini bunların yanında, arayüz dilinde gösterir); sayfanın kendisi de ön ayarlar panelinde uyarır. Düşük ses seviyesi kullanın (başlangıçta %20'nin altı), özellikle kulaklıkla; yüksek ses seviyesinde yüksek frekanslardan kaçının. Odyogram, tıbbi bir odyogramın yerini tutmaz. İşitme testi ve güvenlik notları ile frekans kataloğundaki açıklamalar (kaynaklarında terapötik iddialar taşıyan solfeggio, beyin dalgası, Schumann vb.) otomatik olarak çevrilmiştir ve bir uzman tarafından gözden geçirilmesi gerekir.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet gerektirmez. MIDI yalnızca Web MIDI'nin bulunduğu yerlerde (örn. masaüstü Chrome) çalışır ve mikrofon erişimi güvenli bir bağlam gerektirir (tarayıcıya bağlı olarak HTTPS veya yerel bir dosya).

## Lisans

MIT — LICENSE dosyasına bakın

## Denetim

2026-10-11 (3. tur): denetimle eklenen etiketler ve sorumluluk reddi RO/EN çevrilmiştir (anadili konuşanlarca gözden geçirilmeleri gerekir); Pain Relief / Peak Performance / Solfeggio ön ayarlarının yanında "kanıtlanmış tıbbi etki yoktur" sorumluluk reddi.

2026-10-10: doğrulandı (kodda ağ isteği yok, CSP `connect-src 'self'`); kontroller için erişilebilir adlar, kontrast, alt bilgide uyarı eklendi.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Frequency Laboratory, tek dosyalık bir Web Audio araç takımıdır: osilatörler ve binaural vuruşlar, filtreler ve efektler, piyano/MIDI, sequencer, analizörler (FFT, RTA, faz osiloskobu), mikrofon tabanlı SPL ve oda ölçümü, işitme testleri, ortam sesleri, programlanabilir oturumlar, WAV kaydı ve bir frekans veritabanı. 8 dilde arayüz (RO, EN, FR, IT, ES, PT, DE, HU). Durum localStorage'da tutulur (`frequencylaboratory.` anahtarları); uygulama ağ isteği yapmaz (CSP `connect-src 'self'`). Tıbbi bir cihaz değildir.

## İşitme koruması ve ses sınırlayıcı (5.1.0)

Başlangıçta onaylı bir uyarı ("Anlıyorum — sesi etkinleştir") görünür: o zamana kadar ses çıkışı kapalıdır. Yerleşik bir **ses sınırlayıcı** (işitme testi dahil, hoparlörlere/kulaklıklara gönderilen tüm ses için bir tavan) bulunur: varsayılan −6 dB, başlıktaki "LIMIT … dB" hapından −30 dB ile 0 dB arasında ayarlanabilir; sınır `localStorage` içinde (`frequencylaboratory.volcap`) saklanır, onay ise yalnızca oturum için. "Master" ses seviyesi sınırın içinde kalır; kaydedilen dosyalar (WAV) etkilenmez. Tıbbi bir cihaz değildir ve işitme güvenliğini garanti etmez: cihaz ses seviyesini en düşükte başlatın.

## Ayrıca bakın: FrequencyLaboratory

**FrequencyLaboratory** (bu uygulama) ve **Frequency Laboratory (generator-frecvente)** aynı kod tabanını paylaşır ve büyük ölçüde örtüşür. FrequencyLaboratory daha yeni, daha eksiksiz sürümdür (modüler sistem, profiller, analiz araçları); generator-frecvente klasik tek panelli arayüzü korur ve sahne kütüphanesine (binaural aşama dizileri) sahiptir. İki uygulama birleştirilmedi; ayrı depolama anahtarları (kendi önekleri) kullanırlar ve bir bağlantı (`#state=`) aracılığıyla birbirlerine yapılandırma aktarabilirler. generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Basit üreteç modu ve sahne kütüphanesi (v5.2.0)

**"Basit üreteç modu"** düğmesi (hızlı gezinmenin üzerinde), yalnızca klasik üreteç [generator-frecvente](https://chiuta.github.io/generator-frecvente/) panellerini (A/B osilatörleri, ekran, master, filtre, modülasyon, gürültü, kayıt, oturumlar, kullanıcı ön ayarları, ölçüm, ön ayar kütüphanesi, akorlar, efektler, piyano, faz osiloskobu, RTA, testler, odyogram, ortam sesleri, kulak çınlaması, veritabanı, davul, sequencer, looper, granüler, vokoder, çok bantlı kompresör) ve yeni sahne kütüphanesini gösterir. Geri kalan her şey (modüler patch, sentez laboratuvarları, analizörler vb.) **kaldırılmaz, gizlenir**: istediğiniz zaman tam moda dönebilirsiniz. Seçim hatırlanır (`frequencylaboratory.simple`).

**Sahne kütüphanesi** (mantığı generator-frecvente'den kopyalanmıştır) 6 yerleşik sahne ve kendi sahnelerinizi barındırır: arama, oturumlara yükleme, çalıştırma, dışa/içe aktarma (`gf-scenes` JSON paketi), plan CSV'si ve **generator-frecvente ile uyumlu** kısa bir paylaşım kodu `GF1.…`. Sahneler yalnızca frekans ve binaural vuruş dizileridir: bilgilendirme ve deneme amaçlıdır, tedavi değildir.

İşitme koruması uyarısı ve ses sınırlayıcı her iki modda da çalışır (panellere değil, sayfanın `AudioContext` nesnesine etki ederler). generator-frecvente değiştirilmeden kendi adresinde kullanılabilir durumda kalır; iki uygulama hâlâ ayrıdır. Çeviriler: yeni metinler Rumence ve İngilizce yazılmıştır; FR/IT/ES/PT/DE/HU çevirileri (uygulamanın çeviri tablosuna satır olarak eklenmiştir) makine çevirisidir, anadili konuşanlarca doğrulanmamıştır.

## Geçmiş / Değişiklik günlüğü

- **5.2.0 — 2026-10-27:** "Basit üreteç modu" (yalnızca generator-frecvente panelleri, hatırlanır) + sahne kütüphanesi (6 yerleşik, kendi sahneleriniz, dışa/içe aktarma, plan CSV, `GF1.` paylaşım kodu); her iki modda işitme uyarısı ve sınırlayıcı; yeni test dosyası; CHANGELOG.md (önceki: v5.1.0).
- **5.1.0 — 2026-10-27:** ilk sesten önce onaylı işitme koruması uyarısı + ses sınırlayıcı (tavan, varsayılan −6 dB, ayarlanabilir); FrequencyLaboratory için "ayrıca bakın" notu; Status/Offline satırları; CHANGELOG.md (önceki: v5.0.0).
- **4.3.9 — 2026-10-22:** Dokunma hedefleri: ELI5 "?" rozetleri 24×24 px'e ulaşır (kaba işaretçilerde 44 px). 360 ve 1366 px'te yeniden denetim (başlangıç durumu, genişletilmiş bölümler, gizli paneller): 24 px'in altında hedef ve 12 px'in altında metin kalmadı.

### 4.3.13 — 2026-10-23

- Düzeltme: yanlış türde alanlara sahip kullanıcı ön ayarları (örn. dize `freqA`, eksik `beatRate`) artık ön ayarlar panelini bozmaz; CSP karması yeniden hesaplandı.

### 4.3.12 — 2026-10-23

- Düzeltme: localStorage içindeki `module_order_v1` veya `midi_mappings` bozuk olduğunda (nesne/`null`/sayı) başlangıç artık başarısız olmaz; CSP karması yeniden hesaplandı.

### 4.3.11 — 2026-10-23

- İletişim kutuları: yerel `alert`/`confirm`/`prompt` kutuları, aynı davranışa sahip erişilebilir, çevrilmiş `FFF.dialog` iletişim kutularıyla (klavye, odak tuzağı, Escape) değiştirildi (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Dokunma hedefleri/metin uygulamada düzeltildi.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, clickjacking karşıtı koruma.

### 4.3.6 — 2026-10-22

`frequencylaboratory.` önekli kendi `localStorage` anahtarları; aynı origin üzerinde Generator de frecvențe ile çakışan eski `lab_frecv_` anahtarlarından otomatik olarak taşındı; içe aktarılan ön ayarlar doğrulanır (yalnızca bilinen alanlar, doğru türler, sonlu sayılar: `1e309` değeri artık ses parametrelerini bozmaz); gerçek service worker ve manifest (çevrimdışı başlangıç, yüklenebilir); sürüm numarası sayfa başlığından kaldırıldı; her kontrolde görünür klavye odağı. mobil ve erişilebilirlik cilası: en az 12 px metin ve en az 24 px dokunma hedefleri.

### 4.3.5 — 2026-10-22
- Çeviri düzeltmesi: Rumence arayüzde hâlâ yarı İngilizce olan dört yardım metni artık tamamen Rumence; sleep-fade, matris, MIDI-clock, spektrogram tamponu ve audio-context durum etiketleri artık arayüz dilini izliyor.

### 4.3.4 — 2026-10-22
- Çeviri düzeltmesi: erişilebilir adlar (Share URL, Pluck, Modules, "basit açıklama" düğmeleri) artık Rumenceyle karışmak yerine arayüz dilini izliyor; sayfa başlığı dili izliyor; Rumence yedi yardım metni (ve bir davul makinesi notu) İngilizce ile Rumenceyi karıştırmak yerine düzgünce yeniden yazıldı.

### 4.3.3 — 2026-10-22
- Düzeltildi: Wake lock düğmesinin Rumence erişilebilir adı artık görünür metinle başlıyor ("Wake lock – menține ecranul activ"), böylece WCAG Label in Name karşılanıyor.

### 4.3.2 — 2026-10-19
- Uygulamanın erişilebilirlik betikleri yeniden mevcut: etiketsiz kontroller için otomatik erişilebilir adlar, görüntü yazı tiplerinde Ă ă Ș ș Ț ț harfleri için yedek yazı tipi ve görünür metnin erişilebilir adda yer alması kuralı (WCAG 2.5.3). Önceki bir temizlikte yanlışlıkla kaldırılmışlardı ve üretilen adların 8 dildeki sonekleriyle geri getirildiler. Bilinen küçük sorun: RO arayüzde "Wake lock" düğmesinin erişilebilir adı görünür metniyle başlamıyor.

### 4.3.1 — 2026-10-19
- Tüm uzun metinler (ELI5 yardım, kullanım notları, öğretici, değişiklik günlükleri, frekans kataloğu) 8 dilde; hâlâ yaklaşık 800 yalnızca İngilizce metni olan Rumence arayüz çevrildi.

### 4.2.1 — 2026-10-19
- Düzeltme: `#state=<base64>` üzerinden yüklerken adresteki ek parametreler (örn. `&from=generator-frecvente`) artık durumun çözülmesini bozmaz.

### 4.2.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 12 Ekim 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada görüntülenir

### 11 Ekim 2026
- İlk ziyaret: varsayılan dil her zaman RO olmak yerine tarayıcı dilini izler (Rumence → RO, aksi halde EN); daha önce İngilizce tarayıcılı ziyaretçiler karışık bir RO/EN arayüz görüyordu.
- Yüklemede başlığı örten üç bildirim (toast) kaldırıldı (portamento, mikro akort, "v4.1.2 loaded · MIDI"); MIDI mesajı MIDI kullanıldığında görünür. Bunlardan birindeki Fransızca "prêt" sözcüğü de ortadan kalkar.
- Bağış hapı, ARIA etiketleri dahil arayüz dilini (RO/EN) izler.
- v4.1.2: master ses seviyesinin yanında ses uyarısı (%60'ın üzerinde, `role=status`, RO/EN); ses için `[` / `]` kısayolları; karma tabanlı CSP (`script-src` içinde `'unsafe-inline'` yok, worklet/kayıt için `blob:` korundu). Çevrimdışı test edildi: 0 CSP hatası/ihlali, 0 yatay taşma, axe 0.
- Birleştirilmiş sürüm v4.1.2 (başlık, üst bilgi, manifest, alt bilgi; daha önce başlık v4.0, alt bilgi v4.1 diyordu).
- Karşılama kılavuzu (ilk çalıştırma) artık RO/EN düğmelerine ve "Atla" seçeneğine (ve Esc tuşuna) sahip, erişilebilir bir iletişim kutusu ve tamamen İngilizceye çevrilmiş durumda; modüller/profiller görüntülenirken çevrilir. Kısa ekranlarda artık üst kısmı kesmez.
- Gömülü görüntü yazı tipleri Ă/Ș/Ț içermez: etkilenen öğeler metin yazı tipine geçer (`dia-fb` sınıfı), böylece başlık artık glifleri karıştırmaz (örn. "FRECVENȚE", "CONTINUĂ").
- Axe: 0 ihlal (içerik `<main>` içinde, `aria-label` içeren 18 alan, "Kullanım notları"nda h2 başlıkları, bağışlar için `aside`, bildirim kapsayıcısı bir bölge olarak). CTX göstergesinde "uppended" → "suspended" düzeltildi.
