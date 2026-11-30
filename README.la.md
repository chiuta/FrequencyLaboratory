# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 5.3.3 · **Ultima renovatio:** die 22 Novembris 2026

**Status:** stabilis · **Sine rete (offline):** omnino

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Generator sonorum plenus in pervagatore: oscillatores, binaurales soni, filtra, effectus, clavichordium, analytica et probationes auditus.

**Applicatio in rete:** https://chiuta.github.io/FrequencyLaboratory/

![Imago tabulae](screenshot.en.png)

## Quid sit

Frequency Laboratory (v4.2.0 in titulo applicationis) est laboratorium sonorum in uno HTML fasciculo, super Web Audio API fundatum. Coniungit generatorem tonorum, synthesin, effectus, sessiones programmabiles, instrumenta mensurae per microphonum et basem datorum frequentiarum (Solfeggio, Schumann, binaurales, accordationes, et cetera). Applicatio declarat se non esse curationem medicam et categorias frequentiarum informativas esse.

## Facultates

Facultates infra scriptae in interfacie ut sectiones/moderamina apparent:

- **Generatio:** Osc A et Osc B (sinusoidea, quadrata, triangularis, serrata), modus binauralis (binaural Δ), hard sync, ADSR, portamento, filtra (transmittentia gravia/acuta/zonae, notch, shelf, peaking, comb), sweep, modulatio AM/isochronica (ISO 2/6/10/40 Hz), strepitus albus/roseus/fuscus.
- **Synthesis et effectus:** accordus et arpeggiator, sub-oscillator et supersaw, FM, ring, auto-pan, drive/compressor/EQ quinque zonarum/gate/chorus/flanger/delay/reverb, filtrum formantium vocalium, matrix modulationis LFO, lusor progressionum accordium, sequentiator octo graduum, Karplus-Strong, synthesizator granularis, looper, accordationes (12-TET, iusta, Pythagorica, 19-TET, 31-TET, raga, gamelan, et cetera).
- **Clavichordium et MIDI:** clavier, notae scriptae (e.g. A4), tap tempo, MIDI IN (Web MIDI, tantum in pervagatoribus qui id sustinent), designationes MIDI.
- **Analysis:** oscillographum, spectrum FFT, spectrogramma, histogramma, oscillographum phasis (Lissajous), RTA tertiae octavae, THD aestimata, accordator per microphonum, mensor SPL cum calibratione, mensura cubiculi (room sweep) cum exportatione CSV.
- **Probationes:** identificatio canalium, polaritas, impulsus/chirp, assuefactio sonorum (speaker break-in), audiogramma interactivum (exportatio PNG), ludus „frequentiam cognosce“, congruator tinnitus cum obtegendo notch, soni „culicis“.
- **Soni ambientes** procedurae generati (pluvia, oceanus, ventus, ignis, silva).
- **Sessiones:** gradus programmabiles cum crossfade, exemplaria Meditatio / Somnus / Solfeggio, horologium somni cum fade, registratio WAV sedecim bitorum cum pre-roll.
- **Data:** praeconfigurationes usoris, dilecta, exportatio/importatio JSON, undo/redo, communicatio configurationis per URL, communicatio WAV/JSON (Web Share), themata colorum (Phosphor, Amber, Blue, Mono), Wake Lock, tutorium.
- Interfacies octo linguis (RO, EN, FR, IT, ES, PT, DE, HU); primum lingua servata adhibetur, deinde lingua pervagatoris (alioqui EN), et electio per selectorem linguae facta servatur. Auxilium (ELI5), notae usus, tutorium, acta mutationum et catalogus frequentiarum (circiter 230 introitus cum nominibus et descriptionibus) in omnibus octo linguis exstant, et versio Romanica, in qua circiter 800 textus antea Anglice tantum erant, nunc translata est; nomina propria, formae/codices et nomina communia modorum musicorum ut sunt relinquuntur. Translationes praeter RO et EN automaticae sunt et a loquentibus nativis non comprobatae.

## Ductus usus

