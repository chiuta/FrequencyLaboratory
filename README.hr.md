# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 5.3.3 · **Posljednje ažuriranje:** 22. 11. 2026.

**Status:** stabilno · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Potpuni audio generator u pregledniku: oscilatori, binauralni tonovi, filtri, efekti, klavir, analizatori i testovi sluha.

**Aplikacija na mreži:** https://chiuta.github.io/FrequencyLaboratory/

![Snimka zaslona](screenshot.en.png)

## Što je to

Frequency Laboratory (v4.2.0 u naslovu aplikacije) je audio laboratorij u jednoj HTML datoteci, temeljen na Web Audio API-ju. Objedinjuje generator tonova, sintezu, efekte, programabilne sesije, alate za mjerenje pomoću mikrofona i bazu frekvencija (Solfeggio, Schumann, binauralne, ugađanja itd.). Aplikacija navodi da nije medicinski tretman i da su kategorije frekvencija informativne.

## Značajke

Značajke u nastavku pojavljuju se kao odjeljci/kontrole u sučelju:

- **Generiranje:** Osc A i Osc B (sinus, pravokutni, trokutasti, pilasti val), binauralni način (binaural Δ), hard sync, ADSR, portamento, filtri (niski/visoki propust, pojasni propust, notch, shelf, peaking, comb), sweep, AM/izokronična modulacija (ISO 2/6/10/40 Hz), bijeli/ružičasti/smeđi šum.
- **Sinteza i efekti:** akordi i arpeggiator, sub-oscilator i supersaw, FM, ring, auto-pan, drive/kompresor/5-pojasni EQ/gate/chorus/flanger/delay/reverb, vokalni formantni filtar, matrica LFO modulacije, player progresija akorada, 8-koračni step sekvencer, Karplus-Strong, granularni sintesajzer, looper, ugađanja (12-TET, čisto, pitagorejsko, 19-TET, 31-TET, raga, gamelan itd.).
- **Klavir i MIDI:** klavijatura, upisane note (npr. A4), tap tempo, MIDI IN (Web MIDI, samo u preglednicima koji ga podržavaju), MIDI mapiranja.
- **Analiza:** osciloskop, FFT spektar, spektrogram, histogram, fazni osciloskop (Lissajous), RTA u 1/3 oktave, procijenjeni THD, mikrofonski tuner, mjerač SPL-a s kalibracijom, mjerenje prostorije (room sweep) s izvozom u CSV.
- **Testovi:** identifikacija kanala, polaritet, impuls/chirp, uhodavanje zvučnika, interaktivni audiogram (izvoz u PNG), igra „prepoznaj frekvenciju”, tinnitus matcher s notch maskiranjem, tonovi „komarac”.
- **Ambijentalni zvukovi** generirani proceduralno (kiša, ocean, vjetar, vatra, šuma).
- **Sesije:** programabilne faze s crossfadeom, predlošci Meditacija / San / Solfeggio, mjerač vremena za spavanje s utišavanjem, 16-bitno WAV snimanje s pre-rollom.
- **Podaci:** korisničke prethodne postavke, favoriti, izvoz/uvoz JSON-a, undo/redo, dijeljenje konfiguracije putem URL-a, dijeljenje WAV/JSON (Web Share), teme boja (Phosphor, Amber, Blue, Mono), Wake Lock, vodič.
- Sučelje na 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU); prvo se koristi spremljeni jezik, zatim jezik preglednika (inače EN), a izbor učinjen biračem jezika se pamti. Pomoć (ELI5), napomene o korištenju, vodič, zapisnici promjena i katalog frekvencija (oko 230 unosa s imenima i opisima) postoje na svih 8 jezika, a rumunjska verzija, u kojoj je oko 800 tekstova prije bilo samo na engleskom, sada je prevedena; vlastita imena, formati/kodovi i standardni nazivi glazbenih modusa ostaju nepromijenjeni. Prijevodi osim RO i EN su automatski i nisu ih provjerili izvorni govornici.

## Korisnički vodič

