# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 5.3.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila · **Senrete (offline):** tute

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompleta sonĝeneratoro en la retumilo: oscilatoroj, binauraj sonoj, filtriloj, efektoj, pianino, analizilĉoj kaj aŭdotestoj.

**Retaplikaĵo:** https://chiuta.github.io/FrequencyLaboratory/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Frequency Laboratory (v4.2.0 en la titolo de la aplikaĵo) estas sonlaboratorio en unu HTML-dosiero, bazita sur la Web Audio API. Ĝi kunigas tongeneratoron, sintezon, efektojn, programeblajn seancojn, mezurilojn per mikrofono kaj datumbazon de frekvencoj (Solfeggio, Schumann, binauraj, agordoj ktp.). La aplikaĵo deklaras, ke ĝi ne estas medicina traktado kaj ke la frekvencaj kategorioj estas nur informaj.

## Funkcioj

La suba funkcioj aperas kiel sekcioj/reguliloj en la interfaco:

- **Generado:** Osc A kaj Osc B (sinusa, kvadrata, triangula, segdenta), binaura reĝimo (binaural Δ), hard sync, ADSR, portamento, filtriloj (malalt-/alt-/bendpasa, notch, shelf, peaking, comb), sweep, AM/izokrona modulado (ISO 2/6/10/40 Hz), blanka/rozkolora/bruna bruo.
- **Sintezo kaj efektoj:** akordoj kaj arpeĝilo, sub-oscilatoro kaj supersaw, FM, ring, auto-pan, drive/kompresoro/5-benda EQ/gate/chorus/flanger/delay/reverb, voĉa formanta filtrilo, LFO-modulada matrico, ludilo de akordaj progresioj, 8-paŝa sekvencilo, Karplus-Strong, grajna sintezilo, looper, agordoj (12-TET, pura, pitagora, 19-TET, 31-TET, raga, gamelano ktp.).
- **Pianino kaj MIDI:** klavaro, tajpitaj notoj (ekz. A4), tap tempo, MIDI IN (Web MIDI, nur en retumiloj, kiuj subtenas ĝin), MIDI-mapadoj.
- **Analizo:** oscilografo, FFT-spektro, spektrogramo, histogramo, faza oscilografo (Lissajous), 1/3-oktava RTA, taksita THD, agordilo per mikrofono, SPL-mezurilo kun kalibrado, ĉambra mezurado (room sweep) kun CSV-eksporto.
- **Testoj:** identigo de kanaloj, polareco, impulso/chirp, enŝoviĝo de laŭtparoliloj, interaga aŭdiogramo (PNG-eksporto), ludo „identigu la frekvencon“, tinitusa kongruigilo kun notch-maskado, „moskitaj“ sonoj.
- **Ĉirkaŭaj sonoj** procedure generitaj (pluvo, oceano, vento, fajro, arbaro).
- **Seancoj:** programeblaj etapoj kun crossfade, ŝablonoj Meditado / Dormo / Solfeggio, dormo-tempigilo kun fade, 16-bita WAV-registrado kun pre-roll.
- **Datumoj:** uzantaj antaŭagordoj, ŝatlisto, JSON-eksporto/importo, undo/redo, kunhavigo de agordo per URL, kunhavigo de WAV/JSON (Web Share), kolortemoj (Phosphor, Amber, Blue, Mono), Wake Lock, lernilo.
- Interfaco en 8 lingvoj (RO, EN, FR, IT, ES, PT, DE, HU); unue estas uzata la konservita lingvo, poste la lingvo de la retumilo (alie EN), kaj la elekto farita per la lingva elektilo estas konservata. La helpo (ELI5), la uzaj notoj, la lernilo, la ŝanĝoprotokoloj kaj la katalogo de frekvencoj (ĉirkaŭ 230 eroj kun nomoj kaj priskriboj) ekzistas en ĉiuj 8 lingvoj, kaj la rumana versio, en kiu ĉirkaŭ 800 tekstoj antaŭe estis nur en la angla, nun estas tradukita; propraj nomoj, formatoj/kodoj kaj la normaj nomoj de la muzikaj modoj restas neŝanĝitaj. La tradukoj krom RO kaj EN estas aŭtomataj kaj ne estas kontrolitaj de denaskaj parolantoj.

