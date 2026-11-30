# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 5.3.3 · **Posledná aktualizácia:** 22. 11. 2026

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompletný zvukový generátor v prehliadači: oscilátory, binaurálne tóny, filtre, efekty, klavír, analyzátory a testy sluchu.

**Aplikácia online:** https://chiuta.github.io/FrequencyLaboratory/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Frequency Laboratory (v4.2.0 v názve aplikácie) je zvukové laboratórium v jedinom súbore HTML, založené na Web Audio API. Spája generátor tónov, syntézu, efekty, programovateľné relácie, nástroje na meranie pomocou mikrofónu a databázu frekvencií (Solfeggio, Schumann, binaurálne, ladenia atď.). Aplikácia uvádza, že nejde o lekársku liečbu a že kategórie frekvencií sú informatívne.

## Funkcie

Nižšie uvedené funkcie sa v rozhraní zobrazujú ako sekcie/ovládacie prvky:

- **Generovanie:** Osc A a Osc B (sínus, obdĺžnik, trojuholník, pílový priebeh), binaurálny režim (binaural Δ), hard sync, ADSR, portamento, filtre (dolná/horná/pásmová priepusť, notch, shelf, peaking, comb), sweep, AM/izochronická modulácia (ISO 2/6/10/40 Hz), biely/ružový/hnedý šum.
- **Syntéza a efekty:** akordy a arpeggiator, sub-oscilátor a supersaw, FM, ring, auto-pan, drive/kompresor/5-pásmový EQ/gate/chorus/flanger/delay/reverb, vokálový formantový filter, matica LFO modulácie, prehrávač postupností akordov, 8-krokový step sekvencer, Karplus-Strong, granulárny syntetizátor, looper, ladenia (12-TET, čisté, pytagorejské, 19-TET, 31-TET, raga, gamelan atď.).
- **Klavír a MIDI:** klávesnica, písané noty (napr. A4), tap tempo, MIDI IN (Web MIDI, len v prehliadačoch, ktoré ho podporujú), mapovania MIDI.
- **Analýza:** osciloskop, FFT spektrum, spektrogram, histogram, fázový osciloskop (Lissajous), 1/3-oktávový RTA, odhadované THD, mikrofónový ladič, merač SPL s kalibráciou, meranie miestnosti (room sweep) s exportom do CSV.
- **Testy:** identifikácia kanálov, polarita, impulz/chirp, zahrávanie reproduktorov, interaktívny audiogram (export do PNG), hra „spoznaj frekvenciu“, tinnitus matcher s maskovaním notch, tóny „komár“.
- **Okolité zvuky** generované procedurálne (dážď, oceán, vietor, oheň, les).
- **Relácie:** programovateľné fázy s crossfade, šablóny Meditácia / Spánok / Solfeggio, časovač spánku so stlmením, 16-bitový záznam WAV s pre-roll.
- **Údaje:** používateľské predvoľby, obľúbené, export/import JSON, undo/redo, zdieľanie konfigurácie cez URL, zdieľanie WAV/JSON (Web Share), farebné témy (Phosphor, Amber, Blue, Mono), Wake Lock, návod.
- Rozhranie v 8 jazykoch (RO, EN, FR, IT, ES, PT, DE, HU); najprv sa použije uložený jazyk, potom jazyk prehliadača (inak EN) a voľba urobená výberom jazyka sa zachová. Pomocník (ELI5), poznámky k použitiu, návod, zoznamy zmien a katalóg frekvencií (približne 230 položiek s názvami a popismi) existujú vo všetkých 8 jazykoch a rumunská verzia, v ktorej bolo predtým približne 800 textov len v angličtine, je teraz preložená; vlastné mená, formáty/kódy a štandardné názvy hudobných módov zostávajú nezmenené. Preklady iné ako RO a EN sú automatické a neoverili ich rodení hovorcovia.

## Používateľská príručka

