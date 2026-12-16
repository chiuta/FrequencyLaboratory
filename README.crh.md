# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 5.3.3 · **Soñki yañıltma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam

Arayüz tilleri: **Rumıncä, İngilizce, Fransızca, İtalyanca, İspanyolca, Portugalca (PT), Nemsçe, Macarca**

Brauzerde tam bir ses cenerator'ı: osillyatorlar, binaural, filtrler, efektler, fortepiano, analizatorlar ve işitüv sınavları.

**Canlı ilova:** https://chiuta.github.io/FrequencyLaboratory/

![Ekran suret](screenshot.en.png)

## Bu nedir

Frequency Laboratory (ilovanıñ başlığında v4.2.0) — Web Audio API'ge dayanğan, bir HTML dosyasındaki ses laboratoriyasıdır. Ton cenerator'ını, sintezni, efektlerni, programlanğan oturımlarnı, mikrofon esasında ölçüv araçlarını ve bir çuqurlıq bazasını (Solfeggio, Schumann, binaural, tüzüv sistemleri ve ilâh.) birleştirir. İlova, tıbbiy tedaviy olmağanını ve çuqurlıq kategoriyalarınıñ malümat içün olğanını bildirir.

## İmkânlar

Aşağıdaki imkânlar arayüzde bölümler/idare unsurları olaraq körsetilgen:

