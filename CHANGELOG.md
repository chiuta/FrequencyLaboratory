# Jurnal de modificări — FrequencyLaboratory

Format: [SemVer](https://semver.org/lang/ro/) MAJOR.MINOR.PATCH.

## 5.4.2 — 2026-12-27

- Înregistrarea WAV captează din nou: eliminat blocul care deconecta recorderul
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 5.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 5.4.0 — 2026-12-26

- Teste: numele cache-ului service workerului acceptă sufixul `.u<hash>` (cheia de cache e legată de hash-ul paginii, deci orice republicare e detectată).
- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 5.3.5 — 2026-12-13

- `fff-info`: suma SHA-256 din descriptorul de transparență recalculată (rămăsese în urmă după relicențiere)
- SEO: `<title>` și descrierea mutate la începutul `<head>`; descrierea (până acum o listă de modificări interne, 263 de caractere) descrie acum aplicația; adăugate `canonical`, Open Graph/Twitter cu imagine, JSON-LD `WebApplication`, `meta referrer`, `robots.txt` și `sitemap.xml`

## 5.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 5.3.3 — 2026-11-19

- Structura HTML reparată: închiderile div-urilor «usage notes» (.info-grid, .col-info) și ale grilei principale erau mutate după ultimul panou, iar bara de acțiuni se deschidea înaintea a ~60 de panouri (bit crusher, bancă binaurală, wavetable ș.a.). Pe desktop acele panouri erau ascunse (bara de acțiuni e vizibilă doar sub 900 px), iar pe mobil erau înghesuite în bara fixă și lărgeau pagina la ~920 px. Acum toate panourile sunt în grila principală și sunt distribuite în secțiunile prevăzute; fără derulare orizontală la 320–1280 px (constatat de bateria adversarială din 19 noiembrie 2026)
- Consecință: panourile respectă acum modulele alese (butonul «Module»); un panou care aparține unui modul inactiv (de ex. patch-ul modular, din «Instrumente») apare după activarea modulului. Testul propriu modular-v5 activează acum toate modulele (profilul «Producție completă»)
- Panourile cu «grid-column» inline (v4.6+) ocupă tot rândul sub 900 px, iar notele de utilizare folosesc coloane minmax(0, 1fr), ca să nu mai lărgească pagina
- Antetele secțiunilor (titlu + lista de module) trec pe rânduri separate sub 700 px: în germană lista lungă lărgea pagina peste 320 px
- Starea salvată a panourilor și secțiunilor: o valoare «null», număr sau listă în stocarea locală nu mai oprește inițializarea panourilor
- Kit fff 1.8.1: dacă stocarea locală este indisponibilă (mod privat, politică de browser), aplicația pornește cu o stocare temporară în memorie, în loc să se oprească

## 5.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 5.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 5.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 5.2.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 5.2.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 5.2.1 — 2026-10-31

### Accesibilitate
- Etichetele și valorile panourilor de efecte (`.flp-p`, `.flp-an`, `.flp-st`) la 12 px în loc de 11 px.
- Șirul de versiune din subsol (`data-tf-ro`/`data-tf-en`) aliniat cu `app.json`; înainte rămânea 5.2.0 la schimbarea limbii.

## 5.2.0 — 2026-10-27 (anterior: v5.1.0)

Stare: stabil · Offline: complet

Aplicat în tura 2 a recenziei din 2026-10-27 (funcții noi → versiune minoră).

### Adăugat
- **Mod „Generator simplu”** (buton deasupra navigării rapide; reținut în `frequencylaboratory.simple`): arată doar cele panourile ale generatorului clasic `generator-frecvente` (oscilatoare A/B, afișaj, master, filtru, modulație, zgomot, înregistrare, sesiuni, presetări, măsurare, acorduri, efecte, pian, RTA, teste, audiogramă, ambient, tinitus, bază de date, tobe, secvențiator, looper, granular, vocoder, compresor multibandă…) plus biblioteca de scene. Restul panourilor (patch modular, laboratoare de sinteză, analizoare suplimentare) sunt ASCUNSE, nu eliminate. În acest mod, secțiunile cu panouri păstrate se afișează chiar dacă sistemul de module le-a dezactivat în modul complet.
- **Bibliotecă de scene** (logică copiată din generator-frecvente), vizibilă în ambele moduri: 6 scene încorporate + scene proprii (max. 100, `frequencylaboratory.scenes_v1`), căutare, încărcare în sesiuni, rulare, export/import (pachet JSON `gf-scenes`), plan CSV (cu neutralizarea formulelor), cod de partajare `GF1.…` compatibil cu generator-frecvente; ștergere cu confirmare.
- **Protecția auzului** (avertizare + limitator, introduse în 5.1.0) funcționează neschimbat în ambele moduri; test dedicat (în modul simplu, un oscilator la amplitudine 5 rămâne sub plafonul de −6 dB; fără confirmare apare dialogul).
- Texte noi scrise în română și engleză (cu `_L`); traduceri fr/it/es/pt/de/hu adăugate ulterior ca rânduri în tabela de traduceri existentă a aplicației (41 de rânduri) — traducere automată, nevalidată de vorbitori nativi.
- Test nou `tests/gen-simplu-v52.test.mjs` (37 de verificări).
- README (8 limbi): secțiune nouă, istoric, versiune.

### Neimplementat
- Fuziunea cu generator-frecvente: aplicațiile rămân separate; generator-frecvente rămâne funcțional, neschimbat, la URL-ul lui.
- Modul simplu NU este o interfață nouă, simplificată: este aceeași interfață FL cu aceleași panouri ca în generator-frecvente (afișarea selectivă a panourilor existente).
- Limitatorul nu poate controla volumul hardware al dispozitivului/căștilor (ca în 5.1.0).

## 5.1.0 — 2026-10-27 (anterior: v5.0.0)

Stare: stabil · Offline: complet

Aplicat după mini-recenzia din 2026-10-27 (funcții noi → versiune minoră).

### Adăugat
- **Avertizare de protecție a auzului la pornire, cu confirmare înainte de primul sunet.** Dialog modal (8 limbi, accesibil, axe 0 violări). Până la confirmare, ieșirea audio este mută (câștig 0 pe lanțul de ieșire), indiferent de ce pornește aplicația. Confirmarea se păstrează doar pe sesiune (`sessionStorage`), deci reapare la următoarea deschidere.
- **Limitator de volum (plafon) pe ieșire.** Toate `AudioContext`-urile paginii sunt trecute printr-un lanț intrare → WaveShaper (taie la ±1) → câștig-plafon → difuzoare/căști; implicit −6 dB, reglabil de la −30 dB la 0 dB din pastila „LIMITĂ … dB” din antet sau din dialog. Limita se păstrează în `localStorage` (`frequencylaboratory.volcap`). Se aplică și testului auditiv și generatoarelor de test; nu afectează fișierele WAV înregistrate. Fără rețea, fără biblioteci.
- Notă „vezi și” Generator de frecvențe (generator-frecvente) în README (8 limbi), cu explicația diferenței dintre cele două aplicații. Aplicațiile NU au fost fuzionate.
- README (8 limbi): linii „Stare: stabil” și „Offline: complet”; secțiuni noi; istoric.
- Test nou `tests/hearing-guard.test.mjs` (30 verificări: mut înainte de confirmare, plafon măsurat cu AnalyserNode, persistență, 8 limbi, axe, fără rețea).

### Modificat
- Testele existente deschid aplicația cu avertizarea deja confirmată (`sessionStorage`), altfel dialogul modal le blochează clicurile.

### Neimplementat
- Fuziunea cu Generator de frecvențe (generator-frecvente) (recomandarea din recenzie): omisă intenționat, conform regulilor lotului; doar notă „vezi și”.
- Limitatorul nu poate controla volumul hardware al dispozitivului/căștilor; avertizarea îl recomandă la minim.

## 5.0.0
- Versiunea anterioară (vezi istoricul din README).