1. Paginam aperi et, si opus est, tutorium percurre (`★ TUTORIAL`).
2. Frequentiam in „Osc A“ et formam undae constitue; initio volumen „master“ sub 20% serva (monitio applicationis).
3. Preme `START ▶` (vel Spatium); `STOP ◼` sistit; `PANIC ✕` (vel `P`) statim sistit.
4. Pro binaurali, „Osc B“ incipe, „binaural mode“ activa et „binaural Δ“ constitue; auriculis utere.
5. Sectiones in taenia modulorum explora (Chords, Effects, Piano, RTA, Audiogram, Ambient, Presets, Database, et cetera).
6. Compendia: Spatium incipit/sistit, `P` panic, `R` registrat, `↑/↓` frequentia A ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` forma undae, `[` / `]` volumen master ∓5%, `S` adaequatio ad notam, `D` drone, `?` index compendiorum, `Esc` claudit.
7. Registratio: `▶ START RECORDING`, deinde `↓ DOWNLOAD WAV`.
8. Praeconfigurationes: nomine servare, deinde `↑ EXPORT JSON` ad exemplar subsidiarium et `↓ IMPORT JSON` ad restitutionem (importatio cum praeconfigurationibus exstantibus miscetur).
9. Microphonum (SPL, accordator, RTA per microphonum, room sweep) tantum ad petitionem activatur; pervagator licentiam petit.

## Secretum et rete

- **Repositorium locale:** `localStorage`, claves cum praefixo `frequencylaboratory.` (lingua, thema, praeconfigurationes, dilecta, designationes MIDI, ordo/status modulorum, signa introductionis). Data situs delere praeconfigurationes delet; exportatione JSON ad exemplar subsidiarium utere.
- **Rete:** applicatio nullas petitiones `fetch` facit nec scripta aut typos externos onerat. CSP in pagina `connect-src` ad `'self'` limitat. Nexus (Buy Me a Coffee, alexio.tf, creativecommons.org) hyperligamenta sunt, quae tantum clic aperiuntur.
- Microphonum localiter adhibetur, tantum post licentiam datam; applicatio sonum nusquam mittit.

## Declinatio responsalitatis

Contentum informativum/educativum. Applicatio non est instrumentum medicum neque curatio et consilium medicum non substituit (etiam de tinnitu, dolore vel difficultatibus auditus). Frequentiae „Solfeggio“, „Schumann“, rhythmi binaurales/isochronici et praeconfigurationes in interfacie nominatae „Pain Relief“ vel „Peak Performance“ nullam validationem scientificam ut therapia habent nec effectum medicum probatum (nomina praeconfigurationum ut tituli indicativi servantur; interfacies declinationem iuxta eas ostendit, lingua interfaciei); pagina ipsa in tabula praeconfigurationum monet. Volumine humili utere (initio sub 20%), praesertim cum auriculis; frequentias altas magno volumine vita. Audiogramma audiogramma medicum non substituit. Notae probationum auditus et securitatis et descriptiones in catalogo frequentiarum (solfeggio, undae cerebri, Schumann, et cetera, quae in fontibus asserta therapeutica ferunt) automatice translatae sunt et recognitione specialistae egent.

## Cursus locale / sine rete

`index.html` deonera et in pervagatore aperi; rete non requirit. MIDI tantum ubi Web MIDI exstat operatur (e.g. Chrome in mensa laboris), et aditus ad microphonum contextum securum requirit (HTTPS vel fasciculum locale, pro pervagatore).

## Licentia

MIT — vide fasciculum LICENSE

## Recognitio

2026-10-11 (circuitus 3): tituli recognitione additi et declinatio RO/EN translati sunt (recognitione a loquentibus nativis egent); declinatio „nullus effectus medicus probatus“ iuxta praeconfigurationes Pain Relief / Peak Performance / Solfeggio.

2026-10-10: verificatum (nullae petitiones retis in codice, CSP `connect-src 'self'`); nomina accessibilia moderaminibus addita, contrastus, monitio in pede paginae.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Frequency Laboratory est copia instrumentorum Web Audio in uno fasciculo: oscillatores et pulsus binaurales, filtra et effectus, clavichordium/MIDI, sequentiator, analytica (FFT, RTA, oscillographum phasis), SPL et mensura cubiculi per microphonum, probationes auditus, soni ambientes, sessiones programmabiles, registratio WAV et basis datorum frequentiarum. Interfacies octo linguis (RO, EN, FR, IT, ES, PT, DE, HU). Status in localStorage servatur (claves `frequencylaboratory.`); applicatio nullas petitiones retis facit (CSP `connect-src 'self'`). Non est instrumentum medicum.

## Tutela auditus et limitator voluminis (5.1.0)

Monitio cum confirmatione („I understand — enable sound“) in initio apparet: usque tum exitus soni silet. **Limitator voluminis** (fastigium pro omni sono ad altavoces/auricula misso, etiam probatione auditus) inaedificatus est: −6 dB per defaltam, a −30 dB ad 0 dB per pilulam „LIMIT … dB“ in capite mutabilis; limes in `localStorage` servatur (`frequencylaboratory.volcap`) et confirmatio tantum pro sessione. Volumen „Master“ intra limitem manet; fasciculi registrati (WAV) non afficiuntur. Non est instrumentum medicum nec securitatem auditus spondet: cum volumine instrumenti minimo incipe.

## Vide etiam: FrequencyLaboratory

**FrequencyLaboratory** (haec applicatio) et **Frequency Laboratory (generator-frecvente)** eandem basem codicis communicant et multum inter se congruunt. FrequencyLaboratory est versio recentior et plenior (systema modulare, profila, instrumenta analyseos); generator-frecvente interfaciem classicam unius tabulae servat et bibliothecam scaenarum habet (series graduum binauralium). Duae applicationes NON coniunctae sunt; claves repositorii separatas (praefixum proprium) adhibent et configurationem inter se per nexum (`#state=`) tradere possunt. generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Modus generatoris simplex et bibliotheca scaenarum (v5.2.0)

