# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 5.3.3 · **Ultimo nevipe:** 2026-11-22

**Statuso:** stabilo · **Offline:** sa

Chiba e interfaceske: **Rumunitko, Angliko, Franciko, Italiko, Spaniko, Portugaliko (PT), Nemcko, Ungriko**

Jek kompleto generatori audioske ando browseri: oscilatora, binauralo, filtrura, efekturi, pianino, analizatora thaj testurja e šunimaske.

**Aplikacia online:** https://chiuta.github.io/FrequencyLaboratory/

![Screenshot](screenshot.en.png)

## So si

Frequency Laboratory (v4.2.0 ando anav e aplikaciake) si jek laboratori audioske ando jek HTML fajlo, ko Web Audio API. Dikhel khetane jek generatori e tonurenge, sinteza, efekturi, sesii programime, instrumenturi e merimaske anda mikrofono thaj jek baza e frekvencienge (Solfeggio, Schumann, binauralo, akordaje thaj aver). E aplikacia phenel kaj naj medicinako sastaripe thaj kaj e kategorie e frekvencienge si informative.

## Funkcii

E funkcii telal si dikhline sar sekcii/komande ando interface:

- **Generaria:** Osc A thaj Osc B (sinus, kvadrato, triunghio, dantalo), binauralo modo (binauralo Δ), hard sync, ADSR, portamento, filtrura (tele/opre/banda, notch, shelf, peaking, comb), sweep, modulacia AM/izohrono (ISO 2/6/10/40 Hz), parno/rozalo/kalo zhumbeso (noise).
- **Sinteza thaj efekturi:** akordura thaj arpeggiator, sub-oscilatori thaj supersaw, FM, ring, auto-pan, drive/kompresori/EQ e 5 bandurengo/gate/chorus/flanger/delay/reverb, filtro vokalo e formantengo, matrica e modulaciake LFO, player e progresiilengo e akorduresko, sequencer e 8 pasurengo, Karplus-Strong, sintetizatori granulari, looper, akordaje (12-TET, just, pitagoreiko, 19-TET, 31-TET, raga, gamelan thaj aver).
- **Pianino thaj MIDI:** klaviatura, nota vrisime (sar A4), tap tempo, MIDI IN (Web MIDI, numa ando browsera kaj lel les), mapinge MIDI.
- **Analiza:** osciloskopi, spektro FFT, spektrograma, histograma, phase scope (Lissajous), RTA e 1/3 oktavake, THD kalkulime, tuneri e mikrofonosko, merimasko SPL le kalibraciasa, merimasko e khereske (room sweep) le exportosa CSV.
- **Testurja:** identifikacia e kanalengi, polaritetea, impulso/chirp, rodajo e zvukonengo, audiograma interaktivo (export PNG), ghiocheta «gindisar e frekvencia», tinnitus matcher le maskasa notch, tonurja «mosquito».
- **Zvukurja e ambientoske** generime procedural (balval, oceano, bijav, jag, vesh).
- **Sesii:** etape programime le crossfade, shablonurja Meditacia / Sovipe / Solfeggio, timer e sovipaske le fade, resnicho WAV 16-bit le pre-roll.
- **Datturja:** presetura e userosko, pherdine, export/import JSON, undo/redo, kovlisaripe e konfiguraciake prekal URL, kovlisaripe WAV/JSON (Web Share), temi e rangenge (Phosphor, Amber, Blue, Mono), Wake Lock, tutorial.
- Interface ande 8 chiba (RO, EN, FR, IT, ES, PT, DE, HU); pheno si lino e chib so si garadi, pale e chib e browserosko (aver EN), thaj o alosaripe kerdo le selectoriosa e chibengo ristarel. O help (ELI5), e notiture e use, o tutorial, e changelogs thaj o katalogo e frekvencienge (sar 230 intrarja le nava thaj le dikhlipenasa) si ande sa e 8 chiba, thaj e versia rumunitko, kaj sar 800 teksturja sas numa anglikane, akana si pharuvde; e nava e manushengo, e formaturja/kodurja thaj e standardo nava e muzikale modurengo ristaren pe. E pharuvdimata avere sar RO thaj EN si automate thaj naj verificime katar manusha kaj vakeren e chib sar dakiri.

