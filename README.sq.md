# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 5.3.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Pa internet (offline):** plotësisht

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një gjenerator i plotë audio në shfletues: oscilatorë, binaural, filtra, efekte, piano, analizues dhe teste dëgjimi.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/FrequencyLaboratory/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Frequency Laboratory (v4.2.0 në titullin e aplikacionit) është një laborator audio në një skedar të vetëm HTML, i bazuar në Web Audio API. Ai bashkon një gjenerator tonesh, sintezë, efekte, seanca të programueshme, mjete matjeje me mikrofon dhe një bazë të dhënash frekuencash (Solfeggio, Schumann, binaural, akordime etj.). Aplikacioni deklaron se nuk është trajtim mjekësor dhe se kategoritë e frekuencave janë vetëm informuese.

## Veçoritë

Veçoritë e mëposhtme shfaqen si seksione/kontrolle në ndërfaqe:

- **Gjenerimi:** Osc A dhe Osc B (sinusoidale, katrore, trekëndore, dhëmbë sharre), mënyra binaurale (binaural Δ), hard sync, ADSR, portamento, filtra (kalues i ulët/i lartë/brezi, notch, shelf, peaking, comb), sweep, modulim AM/izokronik (ISO 2/6/10/40 Hz), zhurmë e bardhë/rozë/kafe.
- **Sinteza dhe efektet:** akorde dhe arpeggiator, sub-oscilator dhe supersaw, FM, ring, auto-pan, drive/kompresor/EQ 5 brezash/gate/chorus/flanger/delay/reverb, filtër formantësh vokalë, matricë modulimi LFO, luajtës progresionesh akordesh, sekuencer 8-hapësh, Karplus-Strong, sintetizues granular, looper, akordime (12-TET, i drejtë, pitagorik, 19-TET, 31-TET, raga, gamelan etj.).
- **Piano dhe MIDI:** tastierë, nota të shkruara (p.sh. A4), tap tempo, MIDI IN (Web MIDI, vetëm në shfletuesit që e mbështesin), lidhje MIDI.
- **Analiza:** oshiloskop, spektër FFT, spektrogram, histogram, oshiloskop fazor (Lissajous), RTA 1/3 oktave, THD i vlerësuar, akordues me mikrofon, matës SPL me kalibrim, matje e dhomës (room sweep) me eksport CSV.
- **Teste:** identifikimi i kanaleve, polariteti, impuls/chirp, rodimi i altoparlantëve, audiogram interaktiv (eksport PNG), loja "identifiko frekuencën", përputhës i tinitusit me maskim notch, tone "mushkonjë".
- **Tinguj ambientalë** të gjeneruar procedurialisht (shi, oqean, erë, zjarr, pyll).
- **Seancat:** faza të programueshme me crossfade, shabllone Meditim / Gjumë / Solfeggio, kohëmatës gjumi me fade, regjistrim WAV 16-bit me pre-roll.
- **Të dhënat:** paravendosje të përdoruesit, të preferuara, eksport/import JSON, undo/redo, ndarje e konfigurimit përmes URL-je, ndarje WAV/JSON (Web Share), tema ngjyrash (Phosphor, Amber, Blue, Mono), Wake Lock, tutorial.
- Ndërfaqe në 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU); përdoret së pari gjuha e ruajtur, pastaj gjuha e shfletuesit (përndryshe EN), dhe zgjedhja e bërë me përzgjedhësin e gjuhës ruhet. Ndihma (ELI5), shënimet e përdorimit, tutoriali, regjistrat e ndryshimeve dhe katalogu i frekuencave (rreth 230 hyrje me emra dhe përshkrime) ekzistojnë në të 8 gjuhët, ndërsa versioni rumun, ku rreth 800 tekste ishin më parë vetëm në anglisht, tani është përkthyer; emrat e përveçëm, formatet/kodet dhe emrat standardë të mënyrave muzikore lihen siç janë. Përkthimet përveç RO dhe EN janë automatike dhe nuk janë verifikuar nga folës amtarë.

## Udhëzuesi i përdorimit

