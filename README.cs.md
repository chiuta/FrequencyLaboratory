# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 5.3.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** plně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompletní audiogenerátor v prohlížeči: oscilátory, binaurální tóny, filtry, efekty, klavír, analyzátory a testy sluchu.

**Živá aplikace:** https://chiuta.github.io/FrequencyLaboratory/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Frequency Laboratory (v aplikaci v názvu verze 4.2.0) je audiolaboratoř v jediném souboru HTML, založená na rozhraní Web Audio API. Spojuje generátor tónů, syntézu, efekty, programovatelné relace, měřicí nástroje s mikrofonem a databázi frekvencí (solfeggio, Schumann, binaurální, ladění atd.). Aplikace uvádí, že nejde o lékařskou léčbu a že kategorie frekvencí mají pouze informativní charakter.

## Funkce

Níže uvedené funkce se v rozhraní objevují jako sekce/ovládací prvky:

- **Generování:** Osc A a Osc B (sinus, obdélník, trojúhelník, pila), binaurální režim (binaurální Δ), hard sync, ADSR, portamento, filtry (dolní/horní/pásmová propust, notch, shelf, peaking, hřebenový), sweep, AM/izochronní modulace (ISO 2/6/10/40 Hz), bílý/růžový/hnědý šum.
- **Syntéza a efekty:** akordy a arpeggiator, suboscilátor a supersaw, FM, kruhová modulace, auto-pan, drive/kompresor/5pásmový EQ/gate/chorus/flanger/delay/reverb, vokálový formantový filtr, modulační matice LFO, přehrávač akordových postupů, 8krokový step sekvencer, Karplus-Strong, granulární syntezátor, looper, ladění (12-TET, čisté, pythagorejské, 19-TET, 31-TET, rága, gamelan atd.).
- **Klavír a MIDI:** klaviatura, zadávané tóny (např. A4), tap tempo, MIDI IN (Web MIDI, pouze v prohlížečích, které to podporují), mapování MIDI.
- **Analýza:** osciloskop, FFT spektrum, spektrogram, histogram, fázový osciloskop (Lissajous), 1/3oktávový RTA, odhadované THD, mikrofonní ladička, měřič SPL s kalibrací, měření místnosti (room sweep) s exportem do CSV.
- **Testy:** identifikace kanálů, polarita, impuls/chirp, zahrávání reproduktorů, interaktivní audiogram (export do PNG), hra „poznej frekvenci“, tinnitus matcher s maskováním notch filtrem, tóny „komár“.
- **Ambientní zvuky** generované procedurálně (déšť, oceán, vítr, oheň, les).
- **Relace:** programovatelné fáze s prolnutím, šablony Meditace / Spánek / Solfeggio, časovač spánku s postupným ztlumením, 16bitový záznam WAV s pre-roll.
- **Data:** uživatelské předvolby, oblíbené, export/import JSON, zpět/znovu, sdílení konfigurace přes URL, sdílení WAV/JSON (Web Share), barevná schémata (Phosphor, Amber, Blue, Mono), Wake Lock, návod.
- Rozhraní v 8 jazycích (RO, EN, FR, IT, ES, PT, DE, HU); nejprve se použije uložený jazyk, poté jazyk prohlížeče (jinak EN) a volba provedená přepínačem jazyků se uchovává. Nápověda (ELI5), poznámky k použití, návod, seznamy změn a katalog frekvencí (asi 230 záznamů s názvy a popisy) existují ve všech 8 jazycích a rumunská verze, v níž bylo dříve asi 800 textů pouze anglicky, je nyní přeložena; vlastní jména, formáty/kódy a standardní názvy hudebních modů zůstávají beze změny. Překlady jiné než RO a EN jsou automatické a nebyly ověřeny rodilými mluvčími.

## Uživatelská příručka