## Ghid e userosko

1. Putar e pagina thaj, te si nevoja, dikh o tutorial (`★ TUTORIAL`).
2. Thav e frekvencia ando «Osc A» thaj e forma e valvake; ker o volumo «master» tele katar 20% ando ischirdipe (avertismento katar e aplikacia).
3. Dab `START ▶` (vaj Space); `STOP ◼` ačharel; `PANIC ✕` (vaj `P`) ačharel pe jek drom.
4. Vaš binauralo, startuisar «Osc B», aktivisar «binauralo modo» thaj thav «binauralo Δ»; hramosar kan-ekrane (slušalke).
5. Rod e sekcii ande bara e modulengi (Akordura, Efekturi, Pianino, RTA, Audiograma, Ambiento, Presetura, Baza e datturenge thaj aver).
6. Shortcuts: Space start/stop, `P` panic, `R` resnicho, `↑/↓` frekvencia A ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` forma e valvake, `[` / `]` volumo master ∓5%, `S` snap ki nota, `D` drone, `?` lista e shortcutenge, `Esc` phandel.
7. Resnicho: `▶ START RECORDING`, pale `↓ DOWNLOAD WAV`.
8. Presetura: garav le anavesa, pale `↑ EXPORT JSON` vaš backup thaj `↓ IMPORT JSON` vaš restaurisaripe (o import khetanil le presetenca so si).
9. O mikrofono (SPL, tuneri, RTA e mikrofonosko, room sweep) aktivil numa kana manges; o browseri puchel e permisia.

## Privatnost thaj rjeci

- **Lokalo garavipe:** `localStorage`, cheji le prefixosa `frequencylaboratory.` (chib, tema, presetura, pherdine, mapinge MIDI, rig/stare e modulengi, semne e onboardingoske). Te čhines e datturen e sajtoske, našavel e presetura; vaš backup, vazdisar o export JSON.
- **Rjeci:** e aplikacia na kerel khanči `fetch` thaj na lel avri skripturi vaj fontura. O CSP ando pagina limitil `connect-src` pe `'self'`. E linkuria (Buy Me a Coffee, alexio.tf, creativecommons.org) si hiperlinkuria so putaren pe numa kana si klikime.
- O mikrofono si hramome lokalo, numa palal so si dino permisia; e aplikacia na bičhalel o audio khanči.

## Disclaimer

Informativo/edukativo pherdipe. E aplikacia naj medicinako aparato vaj sastaripe thaj na thovel e doktoroski rodajo (sa vaš tinnitus, dukh vaj problemi e šunimaske). E frekvencie «Solfeggio», «Schumann», e binaurale/izohrone ritmurja thaj e presetura ando interface le anavesa «Pain Relief» vaj «Peak Performance» naj le sciintifiko validacia sar terapia thaj naj le dokazime medicinako efekto (e nava e preseturengo ristaren pe sar indikativo etikete; o interface sikavel o disclaimer paše lende, ando chib e interfaceske); e pagina korkori avertisarel ando panelo e preseturengo. Hramosar tele volumo (tele katar 20% ando ischirdipe), maj but le kan-ekranenca; nikoharsar bare frekvencie pe bari volumo. E audiograma na thovel e medicinako audiograma. E notiture vaš testurja e šunimaske thaj e sigurancia thaj e dikhlipena ando katalogo e frekvencienge (solfeggio, brainwave, Schumann thaj aver, kaj si terapeutiko pretenzii ande sursi) si pharuvde automatiko thaj mangen kontroli katar jek specialisto.

## Startuisaripe lokalo / offline

Ladisar `index.html` thaj putar les ando browseri; na mangel internet. O MIDI kerel buti numa kaj si Web MIDI (sar desktop Chrome), thaj e dukhajli la mikrofonoske mangel jek siguro kontekst (HTTPS vaj jek lokalo fajlo, pherdo le browserisa).

## Licenca

MIT — dikh o fajlo LICENSE

## Audito

2026-10-11 (runda 3): e etikete thode katar o audito thaj o disclaimer si pharuvde RO/EN (mangen nativo kontrolo); disclaimer «bi dokazime medicinako efekto» paše katar e presetura Pain Relief / Peak Performance / Solfeggio.

2026-10-10: verificime (naj rjeci kereja ando kodo, CSP `connect-src 'self'`); thode accesibile nava vaš e komande, kontrasto, avertismento ando footer.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

Frequency Laboratory si jek toolkit Web Audio ando jek fajlo: oscilatora thaj binauralo beats, filtrura thaj efekturi, pianino/MIDI, sequencer, analizatora (FFT, RTA, phase scope), SPL thaj merimasko e khereske katar mikrofono, testurja e šunimaske, zvukurja e ambientoske, sesii programime, resnicho WAV thaj jek baza e frekvencienge. UI ande 8 chiba (RO, EN, FR, IT, ES, PT, DE, HU). O stare garavel pe ando localStorage (cheji `frequencylaboratory.`); e aplikacia na kerel rjeci kereja (CSP `connect-src 'self'`). Naj medicinako aparato.

## Arakhipe e šunimaske thaj limitatori e volumoske (5.1.0)

Jek avertismento le konfirmaciasa («Achaljuvav — aktivisar o zvuko») avel kana startuil: dži atunči o audio avri si mutime. Si ando lo jek **limitatori e volumoske** (jek tavano vaš sa o zvuko bičhado ko boxe/kan-ekrane, ando lende o test e šunimaske): −6 dB sar standardo, regulime katar −30 dB dži ko 0 dB katar e pilula «LIMIT … dB» ando header; o limit garavel pe ando `localStorage` (`frequencylaboratory.volcap`) thaj e konfirmacia numa vaš e sesia. O volumo «Master» ačhel ando limit; e fajlurja resnime (WAV) na si khaldine. Naj medicinako aparato thaj na garantisarel sigurancia vaš e šunimaske: tromaja le volumosa e aparatosko ko minimum.

## Dikh vi: FrequencyLaboratory

**FrequencyLaboratory** (kaja aplikacia) thaj **Frequency Laboratory (generator-frecvente)** si le jek baza kodoski thaj but ristaren pe jek averesa. FrequencyLaboratory si e maj nevi, maj kompleto versia (sistema modulari, profilurja, instrumenturi analizake); generator-frecvente ristarel e klasiko interface le jek panelosa thaj si les e biblioteka e scenengi (sekvenci e binaurale etapenge). E duj aplikacie NAJ khetanipe; use cheji e garavipaske alage (korkoro prefixo) thaj šaj del jek averese konfiguracia prekal jek link (`#state=`). generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Simplo modo e generatoriske thaj biblioteka e scenengi (v5.2.0)