Pulsator **„Simple generator mode“** (supra navigationem celerem) tantum tabulas generatoris classici, [generator-frecvente](https://chiuta.github.io/generator-frecvente/), ostendit (oscillatores A/B, monstratio, master, filtrum, modulatio, strepitus, registratio, sessiones, praeconfigurationes usoris, mensura, bibliotheca praeconfigurationum, accordus, effectus, clavichordium, oscillographum phasis, RTA, probationes, audiogramma, soni ambientes, tinnitus, basis datorum, drum, sequentiator, looper, granular, vocoder, compressor multizonalis) et novam bibliothecam scaenarum. Cetera omnia (patch modulare, laboratoria synthesis, analytica, et cetera) **abscondita, non remota** sunt: ad modum plenum quovis tempore redi. Electio memoriae mandatur (`frequencylaboratory.simple`).

**Bibliotheca scaenarum** (logica ex generator-frecvente transcripta) 6 scaenas inaedificatas et tuas continet: quaestio, onerare in sessiones, exsequi, exportatio/importatio (fasciculus JSON `gf-scenes`), consilium CSV, et breve signum communicationis `GF1.…`, quod **cum generator-frecvente congruit**. Scaenae sunt tantum series frequentiarum et pulsuum binauralium: informativae et experimentales, non curatio.

Monitio tutelae auditus et limitator voluminis in utroque modo operantur (in `AudioContext` paginae agunt, non in tabulas). generator-frecvente manet praesto, immutatus, ad suam inscriptionem; duae applicationes adhuc separatae sunt. Translationes: novi textus Romanice et Anglice scripti sunt; translationes FR/IT/ES/PT/DE/HU (ut ordines tabulae translationum applicationis additae) machinales sunt, a loquentibus nativis non comprobatae.

## Historia / Acta mutationum

- **5.2.0 — 2026-10-27:** „Simple generator mode“ (tantum tabulae generator-frecvente, memoriae mandatus) + bibliotheca scaenarum (6 inaedificatae, scaenae propriae, exportatio/importatio, consilium CSV, signum communicationis `GF1.`); monitio auditus et limitator in utroque modo; novus fasciculus probationum; CHANGELOG.md (prior: v5.1.0).
- **5.1.0 — 2026-10-27:** monitio tutelae auditus cum confirmatione ante primum sonum + limitator voluminis (fastigium, −6 dB per defaltam, mutabile); nota „vide etiam“ pro FrequencyLaboratory; lineae Status/Offline; CHANGELOG.md (prior: v5.0.0).
- **4.3.9 — 2026-10-22:** Scopi tactus: signa „?“ ELI5 ad 24×24 px perveniunt (44 px in indicibus crassis). Iterata recognitio ad 360 et 1366 px (status initialis, sectiones expansae, tabulae absconditae): nullus scopus infra 24 px nec textus infra 12 px manet.

### 4.3.13 — 2026-10-23

- Correctio: praeconfigurationes usoris cum campis male typatis (e.g. catena `freqA`, `beatRate` deficiens) tabulam praeconfigurationum non iam frangunt; hash CSP iterum computatus.

### 4.3.12 — 2026-10-23

- Correctio: initium non iam deficit cum `module_order_v1` vel `midi_mappings` in localStorage corrupta sunt (obiectum/`null`/numerus); hash CSP iterum computatus.

### 4.3.11 — 2026-10-23

- Dialogi: capsae nativae `alert`/`confirm`/`prompt` dialogis `FFF.dialog` accessibilibus et translatis (tabula clavium, captura foci, Escape) eodem modo agentibus substitutae sunt (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: scopi tactus et magnitudo textus minima. Scopi tactus/textus in applicatione correcti.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 4.3.6 — 2026-10-22

claves `localStorage` propriae cum praefixo `frequencylaboratory.`, ex veteribus clavibus `lab_frecv_` (quae cum Generator de frecvențe in eadem origine collidebant) automatice migratae; praeconfigurationes importatae validantur (tantum campi noti, typi recti, numeri finiti: valor `1e309` parametros soni non iam frangit); verus service worker et manifest (initium sine rete, installabilis); numerus versionis e titulo paginae remotus; focus tabulae clavium conspicuus in omni moderamine. perfectio pro telephoniis mobilibus et accessibilitate: textus saltem 12 px et scopi tactus saltem 24 px.

### 4.3.5 — 2026-10-22
- Correctio translationis: quattuor textus auxilii, qui in interfacie Romanica adhuc dimidia ex parte Anglici erant, nunc plene Romanici sunt; tituli status sleep-fade, matrix, MIDI-clock, spectrogram-buffer et audio-context nunc linguam interfaciei sequuntur.

### 4.3.4 — 2026-10-22
- Correctio translationis: nomina accessibilia (Share URL, Pluck, Modules, pulsatores „simple explanation“) nunc linguam interfaciei sequuntur, non Romanicam miscent; titulus paginae linguam sequitur; septem textus auxilii Romanice (et nota de drum-machine) recte rescripti sunt, non Anglicam et Romanicam miscentes.

### 4.3.3 — 2026-10-22
- Correctum: nomen accessibile Romanicum pulsatoris Wake lock nunc a textu conspicuo incipit („Wake lock – menține ecranul activ“), WCAG Label in Name explens.

### 4.3.2 — 2026-10-19
- Scripta accessibilitatis applicationis iterum adsunt: nomina accessibilia automatica pro moderaminibus sine titulo, typus subsidiarius pro litteris Ă ă Ș ș Ț ț in typis monstrationis, et regula textus conspicui in nomine accessibili (WCAG 2.5.3). Errore in purgatione priore remota erant et restituta sunt, cum suffixis nominum generatorum in 8 linguis. Parvum vitium notum: in interfacie RO nomen accessibile pulsatoris „Wake lock“ a textu suo conspicuo non incipit.

### 4.3.1 — 2026-10-19
- Omnes textus longi (auxilium ELI5, notae usus, tutorium, acta mutationum, catalogus frequentiarum) in 8 linguis; interfacies Romanica, quae adhuc circiter 800 textus Anglice tantum habebat, translata est.

### 4.2.1 — 2026-10-19
- Correctio: cum ex `#state=<base64>` oneratur, parametri additicii in inscriptione (e.g. `&from=generator-frecvente`) decodificationem status non iam frangunt.

### 4.2.0 — 2026-10-14
- Exemplar subsidiarium et notatio datorum (fff-kit).

### Die 12 Octobris 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: versio et dies ultimae renovationis in applicatione monstrantur

### Die 11 Octobris 2026
- Prima visitatio: lingua praedefinita linguam pervagatoris sequitur (Romanice → RO, alioqui EN), non semper RO; antea visitatores cum pervagatore Anglico interfaciem mixtam RO/EN videbant.
- Tres notificationes (toasts) in onerando remotae sunt (portamento, micro-accordatio, „v4.1.2 loaded · MIDI“), quae caput operiebant; nuntius MIDI apparet cum MIDI adhibetur. Vox Gallica „prêt“ in una earum etiam evanescit.
- Pilula donationum linguam interfaciei sequitur (RO/EN), etiam tituli ARIA.
- v4.1.2: monitio voluminis (supra 60%, `role=status`, RO/EN) iuxta volumen master; compendia `[` / `]` pro volumine; CSP per hash (sine `'unsafe-inline'` in `script-src`, `blob:` pro worklet/registratione servatum). Probatum sine rete: 0 errores/violationes CSP, 0 exundatio horizontalis, axe 0.
- Versio unificata v4.1.2 (titulus, caput, manifest, pes; antea titulus v4.0 et pes v4.1 dicebant).
- Ductus salutationis (primus cursus) nunc pulsatores RO/EN et „Skip“ (et clavem Esc) habet, dialogus accessibilis est et plene in Anglicum translatus; moduli/profila in monstrando transferuntur. In tabulis brevibus summam partem non iam abscindit.
- Typi monstrationis inclusi Ă/Ș/Ț non continent: elementa affecta ad typum textus transeunt (classis `dia-fb`), ita titulus glyphas non iam miscet (e.g. „FRECVENȚE“, „CONTINUĂ“).
- Axe: 0 violationes (contentum in `<main>`, 18 campi cum `aria-label`, tituli h2 in „Usage notes“, `aside` pro donationibus, receptaculum notificationum ut regio). Correctum „uppended“ → „suspended“ in indicatore CTX.