1. Otevřete stránku a v případě potřeby projděte návodem (`★ TUTORIAL`).
2. Nastavte frekvenci v „Osc A“ a tvar vlny; hlavní hlasitost („master“) držte zpočátku pod 20 % (upozornění z aplikace).
3. Stiskněte `START ▶` (nebo mezerník); `STOP ◼` zastaví; `PANIC ✕` (nebo `P`) zastaví okamžitě.
4. Pro binaurální tóny spusťte „Osc B“, zapněte „binaurální režim“ a nastavte „binaurální Δ“; používejte sluchátka.
5. Prozkoumejte sekce v liště modulů (Akordy, Efekty, Klavír, RTA, Audiogram, Ambient, Předvolby, Databáze atd.).
6. Zkratky: mezerník start/stop, `P` panic, `R` záznam, `↑/↓` frekvence A ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` tvar vlny, `[` / `]` hlavní hlasitost ∓5 %, `S` přichytit k tónu, `D` dron, `?` seznam zkratek, `Esc` zavře.
7. Záznam: `▶ START RECORDING`, poté `↓ DOWNLOAD WAV`.
8. Předvolby: uložte pod názvem, poté `↑ EXPORT JSON` pro zálohu a `↓ IMPORT JSON` pro obnovení (import se sloučí se stávajícími předvolbami).
9. Mikrofon (SPL, ladička, mikrofonní RTA, room sweep) se aktivuje pouze na požádání; prohlížeč požádá o oprávnění.

## Soukromí a síť

- **Místní úložiště:** `localStorage`, klíče s předponou `frequencylaboratory.` (jazyk, motiv, předvolby, oblíbené, mapování MIDI, pořadí/stav modulů, značky úvodního průvodce). Vymazání dat webu smaže předvolby; pro zálohu použijte export JSON.
- **Síť:** aplikace neprovádí žádné požadavky `fetch` a nenačítá žádné externí skripty ani písma. CSP na stránce omezuje `connect-src` na `'self'`. Odkazy (Buy Me a Coffee, alexio.tf, creativecommons.org) jsou hypertextové odkazy otevírané pouze kliknutím.
- Mikrofon se používá lokálně, až po udělení oprávnění; aplikace zvuk nikam neodesílá.

## Upozornění

Informativní/vzdělávací obsah. Aplikace není zdravotnický prostředek ani léčba a nenahrazuje lékařskou radu (ani v případě tinnitu, bolesti či potíží se sluchem). Frekvence „Solfeggio“, „Schumann“, binaurální/izochronní rytmy a předvolby v rozhraní nazvané „Pain Relief“ nebo „Peak Performance“ nemají žádné vědecké ověření jako terapie a žádný prokázaný léčebný účinek (názvy předvoleb jsou ponechány jako orientační označení; rozhraní u nich zobrazuje upozornění v jazyce rozhraní); samotná stránka na to upozorňuje v panelu předvoleb. Používejte nízkou hlasitost (zpočátku pod 20 %), zejména se sluchátky; vyhýbejte se vysokým frekvencím při vysoké hlasitosti. Audiogram nenahrazuje lékařský audiogram. Poznámky k testům sluchu a bezpečnosti a popisy v katalogu frekvencí (solfeggio, mozkové vlny, Schumann atd., které ve zdrojích nesou terapeutická tvrzení) jsou přeloženy automaticky a vyžadují kontrolu odborníkem.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; nevyžaduje internet. MIDI funguje pouze tam, kde existuje Web MIDI (např. Chrome na počítači), a přístup k mikrofonu vyžaduje zabezpečený kontext (HTTPS nebo místní soubor, podle prohlížeče).

## Licence

MIT — viz soubor LICENSE

## Audit

2026-10-11 (kolo 3): štítky přidané auditem a upozornění jsou přeloženy RO/EN (vyžadují kontrolu rodilým mluvčím); upozornění „žádný prokázaný léčebný účinek“ u předvoleb Pain Relief / Peak Performance / Solfeggio.

2026-10-10: ověřeno (v kódu žádné síťové požadavky, CSP `connect-src 'self'`); přidány přístupné názvy ovládacích prvků, kontrast, upozornění v patičce.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Frequency Laboratory je sada nástrojů Web Audio v jediném souboru: oscilátory a binaurální tóny, filtry a efekty, klavír/MIDI, sekvencer, analyzátory (FFT, RTA, fázový osciloskop), měření SPL a místnosti pomocí mikrofonu, testy sluchu, ambientní zvuky, programovatelné relace, záznam WAV a databáze frekvencí. Rozhraní v 8 jazycích (RO, EN, FR, IT, ES, PT, DE, HU). Stav se uchovává v localStorage (klíče `frequencylaboratory.`); aplikace neprovádí žádné síťové požadavky (CSP `connect-src 'self'`). Není to zdravotnický prostředek.

## Ochrana sluchu a omezovač hlasitosti (5.1.0)

Při spuštění se zobrazí upozornění s potvrzením („Rozumím — zapnout zvuk“): do té doby je zvukový výstup ztlumen. Je zabudován **omezovač hlasitosti** (strop pro veškerý zvuk posílaný do reproduktorů/sluchátek, včetně testu sluchu): ve výchozím stavu −6 dB, nastavitelný od −30 dB do 0 dB z tlačítka „LIMIT … dB“ v záhlaví; limit se uchovává v `localStorage` (`frequencylaboratory.volcap`) a potvrzení pouze pro danou relaci. Hlasitost „Master“ zůstává v mezích limitu; nahrané soubory (WAV) tím nejsou ovlivněny. Není to zdravotnický prostředek a nezaručuje bezpečnost sluchu: začněte s hlasitostí zařízení na minimu.

## Viz také: FrequencyLaboratory

**FrequencyLaboratory** (tato aplikace) a **Frequency Laboratory (generator-frecvente)** sdílejí základ kódu a mnohé se překrývají. FrequencyLaboratory je novější, úplnější verze (modulární systém, profily, analytické nástroje); generator-frecvente si zachovává klasické jednopanelové rozhraní a má knihovnu scén (sekvence binaurálních fází). Obě aplikace NEBYLY sloučeny; používají oddělené klíče úložiště (vlastní předpona) a mohou si předávat konfiguraci odkazem (`#state=`). generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Jednoduchý režim generátoru a knihovna scén (v5.2.0)