1. Otvorite stranicu i, po potrebi, prođite kroz vodič (`★ TUTORIAL`).
2. Postavite frekvenciju u „Osc A” i oblik vala; glasnoću „master” isprva držite ispod 20% (upozorenje iz aplikacije).
3. Pritisnite `START ▶` (ili razmaknicu); `STOP ◼` zaustavlja; `PANIC ✕` (ili `P`) zaustavlja odmah.
4. Za binauralne tonove pokrenite „Osc B”, uključite „binaural mode” i postavite „binaural Δ”; koristite slušalice.
5. Istražite odjeljke u traci modula (Chords, Effects, Piano, RTA, Audiogram, Ambient, Presets, Database itd.).
6. Prečaci: razmaknica start/stop, `P` panic, `R` snimanje, `↑/↓` frekvencija A ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` oblik vala, `[` / `]` glasnoća master ∓5%, `S` snap to note, `D` drone, `?` popis prečaca, `Esc` zatvara.
7. Snimanje: `▶ START RECORDING`, zatim `↓ DOWNLOAD WAV`.
8. Prethodne postavke: spremite s imenom, zatim `↑ EXPORT JSON` za sigurnosnu kopiju i `↓ IMPORT JSON` za vraćanje (uvoz se spaja s postojećim postavkama).
9. Mikrofon (SPL, tuner, mikrofonski RTA, room sweep) aktivira se samo na zahtjev; preglednik traži dopuštenje.

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage`, ključevi s prefiksom `frequencylaboratory.` (jezik, tema, prethodne postavke, favoriti, MIDI mapiranja, redoslijed/stanje modula, oznake uvodnog vodiča). Brisanje podataka web-mjesta briše prethodne postavke; za sigurnosnu kopiju koristite izvoz JSON-a.
- **Mreža:** aplikacija ne šalje zahtjeve `fetch` i ne učitava vanjske skripte ni fontove. CSP na stranici ograničava `connect-src` na `'self'`. Poveznice (Buy Me a Coffee, alexio.tf, creativecommons.org) su hiperveze koje se otvaraju samo klikom.
- Mikrofon se koristi lokalno, tek nakon davanja dopuštenja; aplikacija zvuk nikamo ne šalje.

## Odricanje od odgovornosti

Informativni/obrazovni sadržaj. Aplikacija nije medicinski proizvod ni tretman i ne zamjenjuje liječnički savjet (uključujući tinitus, bol ili probleme sa sluhom). Frekvencije „Solfeggio”, „Schumann”, binauralni/izokronični ritmovi i prethodne postavke u sučelju pod nazivima „Pain Relief” ili „Peak Performance” nemaju znanstvenu potvrdu kao terapija niti dokazan medicinski učinak (nazivi postavki zadržani su kao orijentacijske oznake; sučelje pokraj njih prikazuje odricanje od odgovornosti, na jeziku sučelja); sama stranica upozorava u panelu prethodnih postavki. Koristite nisku glasnoću (isprva ispod 20%), osobito sa slušalicama; izbjegavajte visoke frekvencije pri visokoj glasnoći. Audiogram ne zamjenjuje medicinski audiogram. Napomene o testu sluha i sigurnosti te opisi u katalogu frekvencija (solfeggio, moždani valovi, Schumann itd., koji u izvorima nose terapijske tvrdnje) prevedeni su automatski i trebaju pregled stručnjaka.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; ne treba internet. MIDI radi samo ondje gdje postoji Web MIDI (npr. Chrome na računalu), a pristup mikrofonu zahtijeva siguran kontekst (HTTPS ili lokalna datoteka, ovisno o pregledniku).

## Licencija

MIT — pogledajte datoteku LICENSE

## Revizija

2026-10-11 (krug 3): oznake dodane revizijom i odricanje od odgovornosti prevedeni su RO/EN (trebaju pregled izvornog govornika); odricanje „bez dokazanog medicinskog učinka” pokraj postavki Pain Relief / Peak Performance / Solfeggio.

2026-10-10: provjereno (nema mrežnih zahtjeva u kodu, CSP `connect-src 'self'`); dodana pristupačna imena za kontrole, kontrast, upozorenje u podnožju.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Frequency Laboratory je Web Audio alat u jednoj datoteci: oscilatori i binauralni udari, filtri i efekti, klavir/MIDI, sekvencer, analizatori (FFT, RTA, fazni osciloskop), SPL i mjerenje prostorije mikrofonom, testovi sluha, ambijentalni zvukovi, programabilne sesije, WAV snimanje i baza frekvencija. Sučelje na 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU). Stanje se čuva u localStorageu (ključevi `frequencylaboratory.`); aplikacija ne šalje mrežne zahtjeve (CSP `connect-src 'self'`). Nije medicinski proizvod.

## Zaštita sluha i ograničivač glasnoće (5.1.0)

Pri pokretanju pojavljuje se upozorenje s potvrdom („I understand — enable sound”): do tada je audio izlaz utišan. Ugrađen je **ograničivač glasnoće** (gornja granica za sav zvuk poslan na zvučnike/slušalice, uključujući test sluha): zadano −6 dB, podesiv od −30 dB do 0 dB putem oznake „LIMIT … dB” u zaglavlju; ograničenje se čuva u `localStorage` (`frequencylaboratory.volcap`), a potvrda samo za sesiju. Glasnoća „Master” ostaje unutar ograničenja; snimljene datoteke (WAV) nisu pogođene. Nije medicinski proizvod i ne jamči sigurnost sluha: počnite s glasnoćom uređaja na minimumu.