1. Hape faqen dhe, nëse duhet, kalo përmes tutorialit (`★ TUTORIAL`).
2. Cakto frekuencën te "Osc A" dhe formën e valës; në fillim mbaje volumin "master" nën 20% (paralajmërim nga aplikacioni).
3. Shtyp `START ▶` (ose Hapësirën); `STOP ◼` e ndalon; `PANIC ✕` (ose `P`) e ndalon menjëherë.
4. Për binaural, nise "Osc B", aktivizo "binaural mode" dhe cakto "binaural Δ"; përdor kufje.
5. Eksploro seksionet në shiritin e moduleve (Chords, Effects, Piano, RTA, Audiogram, Ambient, Presets, Database etj.).
6. Shkurtoret: Hapësira nis/ndalon, `P` panic, `R` regjistrim, `↑/↓` frekuenca A ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` forma e valës, `[` / `]` volumi master ∓5%, `S` përputhje me notën, `D` drone, `?` lista e shkurtoreve, `Esc` mbyll.
7. Regjistrimi: `▶ START RECORDING`, pastaj `↓ DOWNLOAD WAV`.
8. Paravendosjet: ruaje me një emër, pastaj `↑ EXPORT JSON` për kopje rezervë dhe `↓ IMPORT JSON` për rikthim (importi bashkohet me paravendosjet ekzistuese).
9. Mikrofoni (SPL, akordues, RTA me mikrofon, room sweep) aktivizohet vetëm me kërkesë; shfletuesi kërkon leje.

## Privatësia dhe rrjeti

- **Ruajtja lokale:** `localStorage`, çelësa me parashtesën `frequencylaboratory.` (gjuha, tema, paravendosjet, të preferuarat, lidhjet MIDI, rendi/gjendja e moduleve, shënuesit e onboarding-ut). Pastrimi i të dhënave të faqes i fshin paravendosjet; përdor eksportin JSON për kopje rezervë.
- **Rrjeti:** aplikacioni nuk bën kërkesa `fetch` dhe nuk ngarkon skripte ose shkronja të jashtme. CSP në faqe e kufizon `connect-src` te `'self'`. Lidhjet (Buy Me a Coffee, alexio.tf, creativecommons.org) janë hiperlidhje që hapen vetëm me klikim.
- Mikrofoni përdoret lokalisht, vetëm pasi jepet leja; aplikacioni nuk e dërgon audion askund.

## Njoftim

Përmbajtje informuese/edukative. Aplikacioni nuk është pajisje mjekësore ose trajtim dhe nuk zëvendëson këshillën mjekësore (përfshirë për tinitus, dhimbje ose probleme dëgjimi). Frekuencat "Solfeggio", "Schumann", ritmet binaurale/izokronike dhe paravendosjet në ndërfaqe me emrat "Pain Relief" ose "Peak Performance" nuk kanë vërtetim shkencor si terapi dhe nuk kanë efekt mjekësor të provuar (emrat e paravendosjeve mbahen si etiketa orientuese; ndërfaqja e shfaq njoftimin pranë tyre, në gjuhën e ndërfaqes); vetë faqja paralajmëron në panelin e paravendosjeve. Përdor volum të ulët (nën 20% në fillim), sidomos me kufje; shmang frekuencat e larta me volum të lartë. Audiogrami nuk zëvendëson një audiogram mjekësor. Shënimet e testeve të dëgjimit dhe të sigurisë dhe përshkrimet në katalogun e frekuencave (solfeggio, valët e trurit, Schumann etj., që në burime bartin pretendime terapeutike) janë përkthyer automatikisht dhe kanë nevojë për rishikim nga një specialist.

## Ekzekutimi lokal / offline

Shkarko `index.html` dhe hape në një shfletues; nuk kërkon internet. MIDI funksionon vetëm aty ku ekziston Web MIDI (p.sh. Chrome për desktop), dhe qasja në mikrofon kërkon kontekst të sigurt (HTTPS ose skedar lokal, sipas shfletuesit).

## Licenca

MIT — shih skedarin LICENSE

## Auditimi

2026-10-11 (raundi 3): etiketat e shtuara nga auditimi dhe njoftimi janë përkthyer RO/EN (kanë nevojë për rishikim nga folës amtarë); njoftimi "nuk ka efekt mjekësor të provuar" pranë paravendosjeve Pain Relief / Peak Performance / Solfeggio.

2026-10-10: verifikuar (nuk ka kërkesa rrjeti në kod, CSP `connect-src 'self'`); u shtuan emra të aksesueshëm për kontrollet, kontrasti, paralajmërim në fund të faqes.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakti: alexio@trom.tf

## Përmbledhje

Frequency Laboratory është një paketë mjetesh Web Audio në një skedar të vetëm: oscilatorë dhe ritme binaurale, filtra dhe efekte, piano/MIDI, sekuencer, analizues (FFT, RTA, oshiloskop fazor), SPL dhe matje dhome me mikrofon, teste dëgjimi, tinguj ambientalë, seanca të programueshme, regjistrim WAV dhe një bazë të dhënash frekuencash. Ndërfaqe në 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU). Gjendja ruhet në localStorage (çelësat `frequencylaboratory.`); aplikacioni nuk bën kërkesa rrjeti (CSP `connect-src 'self'`). Nuk është pajisje mjekësore.

## Mbrojtja e dëgjimit dhe kufizuesi i volumit (5.1.0)

Në nisje shfaqet një paralajmërim me konfirmim (“I understand — enable sound”): deri atëherë dalja audio është e heshtur. Është ndërtuar një **kufizues volumi** (një tavan për gjithë zërin e dërguar te altoparlantët/kufjet, përfshirë testin e dëgjimit): −6 dB si parazgjedhje, i rregullueshëm nga −30 dB deri në 0 dB nga pilula “LIMIT … dB” në krye; kufiri ruhet në `localStorage` (`frequencylaboratory.volcap`) dhe konfirmimi vetëm për seancën. Volumi “Master” qëndron brenda kufirit; skedarët e regjistruar (WAV) nuk preken. Nuk është pajisje mjekësore dhe nuk garanton sigurinë e dëgjimit: fillo me volumin e pajisjes në minimum.

## Shih edhe: FrequencyLaboratory

**FrequencyLaboratory** (ky aplikacion) dhe **Frequency Laboratory (generator-frecvente)** ndajnë të njëjtën bazë kodi dhe përputhen shumë. FrequencyLaboratory është versioni më i ri dhe më i plotë (sistem modular, profile, mjete analize); generator-frecvente ruan ndërfaqen klasike me një panel të vetëm dhe ka bibliotekën e skenave (sekuenca fazash binaurale). Të dyja aplikacionet NUK janë bashkuar; përdorin çelësa ruajtjeje të ndarë (parashtesë të vet) dhe mund t'i kalojnë njëri-tjetrit një konfigurim përmes një lidhjeje (`#state=`). generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Mënyra e thjeshtë e gjeneratorit dhe biblioteka e skenave (v5.2.0)