Tlačítko **„Jednoduchý režim generátoru“** (nad rychlou navigací) zobrazí pouze panely klasického generátoru [generator-frecvente](https://chiuta.github.io/generator-frecvente/) (oscilátory A/B, displej, master, filtr, modulace, šum, záznam, relace, uživatelské předvolby, měření, knihovna předvoleb, akordy, efekty, klavír, fázový osciloskop, RTA, testy, audiogram, ambientní zvuky, tinnitus, databáze, bicí, sekvencer, looper, granulární, vokodér, vícepásmový kompresor) a novou knihovnu scén. Vše ostatní (modulární patch, syntézní laboratoře, analyzátory atd.) je **skryto, nikoli odstraněno**: kdykoli se můžete vrátit do plného režimu. Volba se pamatuje (`frequencylaboratory.simple`).

**Knihovna scén** (zkopírovaná logika z generator-frecvente) obsahuje 6 vestavěných scén a vaše vlastní: vyhledávání, načtení do relací, spuštění, export/import (balíček JSON `gf-scenes`), plán CSV a krátký sdílecí kód `GF1.…`, který je **kompatibilní s generator-frecvente**. Scény jsou pouze sekvence frekvencí a binaurálních tónů: informativní a experimentální, nikoli léčba.

Upozornění na ochranu sluchu a omezovač hlasitosti fungují v obou režimech (působí na `AudioContext` stránky, nikoli na panely). generator-frecvente zůstává dostupný beze změny na své vlastní adrese; obě aplikace jsou stále oddělené. Překlady: nové texty byly napsány rumunsky a anglicky; překlady FR/IT/ES/PT/DE/HU (přidané jako řádky překladové tabulky aplikace) jsou strojové překlady, neověřené rodilými mluvčími.

## Historie / Seznam změn

- **5.2.0 — 2026-10-27:** „Jednoduchý režim generátoru“ (pouze panely generator-frecvente, zapamatovaný) + knihovna scén (6 vestavěných, vlastní scény, export/import, plán CSV, sdílecí kód `GF1.`); upozornění na sluch a omezovač v obou režimech; nový testovací soubor; CHANGELOG.md (předchozí: v5.1.0).
- **5.1.0 — 2026-10-27:** upozornění na ochranu sluchu s potvrzením před prvním zvukem + omezovač hlasitosti (strop, výchozí −6 dB, nastavitelný); poznámka „viz také“ pro FrequencyLaboratory; řádky Stav/Offline; CHANGELOG.md (předchozí: v5.0.0).
- **4.3.9 — 2026-10-22:** Dotykové cíle: odznaky „?“ ELI5 dosahují 24×24 px (44 px u hrubých ukazatelů). Opakovaný audit při 360 a 1366 px (výchozí stav, rozbalené sekce, skryté panely): nezůstává žádný cíl menší než 24 px ani text menší než 12 px.

### 4.3.13 — 2026-10-23

- Oprava: uživatelské předvolby s chybně typovanými poli (např. řetězec `freqA`, chybějící `beatRate`) již nerozbijí panel předvoleb; přepočítán hash CSP.

### 4.3.12 — 2026-10-23

- Oprava: spuštění již neselže, jsou-li `module_order_v1` nebo `midi_mappings` v localStorage poškozené (objekt/`null`/číslo); přepočítán hash CSP.

### 4.3.11 — 2026-10-23

- Dialogy: nativní okna `alert`/`confirm`/`prompt` byla nahrazena přístupnými, přeloženými dialogy `FFF.dialog` (klávesnice, zachycení fokusu, Escape) se stejným chováním (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu. Dotykové cíle/text opraveny v aplikaci.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 4.3.6 — 2026-10-22

vlastní klíče `localStorage` s předponou `frequencylaboratory.`, automaticky migrované ze starých klíčů `lab_frecv_` (které kolidovaly s Generator de frecvențe na stejném původu); importované předvolby jsou ověřovány (pouze známá pole, správné typy, konečná čísla: hodnota `1e309` již nerozbije zvukové parametry); skutečný service worker a manifest (start offline, instalovatelné); číslo verze odstraněno z titulku stránky; viditelný klávesnicový fokus na každém ovládacím prvku. vylepšení pro mobily a přístupnost: text alespoň 12 px a dotykové cíle alespoň 24 px.

### 4.3.5 — 2026-10-22
- Oprava překladu: čtyři texty nápovědy, které byly v rumunském rozhraní stále poloanglické, jsou nyní plně rumunské; stavové štítky sleep-fade, matrix, MIDI-clock, spectrogram-buffer a audio-context nyní sledují jazyk rozhraní.

### 4.3.4 — 2026-10-22
- Oprava překladu: přístupné názvy (Share URL, Pluck, Modules, tlačítka „jednoduché vysvětlení“) nyní sledují jazyk rozhraní místo míchání s rumunštinou; titulek stránky sleduje jazyk; sedm textů nápovědy v rumunštině (a poznámka k bicímu automatu) bylo správně přepsáno místo míchání angličtiny a rumunštiny.

### 4.3.3 — 2026-10-22
- Opraveno: rumunský přístupný název tlačítka Wake lock nyní začíná viditelným textem („Wake lock – menține ecranul activ“), čímž splňuje WCAG Label in Name.

### 4.3.2 — 2026-10-19
- Přístupnostní skripty aplikace jsou opět přítomny: automatické přístupné názvy pro ovládací prvky bez popisku, záložní písmo pro písmena Ă ă Ș ș Ț ț v zobrazovacích písmech a pravidlo viditelného textu v přístupném názvu (WCAG 2.5.3). Byly omylem odstraněny při dřívějším úklidu a byly obnoveny, s příponami generovaných názvů v 8 jazycích. Známá drobná vada: v rozhraní RO přístupný název tlačítka „Wake lock“ nezačíná jeho viditelným textem.

### 4.3.1 — 2026-10-19
- Všechny dlouhé texty (nápověda ELI5, poznámky k použití, návod, seznamy změn, katalog frekvencí) v 8 jazycích; rumunské rozhraní, které mělo stále asi 800 textů pouze anglicky, je přeloženo.

### 4.2.1 — 2026-10-19
- Oprava: při načtení z `#state=<base64>` již další parametry v adrese (např. `&from=generator-frecvente`) nenaruší dekódování stavu.

### 4.2.0 — 2026-10-14
- Zálohování a označování dat (fff-kit).

### 12. října 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026
- První návštěva: výchozí jazyk sleduje jazyk prohlížeče (rumunština → RO, jinak EN) místo vždy RO; dříve návštěvníci s anglickým prohlížečem viděli smíšené rozhraní RO/EN.
- Odstraněna tři oznámení (toasty) při načtení (portamento, mikroladění, „v4.1.2 loaded · MIDI“), která překrývala záhlaví; zpráva MIDI se zobrazí při použití MIDI. Mizí také francouzské slovo „prêt“ v jednom z nich.
- Tlačítko pro dary sleduje jazyk rozhraní (RO/EN), včetně popisků ARIA.
- v4.1.2: upozornění na hlasitost (nad 60 %, `role=status`, RO/EN) vedle hlavní hlasitosti; zkratky `[` / `]` pro hlasitost; CSP na hash (bez `'unsafe-inline'` v `script-src`, `blob:` ponecháno pro worklet/záznam). Testováno offline: 0 chyb/porušení CSP, 0 horizontálního přetečení, axe 0.
- Sjednocená verze v4.1.2 (titulek, záhlaví, manifest, patička; dříve titulek uváděl v4.0 a patička v4.1).
- Uvítací průvodce (první spuštění) má nyní tlačítka RO/EN a „Přeskočit“ (a také klávesu Esc), je přístupným dialogem a je plně přeložen do angličtiny; moduly/profily se překládají při zobrazení. Na nízkých obrazovkách již neořezává horní část.
- Vložená zobrazovací písma neobsahují Ă/Ș/Ț: dotčené prvky přepínají na textové písmo (třída `dia-fb`), takže titulek již nemíchá glyfy (např. „FRECVENȚE“, „CONTINUĂ“).
- Axe: 0 porušení (obsah v `<main>`, 18 polí s `aria-label`, nadpisy h2 v „Poznámkách k použití“, `aside` pro dary, kontejner oznámení jako region). Opraveno „uppended“ → „suspended“ v indikátoru CTX.