1. Otvorte stránku a podľa potreby prejdite návodom (`★ TUTORIAL`).
2. Nastavte frekvenciu v „Osc A“ a tvar vlny; hlasitosť „master“ najprv držte pod 20 % (upozornenie z aplikácie).
3. Stlačte `START ▶` (alebo medzerník); `STOP ◼` zastaví; `PANIC ✕` (alebo `P`) zastaví okamžite.
4. Pre binaurálne tóny spustite „Osc B“, zapnite „binaural mode“ a nastavte „binaural Δ“; používajte slúchadlá.
5. Preskúmajte sekcie v paneli modulov (Chords, Effects, Piano, RTA, Audiogram, Ambient, Presets, Database atď.).
6. Skratky: medzerník štart/stop, `P` panic, `R` záznam, `↑/↓` frekvencia A ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` tvar vlny, `[` / `]` hlasitosť master ∓5 %, `S` snap to note, `D` drone, `?` zoznam skratiek, `Esc` zatvorí.
7. Záznam: `▶ START RECORDING`, potom `↓ DOWNLOAD WAV`.
8. Predvoľby: uložte s názvom, potom `↑ EXPORT JSON` na zálohu a `↓ IMPORT JSON` na obnovu (import sa zlúči s existujúcimi predvoľbami).
9. Mikrofón (SPL, ladič, mikrofónový RTA, room sweep) sa aktivuje len na požiadanie; prehliadač požiada o povolenie.

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage`, kľúče s predponou `frequencylaboratory.` (jazyk, téma, predvoľby, obľúbené, mapovania MIDI, poradie/stav modulov, značky úvodného sprievodcu). Vymazanie údajov stránky odstráni predvoľby; na zálohu použite export JSON.
- **Sieť:** aplikácia nevykonáva žiadne požiadavky `fetch` a nenačítava externé skripty ani písma. CSP na stránke obmedzuje `connect-src` na `'self'`. Odkazy (Buy Me a Coffee, alexio.tf, creativecommons.org) sú hypertextové odkazy otvárané len kliknutím.
- Mikrofón sa používa lokálne, až po udelení povolenia; aplikácia zvuk nikam neposiela.

## Vylúčenie zodpovednosti

Informatívny/vzdelávací obsah. Aplikácia nie je zdravotnícka pomôcka ani liečba a nenahrádza lekársku radu (vrátane tinnitu, bolesti alebo problémov so sluchom). Frekvencie „Solfeggio“, „Schumann“, binaurálne/izochronické rytmy a predvoľby v rozhraní s názvami „Pain Relief“ alebo „Peak Performance“ nemajú vedecké potvrdenie ako terapia ani preukázaný lekársky účinok (názvy predvolieb sa ponechávajú ako orientačné označenia; rozhranie zobrazuje vylúčenie zodpovednosti vedľa nich, v jazyku rozhrania); samotná stránka upozorňuje v paneli predvolieb. Používajte nízku hlasitosť (najprv pod 20 %), najmä so slúchadlami; vyhýbajte sa vysokým frekvenciám pri vysokej hlasitosti. Audiogram nenahrádza lekársky audiogram. Poznámky k testu sluchu a bezpečnosti a popisy v katalógu frekvencií (solfeggio, mozgové vlny, Schumann atď., ktoré majú v zdrojoch terapeutické tvrdenia) sú preložené automaticky a vyžadujú kontrolu odborníkom.

## Lokálne spustenie / offline

Stiahnite si `index.html` a otvorte ho v prehliadači; nevyžaduje internet. MIDI funguje len tam, kde existuje Web MIDI (napr. Chrome na počítači), a prístup k mikrofónu vyžaduje zabezpečený kontext (HTTPS alebo lokálny súbor, podľa prehliadača).

## Licencia

MIT — pozri súbor LICENSE

## Audit

2026-10-11 (kolo 3): označenia pridané auditom a vylúčenie zodpovednosti sú preložené RO/EN (potrebujú kontrolu rodeným hovorcom); vylúčenie „bez preukázaného lekárskeho účinku“ pri predvoľbách Pain Relief / Peak Performance / Solfeggio.

2026-10-10: overené (v kóde nie sú žiadne sieťové požiadavky, CSP `connect-src 'self'`); pridané prístupné názvy pre ovládacie prvky, kontrast, upozornenie v pätičke.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Frequency Laboratory je súprava nástrojov Web Audio v jedinom súbore: oscilátory a binaurálne rytmy, filtre a efekty, klavír/MIDI, sekvencer, analyzátory (FFT, RTA, fázový osciloskop), meranie SPL a miestnosti pomocou mikrofónu, testy sluchu, okolité zvuky, programovateľné relácie, záznam WAV a databáza frekvencií. Rozhranie v 8 jazykoch (RO, EN, FR, IT, ES, PT, DE, HU). Stav sa ukladá v localStorage (kľúče `frequencylaboratory.`); aplikácia nevykonáva žiadne sieťové požiadavky (CSP `connect-src 'self'`). Nie je to zdravotnícka pomôcka.

## Ochrana sluchu a obmedzovač hlasitosti (5.1.0)

Pri spustení sa zobrazí upozornenie s potvrdením („I understand — enable sound“): dovtedy je zvukový výstup stlmený. Je zabudovaný **obmedzovač hlasitosti** (strop pre všetok zvuk posielaný do reproduktorov/slúchadiel vrátane testu sluchu): predvolene −6 dB, nastaviteľný od −30 dB do 0 dB cez štítok „LIMIT … dB“ v záhlaví; limit sa uchováva v `localStorage` (`frequencylaboratory.volcap`) a potvrdenie len pre reláciu. Hlasitosť „Master“ zostáva v rámci limitu; nahrané súbory (WAV) to neovplyvňuje. Nie je to zdravotnícka pomôcka a nezaručuje bezpečnosť sluchu: začnite s hlasitosťou zariadenia na minime.