Butoni **“Simple generator mode”** (mbi navigimin e shpejtë) shfaq vetëm panelet e gjeneratorit klasik, [generator-frecvente](https://chiuta.github.io/generator-frecvente/) (oscilatorët A/B, ekrani, master, filtri, modulimi, zhurma, regjistrimi, seancat, paravendosjet e përdoruesit, matja, biblioteka e paravendosjeve, akordet, efektet, pianoja, oshiloskopi fazor, RTA, testet, audiogrami, tingujt ambientalë, tinituti, baza e të dhënave, drum, sekuenceri, looper, granular, vocoder, kompresori shumëbrezor) dhe bibliotekën e re të skenave. Gjithçka tjetër (patch modular, laboratorë sinteze, analizues etj.) është **e fshehur, jo e hequr**: kalo përsëri në mënyrën e plotë në çdo kohë. Zgjedhja mbahet mend (`frequencylaboratory.simple`).

**Biblioteka e skenave** (logjikë e kopjuar nga generator-frecvente) përmban 6 skena të integruara dhe të tuat: kërkim, ngarkim në seanca, ekzekutim, eksport/import (paketë JSON `gf-scenes`), plan CSV dhe një kod i shkurtër ndarjeje `GF1.…` që është **i pajtueshëm me generator-frecvente**. Skenat janë vetëm sekuenca frekuencash dhe ritmesh binaurale: informuese dhe eksperimentale, jo trajtim.

Paralajmërimi për mbrojtjen e dëgjimit dhe kufizuesi i volumit funksionojnë në të dyja mënyrat (veprojnë mbi `AudioContext` të faqes, jo mbi panelet). generator-frecvente mbetet i disponueshëm, i pandryshuar, në adresën e vet; të dyja aplikacionet janë ende të ndara. Përkthimet: tekstet e reja u shkruan në rumanisht dhe anglisht; përkthimet FR/IT/ES/PT/DE/HU (shtuar si rreshta të tabelës së përkthimeve të aplikacionit) janë përkthime makinerike, të pavlerësuara nga folës amtarë.

## Historiku / Regjistri i ndryshimeve

- **5.2.0 — 2026-10-27:** “Simple generator mode” (vetëm panelet e generator-frecvente, i mbajtur mend) + biblioteka e skenave (6 të integruara, skena të tuat, eksport/import, plan CSV, kodi i ndarjes `GF1.`); paralajmërimi i dëgjimit dhe kufizuesi në të dyja mënyrat; skedar i ri testesh; CHANGELOG.md (e mëparshme: v5.1.0).
- **5.1.0 — 2026-10-27:** paralajmërim për mbrojtjen e dëgjimit me konfirmim para tingullit të parë + kufizues volumi (tavan, −6 dB si parazgjedhje, i rregullueshëm); shënim “shih edhe” për FrequencyLaboratory; rreshtat Status/Offline; CHANGELOG.md (e mëparshme: v5.0.0).
- **4.3.9 — 2026-10-22:** Objektivat e prekjes: shenjat “?” ELI5 arrijnë 24×24 px (44 px në treguesit e trashë). Riauditim në 360 dhe 1366 px (gjendja fillestare, seksionet e zgjeruara, panelet e fshehura): nuk mbetet asnjë objektiv nën 24 px dhe asnjë tekst nën 12 px.

### 4.3.13 — 2026-10-23

- Rregullim: paravendosjet e përdoruesit me fusha të tipizuara gabim (p.sh. `freqA` si varg, `beatRate` që mungon) nuk e prishin më panelin e paravendosjeve; hashi i CSP u rillogarit.

### 4.3.12 — 2026-10-23

- Rregullim: nisja nuk dështon më kur `module_order_v1` ose `midi_mappings` në localStorage janë të dëmtuara (objekt/`null`/numër); hashi i CSP u rillogarit.

### 4.3.11 — 2026-10-23

- Dialogët: kutitë native `alert`/`confirm`/`prompt` u zëvendësuan me dialogë `FFF.dialog` të aksesueshëm dhe të përkthyer (tastierë, kurth fokusi, Escape) me të njëjtin sjellje (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti u rregulluan në aplikacion.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 4.3.6 — 2026-10-22

çelësa të vet `localStorage` me parashtesën `frequencylaboratory.`, të migruar automatikisht nga çelësat e vjetër `lab_frecv_` (që përplaseshin me Generator de frecvențe në të njëjtën origjinë); paravendosjet e importuara validohen (vetëm fusha të njohura, tipe të sakta, numra të fundëm: një vlerë `1e309` nuk i prish më parametrat e audios); service worker dhe manifest të vërtetë (nisje offline, i instalueshëm); numri i versionit u hoq nga titulli i faqes; fokus i dukshëm i tastierës në çdo kontroll. përmirësime për celular dhe aksesueshmëri: tekst me të paktën 12 px dhe objektiva prekjeje me të paktën 24 px.

### 4.3.5 — 2026-10-22
- Rregullim përkthimi: katër tekste ndihme që ishin ende gjysmë në anglisht në ndërfaqen rumune tani janë plotësisht rumune; etiketat e gjendjes për sleep-fade, matricë, MIDI-clock, spectrogram-buffer dhe audio-context tani ndjekin gjuhën e ndërfaqes.

### 4.3.4 — 2026-10-22
- Rregullim përkthimi: emrat e aksesueshëm (Share URL, Pluck, Modules, butonat “simple explanation”) tani ndjekin gjuhën e ndërfaqes në vend që të përzihen me rumanishten; titulli i faqes ndjek gjuhën; shtatë tekste ndihme në rumanisht (dhe një shënim për drum-machine) u rishkruan siç duhet në vend që të përziejnë anglishten dhe rumanishten.

### 4.3.3 — 2026-10-22
- Rregulluar: emri i aksesueshëm rumun i butonit Wake lock tani fillon me tekstin e dukshëm ("Wake lock – menține ecranul activ"), duke plotësuar WCAG Label in Name.

### 4.3.2 — 2026-10-19
- Skriptet e aksesueshmërisë të aplikacionit janë përsëri të pranishme: emra të aksesueshëm automatikë për kontrollet pa etiketë, shkronja zëvendësuese për shkronjat Ă ă Ș ș Ț ț në shkronjat e ekranit, dhe rregulli i tekstit të dukshëm në emrin e aksesueshëm (WCAG 2.5.3). Ishin hequr gabimisht në një pastrim të mëparshëm dhe u rikthyen, me prapashtesat e emrave të gjeneruar në 8 gjuhë. Problem i vogël i njohur: në ndërfaqen RO emri i aksesueshëm i butonit "Wake lock" nuk fillon me tekstin e tij të dukshëm.

### 4.3.1 — 2026-10-19
- Të gjitha tekstet e gjata (ndihma ELI5, shënimet e përdorimit, tutoriali, regjistrat e ndryshimeve, katalogu i frekuencave) në 8 gjuhë; ndërfaqja rumune, që kishte ende rreth 800 tekste vetëm në anglisht, është përkthyer.

### 4.2.1 — 2026-10-19
- Rregullim: gjatë ngarkimit nga `#state=<base64>`, parametrat shtesë në adresë (p.sh. `&from=generator-frecvente`) nuk e prishin më dekodimin e gjendjes.

### 4.2.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 12 tetor 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026
- Vizita e parë: gjuha e parazgjedhur ndjek gjuhën e shfletuesit (rumanisht → RO, përndryshe EN) në vend që të jetë gjithmonë RO; më parë vizitorët me shfletues anglisht shihnin një ndërfaqe të përzier RO/EN.
- U hoqën tri njoftimet (toast) gjatë ngarkimit (portamento, mikro-akordim, "v4.1.2 loaded · MIDI"), që mbivendoseshin me kokën; mesazhi MIDI shfaqet kur përdoret MIDI. Fjala frënge "prêt" në njërin prej tyre gjithashtu zhduket.
- Pilula e dhurimeve ndjek gjuhën e ndërfaqes (RO/EN), përfshirë etiketat ARIA.
- v4.1.2: paralajmërim volumi (mbi 60%, `role=status`, RO/EN) pranë volumit master; shkurtoret `[` / `]` për volumin; CSP me hash (pa `'unsafe-inline'` në `script-src`, `blob:` mbahet për worklet/regjistrim). Testuar offline: 0 gabime/shkelje CSP, 0 tejkalim horizontal, axe 0.
- Unifikuar versioni v4.1.2 (titulli, koka, manifesti, fundi; më parë titulli thoshte v4.0 dhe fundi v4.1).
- Udhëzuesi i mirëseardhjes (nisja e parë) tani ka butona RO/EN dhe "Skip" (plus tastin Esc), është dialog i aksesueshëm dhe është përkthyer plotësisht në anglisht; modulet/profilet përkthehen gjatë shfaqjes. Në ekrane të shkurtra nuk e pret më pjesën e sipërme.
- Shkronjat e ekranit të ngulitura nuk përmbajnë Ă/Ș/Ț: elementet e prekur kalojnë te shkronja e tekstit (klasa `dia-fb`), kështu titulli nuk përzien më glife (p.sh. "FRECVENȚE", "CONTINUĂ").
- Axe: 0 shkelje (përmbajtja në `<main>`, 18 fusha me `aria-label`, tituj h2 te "Usage notes", `aside` për dhurimet, kontejneri i njoftimeve si rajon). Korrigjuar "uppended" → "suspended" te treguesi CTX.