## Vidi također: FrequencyLaboratory

**FrequencyLaboratory** (ova aplikacija) i **Frequency Laboratory (generator-frecvente)** dijele bazu koda i uvelike se preklapaju. FrequencyLaboratory je novija, potpunija verzija (modularni sustav, profili, alati za analizu); generator-frecvente zadržava klasično jednopanelno sučelje i ima knjižnicu scena (nizove binauralnih faza). Dvije aplikacije NISU spojene; koriste odvojene ključeve pohrane (vlastiti prefiks) i mogu jedna drugoj proslijediti konfiguraciju putem poveznice (`#state=`). generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Način jednostavnog generatora i knjižnica scena (v5.2.0)

Gumb **„Simple generator mode”** (iznad brze navigacije) prikazuje samo panele klasičnog generatora, [generator-frecvente](https://chiuta.github.io/generator-frecvente/) (oscilatori A/B, prikaz, master, filtar, modulacija, šum, snimanje, sesije, korisničke postavke, mjerenje, knjižnica postavki, akordi, efekti, klavir, fazni osciloskop, RTA, testovi, audiogram, ambijentalni zvukovi, tinnitus, baza podataka, drum, sekvencer, looper, granular, vocoder, višepojasni kompresor) i novu knjižnicu scena. Sve ostalo (modularni patch, sintezni laboratoriji, analizatori itd.) je **skriveno, ne uklonjeno**: u svakom trenutku možete se vratiti na puni način. Izbor se pamti (`frequencylaboratory.simple`).

**Knjižnica scena** (kopirana logika iz generator-frecvente) sadrži 6 ugrađenih scena i vaše vlastite: pretraživanje, učitavanje u sesije, pokretanje, izvoz/uvoz (JSON paket `gf-scenes`), CSV plana i kratki kod za dijeljenje `GF1.…` koji je **kompatibilan s generator-frecvente**. Scene su samo nizovi frekvencija i binauralnih udara: informativne i eksperimentalne, nisu tretman.

Upozorenje o zaštiti sluha i ograničivač glasnoće rade u oba načina (djeluju na `AudioContext` stranice, a ne na panele). generator-frecvente ostaje dostupan, nepromijenjen, na vlastitoj adresi; dvije aplikacije i dalje su odvojene. Prijevodi: novi su tekstovi napisani na rumunjskom i engleskom; prijevodi FR/IT/ES/PT/DE/HU (dodani kao retci tablice prijevoda aplikacije) strojni su prijevodi koje nisu potvrdili izvorni govornici.

## Povijest / Zapisnik promjena

- **5.2.0 — 2026-10-27:** „Simple generator mode” (samo paneli generator-frecvente, pamti se) + knjižnica scena (6 ugrađenih, vlastite scene, izvoz/uvoz, CSV plana, kod za dijeljenje `GF1.`); upozorenje o sluhu i ograničivač u oba načina; nova datoteka testova; CHANGELOG.md (prethodno: v5.1.0).
- **5.1.0 — 2026-10-27:** upozorenje o zaštiti sluha s potvrdom prije prvog zvuka + ograničivač glasnoće (gornja granica, zadano −6 dB, podesiv); napomena „vidi također” za FrequencyLaboratory; retci Status/Offline; CHANGELOG.md (prethodno: v5.0.0).
- **4.3.9 — 2026-10-22:** Dodirne površine: ELI5 oznake „?” dosežu 24×24 px (44 px na grubim pokazivačima). Ponovna revizija na 360 i 1366 px (početno stanje, prošireni odjeljci, skriveni paneli): ne ostaje nijedna površina ispod 24 px ni tekst ispod 12 px.

### 4.3.13 — 2026-10-23

- Ispravak: korisničke postavke s pogrešno tipiziranim poljima (npr. string `freqA`, nedostajući `beatRate`) više ne kvare panel postavki; CSP hash ponovno izračunat.

### 4.3.12 — 2026-10-23

- Ispravak: pokretanje više ne pada kad su `module_order_v1` ili `midi_mappings` u localStorageu oštećeni (objekt/`null`/broj); CSP hash ponovno izračunat.

### 4.3.11 — 2026-10-23

- Dijalozi: izvorni okviri `alert`/`confirm`/`prompt` zamijenjeni su pristupačnim, prevedenim dijalozima `FFF.dialog` (tipkovnica, focus trap, Escape) s istim ponašanjem (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta. Dodirne površine/tekst ispravljeni u aplikaciji.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600.000 iteracija, zaštita od clickjackinga.

### 4.3.6 — 2026-10-22

vlastiti `localStorage` ključevi s prefiksom `frequencylaboratory.`, automatski migrirani sa starih ključeva `lab_frecv_` (koji su se sudarali s Generator de frecvențe na istom podrijetlu); uvezene postavke se provjeravaju (samo poznata polja, ispravni tipovi, konačni brojevi: vrijednost `1e309` više ne kvari audio parametre); pravi service worker i manifest (pokretanje izvan mreže, mogućnost instalacije); broj verzije uklonjen iz naslova stranice; vidljiv fokus tipkovnice na svakoj kontroli. mobilno i pristupačnosno doterivanje: tekst od najmanje 12 px i dodirne površine od najmanje 24 px.

### 4.3.5 — 2026-10-22
- Ispravak prijevoda: četiri teksta pomoći koja su u rumunjskom sučelju još bila napola na engleskom sada su potpuno na rumunjskom; oznake stanja sleep-fade, matrix, MIDI-clock, spectrogram-buffer i audio-context sada prate jezik sučelja.

### 4.3.4 — 2026-10-22
- Ispravak prijevoda: pristupačna imena (Share URL, Pluck, Modules, gumbi „jednostavno objašnjenje”) sada prate jezik sučelja umjesto miješanja rumunjskog; naslov stranice prati jezik; sedam tekstova pomoći na rumunjskom (i napomena o drum stroju) ispravno je prepisano umjesto miješanja engleskog i rumunjskog.

### 4.3.3 — 2026-10-22
- Ispravljeno: rumunjsko pristupačno ime gumba Wake lock sada počinje vidljivim tekstom („Wake lock – menține ecranul activ”), čime je zadovoljen WCAG Label in Name.

### 4.3.2 — 2026-10-19
- Skripte pristupačnosti aplikacije ponovno su prisutne: automatska pristupačna imena za kontrole bez oznake, rezervni font za slova Ă ă Ș ș Ț ț u fontovima za prikaz i pravilo vidljivog teksta u pristupačnom imenu (WCAG 2.5.3). Bile su greškom uklonjene pri ranijem čišćenju te su vraćene, sa sufiksima generiranih imena na 8 jezika. Poznat manji problem: u RO sučelju pristupačno ime gumba „Wake lock” ne počinje njegovim vidljivim tekstom.

### 4.3.1 — 2026-10-19
- Svi dugi tekstovi (ELI5 pomoć, napomene o korištenju, vodič, zapisnici promjena, katalog frekvencija) na 8 jezika; rumunjsko sučelje, koje je još imalo oko 800 tekstova samo na engleskom, je prevedeno.

### 4.2.1 — 2026-10-19
- Ispravak: pri učitavanju iz `#state=<base64>` dodatni parametri u adresi (npr. `&from=generator-frecvente`) više ne kvare dekodiranje stanja.

### 4.2.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 12. listopada 2026. (v4.1.3)
- 4.1.3 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026.
- Prvi posjet: zadani jezik prati jezik preglednika (rumunjski → RO, inače EN) umjesto da uvijek bude RO; prije su posjetitelji s engleskim preglednikom vidjeli pomiješano sučelje RO/EN.
- Uklonjene su tri obavijesti (toasts) pri učitavanju (portamento, micro-tuning, „v4.1.2 loaded · MIDI”) koje su se preklapale sa zaglavljem; MIDI poruka pojavljuje se kad se MIDI koristi. Francuska riječ „prêt” u jednoj od njih također nestaje.
- Gumb za donacije prati jezik sučelja (RO/EN), uključujući ARIA oznake.
- v4.1.2: upozorenje o glasnoći (iznad 60%, `role=status`, RO/EN) pokraj glasnoće master; prečaci `[` / `]` za glasnoću; CSP na hashu (bez `'unsafe-inline'` u `script-src`, `blob:` zadržan za worklet/snimanje). Testirano izvan mreže: 0 CSP pogrešaka/povreda, 0 horizontalnog preljeva, axe 0.
- Ujedinjena verzija v4.1.2 (naslov, zaglavlje, manifest, podnožje; prije je naslov navodio v4.0, a podnožje v4.1).
- Uvodni vodič (prvo pokretanje) sada ima gumbe RO/EN i „Skip” (plus tipku Esc), pristupačan je dijalog i potpuno je preveden na engleski; moduli/profili prevode se pri prikazu. Na kratkim zaslonima više ne odsijeca vrh.
- Ugrađeni fontovi za prikaz ne sadrže Ă/Ș/Ț: zahvaćeni elementi prelaze na font teksta (klasa `dia-fb`), pa naslov više ne miješa glifove (npr. „FRECVENȚE”, „CONTINUĂ”).
- Axe: 0 povreda (sadržaj u `<main>`, 18 polja s `aria-label`, h2 naslovi u „Usage notes”, `aside` za donacije, spremnik obavijesti kao region). Ispravljeno „uppended” → „suspended” u CTX indikatoru.