- **Cenerasiya:** Osc A ve Osc B (sinus, to'rtkeşli, üçkeşli, kesek dişli), binaural rejim (binaural Δ), hard sync, ADSR, portamento, filtrler (aşağı/yuqarı/bant keçiren, notch, shelf, peaking, comb), sweep, AM/izokronik modulyasiya (ISO 2/6/10/40 Hz), aq/pembe/qoñur şav (noise).
- **Sintez ve efektler:** akordlar ve arpedjiator, sub-osillyator ve supersaw, FM, ring, auto-pan, drive/kompressor/5 bantlı EQ/gate/chorus/flanger/delay/reverb, vokal formant filtri, LFO modulyasiya matritsası, akord ilerleyişi oynatıcısı, 8 adımlı step sequencer, Karplus-Strong, granulyar sintezator, looper, tüzüv sistemleri (12-TET, just, Pifagor, 19-TET, 31-TET, raga, gamelan ve ilâh.).
- **Fortepiano ve MIDI:** klaviatura, yazılğan notalar (meselâ A4), tap tempo, MIDI IN (Web MIDI, yalıñız onı destekleğen brauzerlerde), MIDI bağlamaları.
- **Tahlil:** osilloskop, FFT spektri, spektrogramma, gistogramma, faza osilloskopı (Lissajous), 1/3 oktava RTA, taxminiy THD, mikrofonlı tüzüv aleti, kalibrovkalı SPL ölçeyici, CSV'ge ihracatlı odanı ölçüv (room sweep).
- **Sınavlar:** kanal añıqlaması, polyarlıq, impuls/chirp, hoparlörni alıştıruv, interaktiv odiogramma (PNG ihracatı), "çuqurlıqnı tanı" oyunı, notch maskelemeli qulaq çıñlamasını tañlayıcı, "sivrisinek" tonları.
- Prosedur usulında yaratılğan **muhit sesleri** (yağmur, okean, yel, ateş, orman).
- **Oturımlar:** crossfade'li programlanğan basamaqlar, Meditasiya / Uyqu / Solfeggio şablonları, solmalı uyqu zamanlayıcısı, pre-roll'lu 16 bit WAV yazısı.
- **Malümat:** qullanıcı ög ayarları (presetler), saylanğanlar, JSON ihracat/idhal, ileri/keri al, URL vastasınen yapılandırma paylaşuvı, WAV/JSON paylaşuvı (Web Share), renk temaları (Phosphor, Amber, Blue, Mono), Wake Lock, ögretici.
- 8 tilde arayüz (RO, EN, FR, IT, ES, PT, DE, HU); evelâ saqlanğan til, soñra brauzer tili qullanılır (aksi halde EN) ve til saylayıcısı ile yapılğan saylav saqlanır. Yardım (ELI5), qullanuv notaları, ögretici, deñişiklik jurnalları ve çuqurlıq kataloğı (adlı ve tarifli taxminen 230 yazı) 8 tilniñ cümlesinde bardır; ewelden taxminen 800 metni yalıñız İngilizce olğan Rumıncä versiya endi tercime etilgen; öz adlar, formatlar/kodlar ve musiqiy ladlarnıñ standart adları olğanı kibi qaldırılğan. RO ve EN'den bashqa tercimeler avtomatik olıp, ana tilini bilgenler tarafından tasdıqlanmağan.

## Qullanıcı rehberi

1. Saifeni açıñız ve kerek olsa, ögreticini ötiñiz (`★ TUTORIAL`).
2. "Osc A"da çuqurlıqnı ve dalğa şeklini ayarlañız; "master" ses kücüni evelâ %20'den aşağı tutuñız (ilovadan ihtar).
3. `START ▶` (yaki Boşluq) basıñız; `STOP ◼` toqtatır; `PANIC ✕` (yaki `P`) derhal toqtatır.
4. Binaural içün "Osc B"ni başlatıñız, "binaural rejim"ni açıñız ve "binaural Δ"ni ayarlañız; qulaqlıq qullanıñız.
5. Modül çubuğındaki bölümlerni keşfetiñiz (Akordlar, Efektler, Fortepiano, RTA, Odiogramma, Muhit, Presetler, Baza ve ilâh.).
6. Qısqa yollar: Boşluq başla/toqtat, `P` panik, `R` yazı, `↑/↓` A çuqurlığı ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` dalğa şekli, `[` / `]` master ses küci ∓%5, `S` notağa yapış, `D` drone, `?` qısqa yollar cedveli, `Esc` yapar.
7. Yazı: `▶ START RECORDING`, soñra `↓ DOWNLOAD WAV`.
8. Presetler: bir ad ile saqlañız, soñra yedek içün `↑ EXPORT JSON` ve keri yüklev içün `↓ IMPORT JSON` qullanıñız (idhal mevcut presetlerge qoşulır).
9. Mikrofon (SPL, tüzüv aleti, mikrofonlı RTA, room sweep) yalıñız istek üzerine açıla; brauzer izin soray.

## Mahremiyet ve ağ

- **Yerli saqlav:** `localStorage`, `frequencylaboratory.` ögekli açarlar (til, tema, presetler, saylanğanlar, MIDI bağlamaları, modül sırası/vaziyeti, tanışuv işaretleri). Sayt malümatını temizlev presetlerni öçüre; yedek içün JSON ihracatını qullanıñız.
- **Ağ:** ilova hiç bir `fetch` istegi yapmay ve tış skriptler yaki şriftler yüklemey. Saifedeki CSP `connect-src`nı `'self'` ile sıñırlay. Cıbarlar (Buy Me a Coffee, alexio.tf, creativecommons.org) yalıñız tıqlanğanda açılğan gipercıbarlardır.
- Mikrofon yalıñız izin berilgenden soñra yerli olaraq qullanıla; ilova sesni hiç bir yerge yibermey.

## Mesuliyetten voz keçüv

Malümat/talim mahiyetli mazmun. İlova tıbbiy cihaz yaki tedaviy degil ve tıbbiy keñeşniñ yerini tutmay (qulaq çıñlaması, ağrı yaki işitüv meseleleri dahil). "Solfeggio", "Schumann" çuqurlıqları, binaural/izokronik ritmler ve arayüzde "Pain Relief" yaki "Peak Performance" dep adlanğan presetler terapiya olaraq ilmiy tasdıqqa ve isbatlanğan tıbbiy tesirge malik degil (preset adları körsetici etiketler olaraq saqlanğan; arayüz mesuliyetten voz keçüvni olarnıñ yanında, arayüz tilinde köstere); saifeniñ özü de preset panelinde ihtar bere. Aşağı ses küci qullanıñız (evelâ %20'den aşağı), ayrıca qulaqlıq ile; yuqarı ses küçinde yuqarı çuqurlıqlardan saqlanıñız. Odiogramma tıbbiy odiogramnıñ yerini tutmay. İşitüv sınavı ve emniyet notaları ile çuqurlıq kataloğındaki tariflerniñ (menbalarında terapevtik iddialar olğan solfeggio, beyin dalğaları, Schumann ve ilâh.) tercimesi avtomatik olıp, mutaħassıs tarafından közden keçirilmesi kerek.

## Yerli / oflayn çalıştıruv

`index.html` dosyasını yükleñiz ve brauzerde açıñız; internet kerek degil. MIDI yalıñız Web MIDI bar yerde (meselâ masaüstü Chrome) çalışa ve mikrofon ulaşuvı emin bir kontekst talap ete (brauzerge köre HTTPS yaki yerli dosya).

## Lisenziya

MIT — LICENSE dosyasına bakıñız

## Denetleme

2026-10-11 (3-nci tur): denetleme ile qoşulğan etiketler ve mesuliyetten voz keçüv RO/EN tercime etilgen (ana tilini bilgenler tarafından közden keçirilmesi kerek); Pain Relief / Peak Performance / Solfeggio presetleriniñ yanında "isbatlanğan tıbbiy tesir yoq" ihtarı.

2026-10-10: tekşerilgen (kodda ağ istekleri yoq, CSP `connect-src 'self'`); idare unsurları içün irişilebilir adlar, kontrast, alt bilgide ihtar qoşulğan.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, aloqa: alexio@trom.tf

## Hulâsa

Frequency Laboratory — bir dosyalı Web Audio alet toplamıdır: osillyatorlar ve binaural urğular, filtrler ve efektler, fortepiano/MIDI, sequencer, analizatorlar (FFT, RTA, faza osilloskopı), mikrofon esasında SPL ve oda ölçüvi, işitüv sınavları, muhit sesleri, programlanğan oturımlar, WAV yazısı ve çuqurlıq bazası. 8 tilde arayüz (RO, EN, FR, IT, ES, PT, DE, HU). Vaziyet localStorage'da saqlana (`frequencylaboratory.` açarları); ilova ağ istekleri yapmay (CSP `connect-src 'self'`). Tıbbiy cihaz degil.

## İşitüvni qorçalav ve ses sıñırlayıcısı (5.1.0)

Başta tasdıqlı bir ihtar ("Añladım — sesni aç") peyda ola: ona qadar ses çıqışı sesiz. Ögürlengen bir **ses sıñırlayıcısı** (işitüv sınavı dahil, hoparlörlerge/qulaqlıqlarğa yiberilgen bütün ses içün bir tavan) bar: ög ayarı −6 dB, başlıqtaki "LIMIT … dB" kapsulından −30 dB'den 0 dB'ge qadar ayarlana; sıñır `localStorage`'da (`frequencylaboratory.volcap`) saqlana, tasdıq ise yalıñız oturım içün. "Master" ses küci sıñır içinde qala; yazılğan dosyalar (WAV) tesir körmey. Tıbbiy cihaz degil ve işitüv emniyetini kafillemey: cihaz ses kücüni eñ aşağıdan başlañız.

## Bunı da bakıñız: FrequencyLaboratory

**FrequencyLaboratory** (bu ilova) ve **Frequency Laboratory (generator-frecvente)** bir kod bazasını paylaşa ve büyük ölçüde kesişe. FrequencyLaboratory daha yañı, daha tam versiyadır (modulyar sistema, profiller, tahlil araçları); generator-frecvente klassik bir panelli arayüzni saqlay ve sahne kütüphanesine (binaural basamaq sıraları) malik. İkisi ilova birleştirilmedi; ayrı saqlav açarları (öz ögek) qullanalar ve bir cıbar (`#state=`) vastasınen biri-birine yapılandırma yibere bilelermen. generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Sade cenerator rejimi ve sahne kütüphanesi (v5.2.0)

**"Sade cenerator rejimi"** tuğması (tez navigasiyanıñ üstünde) yalıñız klassik cenerator [generator-frecvente](https://chiuta.github.io/generator-frecvente/) panellerini (A/B osillyatorları, ekran, master, filtr, modulyasiya, şav, yazı, oturımlar, qullanıcı presetleri, ölçüv, preset kütüphanesi, akordlar, efektler, fortepiano, faza osilloskopı, RTA, sınavlar, odiogramma, muhit sesleri, qulaq çıñlaması, baza, davul, sequencer, looper, granulyar, vokoder, çokbantlı kompressor) ve yañı sahne kütüphanesini köstere. Qalğan her şey (modulyar patch, sintez laboratoriyaları, analizatorlar ve ilâh.) **kerekli degil, gizlengen**: istegen vaqıtta tam rejimge qaytıñız. Saylav ezde tutula (`frequencylaboratory.simple`).

**Sahne kütüphanesi** (mantıqı generator-frecvente'den köçürilgen) 6 ögürlengen sahnelerni ve öz sahnelerñizni tuta: qıdıruv, oturımlarğa yüklev, çalıştıruv, ihracat/idhal (`gf-scenes` JSON paketi), plan CSV, ve **generator-frecvente ile uyğun** qısqa paylaşuv kodı `GF1.…`. Sahneler yalıñız çuqurlıq ve binaural urğular sıralarıdır: malümat ve tecribe içün, tedaviy degil.

İşitüvni qorçalav ihtarı ve ses sıñırlayıcısı eki rejimde de çalışa (panellerge degil, saifeniñ `AudioContext`ine tesir ete). generator-frecvente deñişmeden öz adresinde qala; eki ilova alâ ayrıdır. Tercimeler: yañı metinler Rumıncä ve İngilizce yazılğan; FR/IT/ES/PT/DE/HU tercimeleri (ilovanıñ tercime cedveline satırlar olaraq qoşulğan) maşina tercimesidir, ana tilini bilgenler tarafından tasdıqlanmağan.

## Tarih / Deñişiklik jurnalı

- **5.2.0 — 2026-10-27:** "Sade cenerator rejimi" (yalıñız generator-frecvente panelleri, ezde tutula) + sahne kütüphanesi (6 ögürlengen, öz sahneler, ihracat/idhal, plan CSV, `GF1.` paylaşuv kodı); eki rejimde de işitüv ihtarı ve sıñırlayıcı; yañı sınav dosyası; CHANGELOG.md (evelki: v5.1.0).
- **5.1.0 — 2026-10-27:** ilk sesten evel tasdıqlı işitüvni qorçalav ihtarı + ses sıñırlayıcısı (tavan, ög ayarı −6 dB, ayarlana); FrequencyLaboratory içün "bunı da bakıñız" notası; Status/Offline satırları; CHANGELOG.md (evelki: v5.0.0).
- **4.3.9 — 2026-10-22:** Tutunuv hedefleri: ELI5 "?" nişanları 24×24 px'ge yetişe (qaba işaretleyicilerde 44 px). 360 ve 1366 px'te tekrar denetleme (başlanğıç vaziyeti, açılğan bölümler, gizlengen paneller): 24 px'ten kiçik hedef ve 12 px'ten kiçik metin qalmadı.

### 4.3.13 — 2026-10-23

- Tüzetüv: yañlış tipli sahalı (meselâ satır `freqA`, yoq `beatRate`) qullanıcı presetleri endi preset panelini buzmay; CSP haşı yañıdan esaplandı.

### 4.3.12 — 2026-10-23

- Tüzetüv: localStorage'daki `module_order_v1` yaki `midi_mappings` bozuq olğanda (obyekt/`null`/san) başlanğıç endi muvafaqiyetsiz olmay; CSP haşı yañıdan esaplandı.

### 4.3.11 — 2026-10-23

- Dialoglar: yerli `alert`/`confirm`/`prompt` qutuları aynı davranışlı irişilebilir, tercime etilgen `FFF.dialog` dialogları (klaviatura, fokus tuzağı, Escape) ile deñiştirildi (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: tutunuv hedefleri ve eñ az metin ölçüsi. Tutunuv hedefleri/metin ilovada tüzetildi.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: 600 000 iterasiyalı PBKDF2, clickjacking'ge qarşı qorçalav.

### 4.3.6 — 2026-10-22

`frequencylaboratory.` ögekli öz `localStorage` açarları; aynı origin'de Generator de frecvențe ile çatışqan eski `lab_frecv_` açarlarından avtomatik köçürildi; idhal etilgen presetler tekşerile (yalıñız belli sahalar, doğru tipler, soñlu sanlar: `1e309` qıymeti endi ses parametrelerini buzmay); asıl service worker ve manifest (oflayn başlanğıç, ornatılabilir); versiya nomeri saife başlığından alındı; er bir idare unsurında körünüvli klaviatura fokusı. mobil ve irişilebilirlik cilası: eñ az 12 px metin ve eñ az 24 px tutunuv hedefleri.

### 4.3.5 — 2026-10-22
- Tercime tüzetüvi: Rumıncä arayüzde alâ yarı İngilizce qalğan tört yardım metni endi tamamen Rumıncä; sleep-fade, matritsa, MIDI-clock, spektrogramma buferi ve audio-context vaziyet etiketleri endi arayüz tilini taqip ete.

### 4.3.4 — 2026-10-22
- Tercime tüzetüvi: irişilebilir adlar (Share URL, Pluck, Modules, "sade añlatma" tuğmaları) endi Rumıncä ile qarışmay, arayüz tilini taqip ete; saife başlığı tilni taqip ete; Rumıncä yeti yardım metni (ve bir davul maşinası notası) İngilizce ve Rumıncäni qarıştırğan yerde, doğru yañıdan yazıldı.

### 4.3.3 — 2026-10-22
- Tüzetildi: Wake lock tuğmasınıñ Rumıncä irişilebilir adı endi körünüvli metin ile başlay ("Wake lock – menține ecranul activ"), bu WCAG Label in Name talabını yerine ketire.

### 4.3.2 — 2026-10-19
- İlovanıñ irişilebilirlik skriptleri yañıdan bar: etiketsiz idare unsurları içün avtomatik irişilebilir adlar, körsetüv şriftlerinde Ă ă Ș ș Ț ț arifleri içün zapas şrift ve körünüvli metinniñ irişilebilir adda olması qaidesi (WCAG 2.5.3). Evelki bir temizlevde yañlışlıqnen alınğan edi ve yaratılğan adlarnıñ 8 tildeki sonekleri ile qaytarıldı. Belli kiçik mesele: RO arayüzde "Wake lock" tuğmasınıñ irişilebilir adı körünüvli metin ile başlamay.

### 4.3.1 — 2026-10-19
- Bütün uzun metinler (ELI5 yardım, qullanuv notaları, ögretici, deñişiklik jurnalları, çuqurlıq kataloğı) 8 tilde; alâ taxminen 800 yalıñız İngilizce metni olğan Rumıncä arayüz tercime etildi.

### 4.2.1 — 2026-10-19
- Tüzetüv: `#state=<base64>`den yüklegende adresteki ilâveviy parametrler (meselâ `&from=generator-frecvente`) endi vaziyetni çözüvni buzmay.

### 4.2.0 — 2026-10-14
- Yedeklev ve malümatnı etiketlev (fff-kit).

### 12 Oktyabr 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: versiya ve soñki yañıltma tarihı ilovada köstere

### 11 Oktyabr 2026
- İlk ziyaret: ög til er vaqıt RO olmaq yerine brauzer tilini taqip ete (Rumıncä → RO, aksi halde EN); evelleri İngilizce brauzerli ziyaretçiler qarışıq RO/EN arayüz körgen edi.
- Yüklengende başlıqnı örtken üç bildirim (toast) alındı (portamento, mikro-tüzüv, "v4.1.2 loaded · MIDI"); MIDI mesajı MIDI qullanılğanda peyda ola. Olarnıñ birindeki Fransızca "prêt" sözü de yoq ola.
- İane kapsulı ARIA etiketleri dahil arayüz tilini (RO/EN) taqip ete.
- v4.1.2: master ses küci yanında ses ihtarı (%60'tan yuqarı, `role=status`, RO/EN); ses içün `[` / `]` qısqa yolları; haş esaslı CSP (`script-src`da `'unsafe-inline'` yoq, worklet/yazı içün `blob:` qaldırıldı). Oflayn sınaldı: 0 CSP hatası/bozuluvı, 0 gorizontal taşuv, axe 0.
- Birleşik versiya v4.1.2 (başlıq, üst bilgi, manifest, alt bilgi; evelleri başlıqta v4.0, alt bilgide v4.1 yazıla edi).
- Qarşılav rehberi (ilk çalıştıruv) endi RO/EN tuğmalarına ve "Atla"ğa (ve Esc tuşuna) malik, irişilebilir dialog ve tamamen İngilizcege tercime etilgen; modüller/profiller körsetilgende tercime etile. Qısqa ekranlarda endi üstünı kesmey.
- Ögürlengen körsetüv şriftleri Ă/Ș/Ț tutmay: tesir körgen unsurlar metin şriftine keçe (`dia-fb` sınıfı), şu sebepten başlıq endi glifni qarıştırmay (meselâ "FRECVENȚE", "CONTINUĂ").
- Axe: 0 bozuluv (mazmun `<main>`de, `aria-label`li 18 saha, "Qullanuv notaları"nda h2 başlıqları, iane içün `aside`, bildirim qabı region olaraq). CTX göstericisinde "uppended" → "suspended" tüzetildi.