## Uzogvidilo

1. Malfermu la paĝon kaj, se necese, trairu la lernilon (`★ TUTORIAL`).
2. Agordu la frekvencon en „Osc A“ kaj la ondformon; komence tenu la „master“-volumon sub 20% (averto de la aplikaĵo).
3. Premu `START ▶` (aŭ Spacon); `STOP ◼` haltigas; `PANIC ✕` (aŭ `P`) haltigas tuj.
4. Por binaura, ekigu „Osc B“, ŝaltu „binaural mode“ kaj agordu „binaural Δ“; uzu kapaŭskultilojn.
5. Esploru la sekciojn en la modula strio (Chords, Effects, Piano, RTA, Audiogram, Ambient, Presets, Database ktp.).
6. Fulmoklavoj: Spaco ekigi/halti, `P` panic, `R` registri, `↑/↓` frekvenco A ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` ondformo, `[` / `]` master-volumo ∓5%, `S` alĝustigo al noto, `D` drone, `?` listo de fulmoklavoj, `Esc` fermas.
7. Registrado: `▶ START RECORDING`, poste `↓ DOWNLOAD WAV`.
8. Antaŭagordoj: konservu kun nomo, poste `↑ EXPORT JSON` por savkopio kaj `↓ IMPORT JSON` por restaŭro (la importo kunfandiĝas kun la ekzistantaj antaŭagordoj).
9. La mikrofono (SPL, agordilo, mikrofona RTA, room sweep) aktiviĝas nur laŭ peto; la retumilo petas permeson.

## Privateco kaj reto

- **Loka konservado:** `localStorage`, ŝlosiloj kun la prefikso `frequencylaboratory.` (lingvo, temo, antaŭagordoj, ŝatlisto, MIDI-mapadoj, ordo/stato de moduloj, enkondukaj markoj). Forviŝo de la retejaj datumoj forigas la antaŭagordojn; uzu la JSON-eksporton por savkopio.
- **Reto:** la aplikaĵo faras neniujn `fetch`-petojn kaj ŝarĝas neniujn eksterajn skriptojn aŭ tiparojn. La CSP en la paĝo limigas `connect-src` al `'self'`. La ligiloj (Buy Me a Coffee, alexio.tf, creativecommons.org) estas hiperligoj malfermataj nur per klako.
- La mikrofono estas uzata loke, nur post donado de permeso; la aplikaĵo sendas la sonon nenien.

## Rezigno de respondeco

Informa/eduka enhavo. La aplikaĵo ne estas medicina aparato nek traktado kaj ne anstataŭas medicinan konsilon (inkluzive por tinitus, doloro aŭ aŭdaj problemoj). La frekvencoj „Solfeggio“, „Schumann“, la binauraj/izokronaj ritmoj kaj la antaŭagordoj en la interfaco nomitaj „Pain Relief“ aŭ „Peak Performance“ ne havas scienan validigon kiel terapio kaj neniun pruvitan medicinan efikon (la nomoj de la antaŭagordoj restas kiel indikaj etikedoj; la interfaco montras la rezignon apud ili, en la lingvo de la interfaco); la paĝo mem avertas en la panelo de antaŭagordoj. Uzu malaltan volumon (komence sub 20%), precipe kun kapaŭskultiloj; evitu altajn frekvencojn je alta volumo. La aŭdiogramo ne anstataŭas medicinan aŭdiogramon. La notoj pri aŭdotestoj kaj sekureco kaj la priskriboj en la katalogo de frekvencoj (solfeggio, cerbondoj, Schumann ktp., kiuj en la fontoj portas terapiajn asertojn) estas tradukitaj aŭtomate kaj bezonas kontrolon de fakulo.

## Loka ruligo / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi ne postulas interreton. MIDI funkcias nur kie ekzistas Web MIDI (ekz. labortabla Chrome), kaj aliro al la mikrofono postulas sekuran kuntekston (HTTPS aŭ loka dosiero, laŭ la retumilo).

## Licenco

MIT — vidu la dosieron LICENSE

## Revizio

2026-10-11 (ronda 3): la etikedoj aldonitaj de la revizio kaj la rezigno estas tradukitaj RO/EN (ili bezonas kontrolon de denaskaj parolantoj); rezigno „neniu pruvita medicina efiko“ apud la antaŭagordoj Pain Relief / Peak Performance / Solfeggio.

2026-10-10: kontrolita (neniuj retpetoj en la kodo, CSP `connect-src 'self'`); aldonitaj alireblaj nomoj por la reguliloj, kontrasto, averto en la piedlinio.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Frequency Laboratory estas unudosiera ilaro de Web Audio: oscilatoroj kaj binauraj batoj, filtriloj kaj efektoj, pianino/MIDI, sekvencilo, analiziloj (FFT, RTA, faza oscilografo), SPL kaj ĉambra mezurado per mikrofono, aŭdotestoj, ĉirkaŭaj sonoj, programeblaj seancoj, WAV-registrado kaj datumbazo de frekvencoj. Interfaco en 8 lingvoj (RO, EN, FR, IT, ES, PT, DE, HU). La stato estas konservata en localStorage (ŝlosiloj `frequencylaboratory.`); la aplikaĵo faras neniujn retpetojn (CSP `connect-src 'self'`). Ĝi ne estas medicina aparato.

## Aŭdoprotekto kaj volumlimigilo (5.1.0)

Averto kun konfirmo („I understand — enable sound“) aperas ĉe starto: ĝis tiam la sonelirejo estas silentigita. Enkonstruita estas **volumlimigilo** (plafono por ĉiu sono sendata al laŭtparoliloj/kapaŭskultiloj, inkluzive de la aŭdotesto): −6 dB implicite, alĝustigebla de −30 dB ĝis 0 dB per la pilolo „LIMIT … dB“ en la kapo; la limo estas konservata en `localStorage` (`frequencylaboratory.volcap`) kaj la konfirmo nur por la seanco. La „Master“-volumo restas ene de la limo; registritaj dosieroj (WAV) ne estas tuŝitaj. Ĝi ne estas medicina aparato kaj ne garantias aŭdosekurecon: komencu kun la aparata volumo minimuma.

## Vidu ankaŭ: FrequencyLaboratory

**FrequencyLaboratory** (ĉi tiu aplikaĵo) kaj **Frequency Laboratory (generator-frecvente)** havas komunan kodbazon kaj multe interkovras. FrequencyLaboratory estas la pli nova, pli kompleta versio (modula sistemo, profiloj, analizaj iloj); generator-frecvente konservas la klasikan unupanelan interfacon kaj havas la scenaron (sekvencoj de binauraj etapoj). La du aplikaĵoj NE estas kunfanditaj; ili uzas apartajn konservoŝlosilojn (propran prefikson) kaj povas transdoni agordon unu al la alia per ligilo (`#state=`). generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Simpla generatora reĝimo kaj sceneja biblioteko (v5.2.0)