O buton **«Simplo modo e generatoriske»** (opre katar e lokhi navigacia) sikavel numa e panelurja e klasiko generatoriske, [generator-frecvente](https://chiuta.github.io/generator-frecvente/) (oscilatora A/B, display, master, filtro, modulacia, zhumbeso, resnicho, sesii, presetura e userosko, merimasko, biblioteka e preseturengi, akordura, efekturi, pianino, phase scope, RTA, testurja, audiograma, zvukurja e ambientoske, tinnitus, baza e datturenge, drum, sequencer, looper, granulari, vocoder, kompresori multiband) thaj e nevi biblioteka e scenengi. Sa o aver (patch modulari, laboraturja e sintezake, analizatora thaj aver) si **garado, na našado**: ker palpale o kompleto modo sar mangesa. O alosaripe achhel dindo ando godi (`frequencylaboratory.simple`).

E **biblioteka e scenengi** (logika kopiime katar generator-frecvente) si les 6 scene ande lo thaj e tutje: rodipe, ladipe ande sesii, startuisaripe, export/import (pako JSON `gf-scenes`), plano CSV, thaj jek cuno kodo kovlisaripeske `GF1.…` so si **kompatibilo le generator-frecvente**. E scene si numa sekvenci e frekvencienge thaj e binaurale beats: informative thaj eksperimentale, na sastaripe.

O avertismento vaš arakhipe e šunimaske thaj o limitatori e volumoske keren buti ande duj modurja (kamen pe `AudioContext` e paginake, na pe e panelurja). generator-frecvente ačhel, bi pharuvdipe, pe peskiri adresa; e duj aplikacie si ačhe alage. Pharuvdimata: e neve teksturja sas hramome ando Rumunitko thaj Angliko; e pharuvdimata FR/IT/ES/PT/DE/HU (thode sar rindi ando tabela e pharuvdimaske e aplikaciake) si mašinake, na validime katar manusha kaj vakeren e chib sar dakiri.

## Istoria / Changelog

- **5.2.0 — 2026-10-27:** «Simplo modo e generatoriske» (numa e panelurja e generator-frecvente, dino ando godi) + biblioteka e scenengi (6 ande lo, e tutje scene, export/import, plano CSV, kodo kovlisaripeske `GF1.`); avertismento e šunimaske thaj limitatori ande duj modurja; nevo fajlo testoske; CHANGELOG.md (angluno: v5.1.0).
- **5.1.0 — 2026-10-27:** avertismento arakhipeske e šunimaske le konfirmaciasa angla o anglutno zvuko + limitatori e volumoske (tavano, −6 dB standardo, regulime); notica «dikh vi» vaš FrequencyLaboratory; rigi Status/Offline; CHANGELOG.md (angluno: v5.0.0).
- **4.3.9 — 2026-10-22:** Tintiri e atingeripaske: e semnuria «?» ELI5 ashavel 24×24 px (44 px pe pointeria coarse). Palpale audito pe 360 thaj 1366 px (angluno stare, sekcii putarde, panelurja garade): naj ačhilo khanči tintiri tele 24 px thaj khanči tekst tele 12 px.

### 4.3.13 — 2026-10-23

- Fix: e presetura e userosko le chordi dine fala (sar string `freqA`, naj `beatRate`) na phagen maj e panelo e preseturengo; hash CSP kalkulime palpale.

### 4.3.12 — 2026-10-23

- Fix: o startuisaripe na našalel maj te si `module_order_v1` vaj `midi_mappings` ando localStorage phagle (objekto/`null`/numero); hash CSP kalkulime palpale.

### 4.3.11 — 2026-10-23

- Dialoguri: e kutija nativo `alert`/`confirm`/`prompt` si pharuvde le dialoguria `FFF.dialog` accesibile, pharuvde (tastatura, focus trap, Escape) le lesko isto bijandipe (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: tintiri e atingeripaske thaj minimo mariba e teksteske. Tintiri/teksto ranginde ando aplikacia.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600.000 iteracienca, arakhipe anti-clickjacking.

### 4.3.6 — 2026-10-22

korkori cheji `localStorage` le prefixosa `frequencylaboratory.`, mutate automatiko katar e purane cheji `lab_frecv_` (so rodle pe jek averesa le Generator de frecvențe ando isto origin); e presetura importime si verificime (numa e prindžarde chordi, sigurne tipuria, finito numera: jek valuta `1e309` na phagel maj e parametri audioske); chacho service worker thaj manifesto (offline start, installabilo); o numero e versiake ikalado katar o titlo e paginako; dikhlo keyboard focus pe sako komando. mobile thaj accesibilitate polish: teksto minimo 12 px thaj tintiri e atingeripaske minimo 24 px.

### 4.3.5 — 2026-10-22
- Fix pharuvdimaske: shtar help teksturja so ačhile jekh-jekh Angliko ando Rumunitko interface si akana sa Rumunitke; e etikete e stareske sleep-fade, matrica, MIDI-clock, spectrogram-buffer thaj audio-context si lel akana e chib e interfaceske.

### 4.3.4 — 2026-10-22
- Fix pharuvdimaske: e accesibile nava (Share URL, Pluck, Modules, butonura «simplo explicaciaske») si lel akana e chib e interfaceske, na maj khetanipe le Rumunitkonesa; o titlo e paginako si lel e chib; efta help teksturja ando Rumunitko (thaj jek notica vaš e drum-machine) si nevo-hramome sar trubul, na maj mixime Angliko thaj Rumunitko.

### 4.3.3 — 2026-10-22
- Rangino: o accesibilo nav e butonoske Wake lock ando Rumunitko starta akana le dikhlo teksto («Wake lock – menține ecranul activ»), kaj pherel WCAG Label in Name.

### 4.3.2 — 2026-10-19
- E skripturi accesibilitateske e aplikaciake si palpale: accesibile nava automatike vaš komande bi etiketa, o fallback font vaš e lila Ă ă Ș ș Ț ț ando fonturi e display, thaj e regula e dikhle tekstoske ando accesibilo nav (WCAG 2.5.3). Sas lende našade pe galadi ando jek angluno čistipe thaj si dine palpale, le sufixurenca e generime navengere ande 8 chiba. Pindžardo cuno problemo: ando RO interface o accesibilo nav e butonoske «Wake lock» na starta le dikhle tekstosa.

### 4.3.1 — 2026-10-19
- Sa e lungo teksturja (ELI5 help, notiture e use, tutorial, changelogs, katalogo e frekvencienge) ande 8 chiba; o RO interface, kaj sas ješ sar 800 teksturja numa Angliko, si pharuvdo.

### 4.2.1 — 2026-10-19
- Fix: kana ladil katar `#state=<base64>`, e extra parametri ando adresa (sar `&from=generator-frecvente`) na phagen maj o decodingo e stareske.

### 4.2.0 — 2026-10-14
- Backup thaj etiketisaripe e datturengo (fff-kit).

### 12 oktombro 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: e versia thaj e data e ultimo nevipaske si sikavde ando aplikacia

### 11 oktombro 2026
- Anglutni vizita: e standardo chib lel e chib e browserosko (Rumunitko → RO, aver EN) ando than te avel sajekh RO; maj anglal e vizitatora le Anglikone browserosa dikhenas jek mixime RO/EN interface.
- Mutime e trin notificacie (toasts) kana ladil (portamento, micro-tuning, «v4.1.2 loaded · MIDI»), so pokhnenas o header; o mesaji MIDI avel kana si use o MIDI. O Franciko lav «prêt» ande jek lendar vi našel.
- E pilula e dučakenge lel e chib e interfaceske (RO/EN), le etiketenca ARIA khetane.
- v4.1.2: avertismento e volumoske (opre katar 60%, `role=status`, RO/EN) paše katar o volumo master; shortcuts `[` / `]` vaš volumo; CSP pe hash (bi `'unsafe-inline'` ando `script-src`, `blob:` ristardo vaš worklet/resnicho). Testime offline: 0 greši/violacie CSP, 0 horizontalo overflow, axe 0.
- Unificime versia v4.1.2 (titlo, header, manifesto, footer; maj anglal o titlo phenelas v4.0 thaj o footer v4.1).
- O ghid e bajvalipaske (angluno startuisaripe) si les akana butonura RO/EN thaj «Skip» (thaj o gombi Esc), si jek accesibilo dialogo thaj si sa pharuvdo ando Angliko; e moduli/profilurja si pharuvde kana dikhel pe. Pe cune ekrani na maj čhinel o opre.
- E fonturi e display ande lo na si len Ă/Ș/Ț: e elementura so si pe lende bešen pe fonto e teksteske (klasa `dia-fb`), aštar o titlo na maj mixil e glifi (sar «FRECVENȚE», «CONTINUĂ»).
- Axe: 0 violacie (pherdipe ando `<main>`, 18 chordi le `aria-label`, titluria h2 ando «Notiture e use», `aside` vaš e dučaka, o kontejneri e notificaciengo sar region). Rangino «uppended» → «suspended» ando indikatori CTX.