## Pozri tiež: FrequencyLaboratory

**FrequencyLaboratory** (táto aplikácia) a **Frequency Laboratory (generator-frecvente)** zdieľajú kódovú základňu a v mnohom sa prekrývajú. FrequencyLaboratory je novšia, úplnejšia verzia (modulárny systém, profily, analytické nástroje); generator-frecvente si zachováva klasické jednopanelové rozhranie a má knižnicu scén (postupnosti binaurálnych fáz). Obe aplikácie NIE SÚ zlúčené; používajú oddelené kľúče úložiska (vlastná predpona) a môžu si navzájom odovzdať konfiguráciu cez odkaz (`#state=`). generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Jednoduchý režim generátora a knižnica scén (v5.2.0)

Tlačidlo **„Simple generator mode“** (nad rýchlou navigáciou) zobrazí iba panely klasického generátora, [generator-frecvente](https://chiuta.github.io/generator-frecvente/) (oscilátory A/B, displej, master, filter, modulácia, šum, záznam, relácie, používateľské predvoľby, meranie, knižnica predvolieb, akordy, efekty, klavír, fázový osciloskop, RTA, testy, audiogram, okolité zvuky, tinnitus, databáza, drum, sekvencer, looper, granular, vocoder, viacpásmový kompresor) a novú knižnicu scén. Všetko ostatné (modulárny patch, syntézne laboratóriá, analyzátory atď.) je **skryté, nie odstránené**: kedykoľvek sa môžete vrátiť do plného režimu. Voľba sa zapamätá (`frequencylaboratory.simple`).

**Knižnica scén** (skopírovaná logika z generator-frecvente) obsahuje 6 vstavaných scén a vaše vlastné: vyhľadávanie, načítanie do relácií, spustenie, export/import (balík JSON `gf-scenes`), plán CSV a krátky kód na zdieľanie `GF1.…`, ktorý je **kompatibilný s generator-frecvente**. Scény sú len postupnosti frekvencií a binaurálnych rytmov: informatívne a experimentálne, nie liečba.

Upozornenie na ochranu sluchu a obmedzovač hlasitosti fungujú v oboch režimoch (pôsobia na `AudioContext` stránky, nie na panely). generator-frecvente zostáva dostupný, nezmenený, na vlastnej adrese; obe aplikácie sú naďalej oddelené. Preklady: nové texty boli napísané v rumunčine a angličtine; preklady FR/IT/ES/PT/DE/HU (pridané ako riadky prekladovej tabuľky aplikácie) sú strojové preklady, ktoré neoverili rodení hovorcovia.

## História / Zoznam zmien

- **5.2.0 — 2026-10-27:** „Simple generator mode“ (len panely generator-frecvente, zapamätá sa) + knižnica scén (6 vstavaných, vlastné scény, export/import, plán CSV, kód na zdieľanie `GF1.`); upozornenie na sluch a obmedzovač v oboch režimoch; nový súbor testov; CHANGELOG.md (predtým: v5.1.0).
- **5.1.0 — 2026-10-27:** upozornenie na ochranu sluchu s potvrdením pred prvým zvukom + obmedzovač hlasitosti (strop, predvolene −6 dB, nastaviteľný); poznámka „pozri tiež“ pre FrequencyLaboratory; riadky Status/Offline; CHANGELOG.md (predtým: v5.0.0).
- **4.3.9 — 2026-10-22:** Dotykové plochy: značky „?“ ELI5 dosahujú 24×24 px (44 px pri hrubých ukazovateľoch). Opätovný audit pri 360 a 1366 px (počiatočný stav, rozbalené sekcie, skryté panely): nezostáva žiadna plocha pod 24 px ani text pod 12 px.

### 4.3.13 — 2026-10-23

- Oprava: používateľské predvoľby s nesprávne typovanými poľami (napr. reťazec `freqA`, chýbajúci `beatRate`) už nenarušujú panel predvolieb; hash CSP prepočítaný.

### 4.3.12 — 2026-10-23

- Oprava: spustenie už nezlyhá, keď sú `module_order_v1` alebo `midi_mappings` v localStorage poškodené (objekt/`null`/číslo); hash CSP prepočítaný.

### 4.3.11 — 2026-10-23

- Dialógy: natívne okná `alert`/`confirm`/`prompt` boli nahradené prístupnými, preloženými dialógmi `FFF.dialog` (klávesnica, focus trap, Escape) s rovnakým správaním (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 4.3.6 — 2026-10-22

vlastné kľúče `localStorage` s predponou `frequencylaboratory.`, automaticky migrované zo starých kľúčov `lab_frecv_` (ktoré kolidovali s Generator de frecvențe na rovnakom pôvode); importované predvoľby sa overujú (iba známe polia, správne typy, konečné čísla: hodnota `1e309` už nenarušuje zvukové parametre); skutočný service worker a manifest (spustenie offline, inštalovateľné); číslo verzie odstránené z názvu stránky; viditeľný fokus klávesnice na každom ovládacom prvku. mobilné a prístupnostné vylepšenia: text aspoň 12 px a dotykové plochy aspoň 24 px.

### 4.3.5 — 2026-10-22
- Oprava prekladu: štyri texty pomocníka, ktoré boli v rumunskom rozhraní stále napoly anglické, sú teraz úplne rumunské; označenia stavu sleep-fade, matrix, MIDI-clock, spectrogram-buffer a audio-context teraz sledujú jazyk rozhrania.

### 4.3.4 — 2026-10-22
- Oprava prekladu: prístupné názvy (Share URL, Pluck, Modules, tlačidlá „jednoduché vysvetlenie“) teraz sledujú jazyk rozhrania namiesto miešania rumunčiny; názov stránky sleduje jazyk; sedem textov pomocníka v rumunčine (a poznámka k bubnovému automatu) bolo správne prepísaných namiesto miešania angličtiny a rumunčiny.

### 4.3.3 — 2026-10-22
- Opravené: rumunský prístupný názov tlačidla Wake lock teraz začína viditeľným textom („Wake lock – menține ecranul activ“), čím sa spĺňa WCAG Label in Name.

### 4.3.2 — 2026-10-19
- Skripty prístupnosti aplikácie sú opäť prítomné: automatické prístupné názvy pre ovládacie prvky bez označenia, záložné písmo pre písmená Ă ă Ș ș Ț ț v zobrazovacích písmach a pravidlo viditeľného textu v prístupnom názve (WCAG 2.5.3). Boli omylom odstránené pri skoršom čistení a obnovené, s príponami generovaných názvov v 8 jazykoch. Známy drobný problém: v rozhraní RO prístupný názov tlačidla „Wake lock“ nezačína jeho viditeľným textom.

### 4.3.1 — 2026-10-19
- Všetky dlhé texty (pomocník ELI5, poznámky k použitiu, návod, zoznamy zmien, katalóg frekvencií) v 8 jazykoch; rumunské rozhranie, ktoré malo stále približne 800 textov len v angličtine, je preložené.

### 4.2.1 — 2026-10-19
- Oprava: pri načítaní z `#state=<base64>` už ďalšie parametre v adrese (napr. `&from=generator-frecvente`) nenarúšajú dekódovanie stavu.

### 4.2.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 12. október 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. október 2026
- Prvá návšteva: predvolený jazyk sleduje jazyk prehliadača (rumunčina → RO, inak EN) namiesto toho, aby bol vždy RO; predtým návštevníci s anglickým prehliadačom videli zmiešané rozhranie RO/EN.
- Odstránené tri oznámenia (toasts) pri načítaní (portamento, micro-tuning, „v4.1.2 loaded · MIDI“), ktoré sa prekrývali s hlavičkou; správa MIDI sa zobrazí, keď sa MIDI používa. Francúzske slovo „prêt“ v jednom z nich tiež zmizne.
- Tlačidlo darovania sleduje jazyk rozhrania (RO/EN), vrátane označení ARIA.
- v4.1.2: upozornenie na hlasitosť (nad 60 %, `role=status`, RO/EN) vedľa hlasitosti master; skratky `[` / `]` pre hlasitosť; CSP na hash (bez `'unsafe-inline'` v `script-src`, `blob:` ponechané pre worklet/záznam). Testované offline: 0 chýb/porušení CSP, 0 horizontálneho pretečenia, axe 0.
- Zjednotená verzia v4.1.2 (názov, hlavička, manifest, pätička; predtým názov uvádzal v4.0 a pätička v4.1).
- Uvítací sprievodca (prvé spustenie) má teraz tlačidlá RO/EN a „Skip“ (aj kláves Esc), je prístupným dialógom a je úplne preložený do angličtiny; moduly/profily sa prekladajú pri zobrazení. Na krátkych obrazovkách už neorezáva vrch.
- Vložené zobrazovacie písma neobsahujú Ă/Ș/Ț: dotknuté prvky prepínajú na textové písmo (trieda `dia-fb`), takže nadpis už nemieša glyfy (napr. „FRECVENȚE“, „CONTINUĂ“).
- Axe: 0 porušení (obsah v `<main>`, 18 polí s `aria-label`, nadpisy h2 v „Usage notes“, `aside` pre dary, kontajner oznámení ako región). Opravené „uppended“ → „suspended“ v indikátore CTX.