La butono **„Simple generator mode“** (super la rapida navigado) montras nur la panelojn de la klasika generatoro, [generator-frecvente](https://chiuta.github.io/generator-frecvente/) (oscilatoroj A/B, ekrano, master, filtrilo, modulado, bruo, registrado, seancoj, uzantaj antaŭagordoj, mezurado, biblioteko de antaŭagordoj, akordoj, efektoj, pianino, faza oscilografo, RTA, testoj, aŭdiogramo, ĉirkaŭaj sonoj, tinitus, datumbazo, drum, sekvencilo, looper, granular, vocoder, plurbenda kompresoro) kaj la novan scenejan bibliotekon. Ĉio alia (modula patch, sintezaj laboratorioj, analiziloj ktp.) estas **kaŝita, ne forigita**: reiru al la plena reĝimo iam ajn. La elekto estas memorata (`frequencylaboratory.simple`).

La **sceneja biblioteko** (logiko kopiita el generator-frecvente) tenas 6 enkonstruitajn scenojn kaj viajn proprajn: serĉo, ŝargo en seancojn, ruligo, eksporto/importo (JSON-pako `gf-scenes`), plano-CSV, kaj mallonga kunhavigkodo `GF1.…`, kiu estas **kongrua kun generator-frecvente**. Scenoj estas nur sekvencoj de frekvencoj kaj binauraj batoj: informaj kaj eksperimentaj, ne traktado.

La aŭdoprotekta averto kaj la volumlimigilo funkcias en ambaŭ reĝimoj (ili agas sur la `AudioContext` de la paĝo, ne sur la paneloj). generator-frecvente restas disponebla, neŝanĝita, ĉe sia propra adreso; la du aplikaĵoj ankoraŭ estas apartaj. Tradukoj: la novaj tekstoj estis skribitaj en la rumana kaj la angla; la tradukoj FR/IT/ES/PT/DE/HU (aldonitaj kiel vicoj de la traduktabelo de la aplikaĵo) estas maŝintradukoj, ne validigitaj de denaskaj parolantoj.

## Historio / Ŝanĝoprotokolo

- **5.2.0 — 2026-10-27:** „Simple generator mode“ (nur la paneloj de generator-frecvente, memorata) + sceneja biblioteko (6 enkonstruitaj, propraj scenoj, eksporto/importo, plano-CSV, kunhavigkodo `GF1.`); aŭdoaverto kaj limigilo en ambaŭ reĝimoj; nova testdosiero; CHANGELOG.md (antaŭa: v5.1.0).
- **5.1.0 — 2026-10-27:** aŭdoprotekta averto kun konfirmo antaŭ la unua sono + volumlimigilo (plafono, −6 dB implicite, alĝustigebla); noto „vidu ankaŭ“ por FrequencyLaboratory; linioj Status/Offline; CHANGELOG.md (antaŭa: v5.0.0).
- **4.3.9 — 2026-10-22:** Tuŝceloj: la ELI5-signoj „?“ atingas 24×24 px (44 px ĉe malfajnaj montriloj). Reaudito je 360 kaj 1366 px (komenca stato, disfalditaj sekcioj, kaŝitaj paneloj): ne restas celo sub 24 px nek teksto sub 12 px.

### 4.3.13 — 2026-10-23

- Riparo: uzantaj antaŭagordoj kun malĝuste tipitaj kampoj (ekz. ĉeno `freqA`, mankanta `beatRate`) ne plu rompas la panelon de antaŭagordoj; la CSP-haŝo rekalkulita.

### 4.3.12 — 2026-10-23

- Riparo: la starto ne plu malsukcesas kiam `module_order_v1` aŭ `midi_mappings` en localStorage estas koruptaj (objekto/`null`/nombro); la CSP-haŝo rekalkulita.

### 4.3.11 — 2026-10-23

- Dialogoj: la denaskaj skatoloj `alert`/`confirm`/`prompt` estis anstataŭitaj per alireblaj, tradukitaj dialogoj `FFF.dialog` (klavaro, fokuskaptilo, Escape) kun sama konduto (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco. Tuŝceloj/teksto riparitaj en la aplikaĵo.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 4.3.6 — 2026-10-22

propraj ŝlosiloj `localStorage` kun la prefikso `frequencylaboratory.`, aŭtomate migritaj el la malnovaj ŝlosiloj `lab_frecv_` (kiuj koliziis kun Generator de frecvențe sur la sama deveno); importitaj antaŭagordoj estas validigataj (nur konataj kampoj, ĝustaj tipoj, finiaj nombroj: valoro `1e309` ne plu rompas la sonparametrojn); vera service worker kaj manifest (senreta starto, instalebla); versionumero forigita el la paĝa titolo; videbla klavara fokuso sur ĉiu reguligilo. poluro por poŝtelefonoj kaj alireblo: teksto de almenaŭ 12 px kaj tuŝceloj de almenaŭ 24 px.

### 4.3.5 — 2026-10-22
- Traduka riparo: kvar helptekstoj, kiuj ankoraŭ estis duone anglaj en la rumana interfaco, nun estas tute rumanaj; la statetikedoj de sleep-fade, matrix, MIDI-clock, spectrogram-buffer kaj audio-context nun sekvas la lingvon de la interfaco.

### 4.3.4 — 2026-10-22
- Traduka riparo: alireblaj nomoj (Share URL, Pluck, Modules, butonoj „simple explanation“) nun sekvas la lingvon de la interfaco anstataŭ miksi la rumanan; la paĝa titolo sekvas la lingvon; sep helptekstoj en la rumana (kaj noto pri la drum-machine) estis ĝuste reskribitaj anstataŭ miksi la anglan kaj rumanan.

### 4.3.3 — 2026-10-22
- Riparita: la rumana alirebla nomo de la butono Wake lock nun komenciĝas per la videbla teksto („Wake lock – menține ecranul activ“), plenumante WCAG Label in Name.

### 4.3.2 — 2026-10-19
- La alireblecaj skriptoj de la aplikaĵo denove ĉeestas: aŭtomataj alireblaj nomoj por reguliloj sen etikedo, rezerva tiparo por la literoj Ă ă Ș ș Ț ț en la ekrantiparoj, kaj la regulo pri videbla teksto en la alirebla nomo (WCAG 2.5.3). Ili estis forigitaj erare en pli frua purigo kaj restarigitaj, kun la sufiksoj de la generitaj nomoj en 8 lingvoj. Konata malgranda problemo: en la RO-interfaco la alirebla nomo de la butono „Wake lock“ ne komenciĝas per sia videbla teksto.

### 4.3.1 — 2026-10-19
- Ĉiuj longaj tekstoj (ELI5-helpo, uzaj notoj, lernilo, ŝanĝoprotokoloj, katalogo de frekvencoj) en 8 lingvoj; la rumana interfaco, kiu ankoraŭ havis ĉirkaŭ 800 nur-anglajn tekstojn, estas tradukita.

### 4.2.1 — 2026-10-19
- Riparo: dum ŝargo el `#state=<base64>`, kromaj parametroj en la adreso (ekz. `&from=generator-frecvente`) ne plu rompas la dekodadon de la stato.

### 4.2.0 — 2026-10-14
- Savkopio kaj datuma etikedado (fff-kit).

### 12 oktobro 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11 oktobro 2026
- Unua vizito: la implicita lingvo sekvas la lingvon de la retumilo (rumana → RO, alie EN) anstataŭ ĉiam esti RO; antaŭe vizitantoj kun angla retumilo vidis miksitan RO/EN-interfacon.
- Forigitaj la tri sciigoj (toasts) ĉe ŝargo (portamento, mikro-agordo, „v4.1.2 loaded · MIDI“), kiuj interkovris la kapon; la MIDI-mesaĝo aperas kiam MIDI estas uzata. La franca vorto „prêt“ en unu el ili ankaŭ malaperas.
- La donac-pilolo sekvas la lingvon de la interfaco (RO/EN), inkluzive de la ARIA-etikedoj.
- v4.1.2: volumavero (super 60%, `role=status`, RO/EN) apud la master-volumo; fulmoklavoj `[` / `]` por volumo; CSP laŭ haŝo (neniu `'unsafe-inline'` en `script-src`, `blob:` konservita por la worklet/registrado). Testita senrete: 0 CSP-eraroj/malobservoj, 0 horizontala superfluo, axe 0.
- Unuigita versio v4.1.2 (titolo, kapo, manifest, piedlinio; antaŭe la titolo diris v4.0 kaj la piedlinio v4.1).
- La bonveniga gvidilo (unua ruligo) nun havas butonojn RO/EN kaj „Skip“ (plus la klavon Esc), estas alirebla dialogo kaj estas tute tradukita en la anglan; la moduloj/profiloj estas tradukataj dum montrado. Sur mallongaj ekranoj ĝi ne plu detranĉas la supron.
- La enigitaj ekrantiparoj ne enhavas Ă/Ș/Ț: la tuŝitaj elementoj ŝanĝas al la teksta tiparo (klaso `dia-fb`), do la titolo ne plu miksas glifojn (ekz. „FRECVENȚE“, „CONTINUĂ“).
- Axe: 0 malobservoj (enhavo en `<main>`, 18 kampoj kun `aria-label`, h2-titoloj en „Usage notes“, `aside` por donacoj, la sciiga ujo kiel regiono). Korektita „uppended“ → „suspended“ en la CTX-indikilo.
