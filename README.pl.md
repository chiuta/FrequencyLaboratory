# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 5.3.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompletny generator dźwięku w przeglądarce: oscylatory, dźwięki binauralne, filtry, efekty, pianino, analizatory i testy słuchu.

**Aplikacja online:** https://chiuta.github.io/FrequencyLaboratory/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Frequency Laboratory (w tytule aplikacji wersja 4.2.0) to laboratorium audio w jednym pliku HTML, oparte na Web Audio API. Łączy generator tonów, syntezę, efekty, programowalne sesje, narzędzia pomiarowe z mikrofonem oraz bazę częstotliwości (Solfeggio, Schumann, binauralne, strojenia itp.). Aplikacja zaznacza, że nie jest leczeniem medycznym, a kategorie częstotliwości mają charakter wyłącznie informacyjny.

## Funkcje

Poniższe funkcje występują w interfejsie jako sekcje/kontrolki:

- **Generowanie:** Osc A i Osc B (sinus, prostokąt, trójkąt, piła), tryb binauralny (binauralne Δ), hard sync, ADSR, portamento, filtry (dolno-/górno-/pasmowoprzepustowy, notch, shelf, peaking, grzebieniowy), sweep, modulacja AM/izochroniczna (ISO 2/6/10/40 Hz), szum biały/różowy/brązowy.
- **Synteza i efekty:** akordy i arpeggiator, suboscylator i supersaw, FM, modulacja kołowa, auto-pan, drive/kompresor/5-pasmowy EQ/gate/chorus/flanger/delay/reverb, wokalny filtr formantowy, macierz modulacji LFO, odtwarzacz progresji akordów, 8-krokowy sekwencer krokowy, Karplus-Strong, syntezator granularny, looper, strojenia (12-TET, czyste, pitagorejskie, 19-TET, 31-TET, raga, gamelan itp.).
- **Pianino i MIDI:** klawiatura, wpisywane nuty (np. A4), tap tempo, MIDI IN (Web MIDI, tylko w przeglądarkach, które je obsługują), mapowania MIDI.
- **Analiza:** oscyloskop, widmo FFT, spektrogram, histogram, oscyloskop fazowy (Lissajous), RTA 1/3 oktawy, szacowane THD, stroik z mikrofonem, miernik SPL z kalibracją, pomiar pomieszczenia (room sweep) z eksportem CSV.
- **Testy:** identyfikacja kanałów, polaryzacja, impuls/chirp, dotarcie głośników, interaktywny audiogram (eksport PNG), gra „rozpoznaj częstotliwość”, tinnitus matcher z maskowaniem filtrem notch, tony „komar”.
- **Dźwięki otoczenia** generowane proceduralnie (deszcz, ocean, wiatr, ogień, las).
- **Sesje:** programowalne etapy z crossfade, szablony Medytacja / Sen / Solfeggio, timer snu z wyciszaniem, 16-bitowe nagrywanie WAV z pre-roll.
- **Dane:** presety użytkownika, ulubione, eksport/import JSON, cofnij/ponów, udostępnianie konfiguracji przez URL, udostępnianie WAV/JSON (Web Share), motywy kolorystyczne (Phosphor, Amber, Blue, Mono), Wake Lock, samouczek.
- Interfejs w 8 językach (RO, EN, FR, IT, ES, PT, DE, HU); najpierw używany jest zapisany język, następnie język przeglądarki (w przeciwnym razie EN), a wybór dokonany selektorem języka jest zapamiętywany. Pomoc (ELI5), uwagi o użytkowaniu, samouczek, listy zmian i katalog częstotliwości (około 230 pozycji z nazwami i opisami) istnieją we wszystkich 8 językach, a wersja rumuńska, w której około 800 tekstów było dawniej tylko po angielsku, jest teraz przetłumaczona; nazwy własne, formaty/kody i standardowe nazwy trybów muzycznych pozostawiono bez zmian. Tłumaczenia inne niż RO i EN są automatyczne i nie zostały zweryfikowane przez native speakerów.

## Instrukcja użytkownika

1. Otwórz stronę i w razie potrzeby przejdź samouczek (`★ TUTORIAL`).
2. Ustaw częstotliwość w „Osc A” i kształt fali; na początku utrzymuj głośność „master” poniżej 20% (ostrzeżenie z aplikacji).
3. Naciśnij `START ▶` (lub spację); `STOP ◼` zatrzymuje; `PANIC ✕` (lub `P`) zatrzymuje natychmiast.
4. Dla dźwięków binauralnych uruchom „Osc B”, włącz „tryb binauralny” i ustaw „binauralne Δ”; używaj słuchawek.
5. Przeglądaj sekcje na pasku modułów (Akordy, Efekty, Pianino, RTA, Audiogram, Ambient, Presety, Baza danych itp.).
6. Skróty: spacja start/stop, `P` panic, `R` nagrywanie, `↑/↓` częstotliwość A ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` kształt fali, `[` / `]` głośność master ∓5%, `S` przyciągnij do nuty, `D` dron, `?` lista skrótów, `Esc` zamyka.
7. Nagrywanie: `▶ START RECORDING`, następnie `↓ DOWNLOAD WAV`.
8. Presety: zapisz pod nazwą, następnie `↑ EXPORT JSON` dla kopii zapasowej i `↓ IMPORT JSON` do przywrócenia (import jest scalany z istniejącymi presetami).
9. Mikrofon (SPL, stroik, mikrofonowy RTA, room sweep) jest aktywowany tylko na żądanie; przeglądarka prosi o zgodę.

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage`, klucze z prefiksem `frequencylaboratory.` (język, motyw, presety, ulubione, mapowania MIDI, kolejność/stan modułów, znaczniki wprowadzenia). Wyczyszczenie danych witryny usuwa presety; do kopii zapasowej użyj eksportu JSON.
- **Sieć:** aplikacja nie wykonuje żadnych żądań `fetch` i nie ładuje zewnętrznych skryptów ani czcionek. CSP na stronie ogranicza `connect-src` do `'self'`. Linki (Buy Me a Coffee, alexio.tf, creativecommons.org) są hiperłączami otwieranymi tylko po kliknięciu.
- Mikrofon jest używany lokalnie, dopiero po udzieleniu zgody; aplikacja nigdzie nie wysyła dźwięku.

## Zastrzeżenie

Treści informacyjne/edukacyjne. Aplikacja nie jest wyrobem medycznym ani leczeniem i nie zastępuje porady lekarskiej (także w przypadku szumów usznych, bólu czy problemów ze słuchem). Częstotliwości „Solfeggio”, „Schumann”, rytmy binauralne/izochroniczne oraz presety w interfejsie nazwane „Pain Relief” lub „Peak Performance” nie mają naukowego potwierdzenia jako terapia ani udowodnionego działania medycznego (nazwy presetów zachowano jako etykiety orientacyjne; interfejs wyświetla obok nich zastrzeżenie w języku interfejsu); sama strona ostrzega o tym w panelu presetów. Używaj niskiej głośności (na początku poniżej 20%), zwłaszcza ze słuchawkami; unikaj wysokich częstotliwości przy dużej głośności. Audiogram nie zastępuje audiogramu medycznego. Uwagi o testach słuchu i bezpieczeństwie oraz opisy w katalogu częstotliwości (solfeggio, fale mózgowe, Schumann itp., które w źródłach zawierają twierdzenia terapeutyczne) są tłumaczone automatycznie i wymagają przeglądu przez specjalistę.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce; nie wymaga internetu. MIDI działa tylko tam, gdzie istnieje Web MIDI (np. Chrome na komputerze), a dostęp do mikrofonu wymaga bezpiecznego kontekstu (HTTPS lub plik lokalny, w zależności od przeglądarki).

## Licencja

MIT — zob. plik LICENSE

## Audyt

2026-10-11 (runda 3): etykiety dodane przez audyt i zastrzeżenie są przetłumaczone RO/EN (wymagają przeglądu native speakera); zastrzeżenie „brak udowodnionego działania medycznego” przy presetach Pain Relief / Peak Performance / Solfeggio.

2026-10-10: zweryfikowano (brak żądań sieciowych w kodzie, CSP `connect-src 'self'`); dodano dostępne nazwy kontrolek, kontrast, ostrzeżenie w stopce.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Frequency Laboratory to zestaw narzędzi Web Audio w jednym pliku: oscylatory i dźwięki binauralne, filtry i efekty, pianino/MIDI, sekwencer, analizatory (FFT, RTA, oscyloskop fazowy), pomiar SPL i pomieszczenia za pomocą mikrofonu, testy słuchu, dźwięki otoczenia, programowalne sesje, nagrywanie WAV i baza częstotliwości. Interfejs w 8 językach (RO, EN, FR, IT, ES, PT, DE, HU). Stan jest przechowywany w localStorage (klucze `frequencylaboratory.`); aplikacja nie wykonuje żadnych żądań sieciowych (CSP `connect-src 'self'`). Nie jest wyrobem medycznym.

## Ochrona słuchu i ogranicznik głośności (5.1.0)

Przy uruchomieniu pojawia się ostrzeżenie z potwierdzeniem („Rozumiem — włącz dźwięk”): do tego czasu wyjście audio jest wyciszone. Wbudowany jest **ogranicznik głośności** (pułap dla całego dźwięku kierowanego do głośników/słuchawek, w tym testu słuchu): domyślnie −6 dB, regulowany od −30 dB do 0 dB za pomocą przycisku „LIMIT … dB” w nagłówku; limit jest zapisywany w `localStorage` (`frequencylaboratory.volcap`), a potwierdzenie tylko na czas sesji. Głośność „Master” pozostaje w granicach limitu; nagrane pliki (WAV) nie są nim objęte. Nie jest to wyrób medyczny i nie gwarantuje bezpieczeństwa słuchu: zaczynaj od minimalnej głośności urządzenia.

## Zobacz także: FrequencyLaboratory

**FrequencyLaboratory** (ta aplikacja) i **Frequency Laboratory (generator-frecvente)** mają wspólną bazę kodu i w dużej mierze się pokrywają. FrequencyLaboratory to nowsza, pełniejsza wersja (system modułowy, profile, narzędzia analityczne); generator-frecvente zachowuje klasyczny interfejs z jednym panelem i ma bibliotekę scen (sekwencje etapów binauralnych). Obie aplikacje NIE zostały połączone; używają oddzielnych kluczy pamięci (własny prefiks) i mogą przekazywać sobie konfigurację przez link (`#state=`). generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Prosty tryb generatora i biblioteka scen (v5.2.0)

Przycisk **„Prosty tryb generatora”** (nad szybką nawigacją) pokazuje tylko panele klasycznego generatora [generator-frecvente](https://chiuta.github.io/generator-frecvente/) (oscylatory A/B, wyświetlacz, master, filtr, modulacja, szum, nagrywanie, sesje, presety użytkownika, pomiar, biblioteka presetów, akordy, efekty, pianino, oscyloskop fazowy, RTA, testy, audiogram, dźwięki otoczenia, tinnitus, baza danych, perkusja, sekwencer, looper, granularny, wokoder, kompresor wielopasmowy) oraz nową bibliotekę scen. Cała reszta (patch modułowy, laboratoria syntezy, analizatory itp.) jest **ukryta, nie usunięta**: w każdej chwili można wrócić do pełnego trybu. Wybór jest zapamiętywany (`frequencylaboratory.simple`).

**Biblioteka scen** (skopiowana logika z generator-frecvente) zawiera 6 wbudowanych scen oraz Twoje własne: wyszukiwanie, wczytywanie do sesji, uruchamianie, eksport/import (pakiet JSON `gf-scenes`), plan CSV oraz krótki kod udostępniania `GF1.…`, który jest **zgodny z generator-frecvente**. Sceny to tylko sekwencje częstotliwości i dźwięków binauralnych: informacyjne i eksperymentalne, nie leczenie.

Ostrzeżenie o ochronie słuchu i ogranicznik głośności działają w obu trybach (oddziałują na `AudioContext` strony, a nie na panele). generator-frecvente pozostaje dostępny, niezmieniony, pod własnym adresem; obie aplikacje są nadal oddzielne. Tłumaczenia: nowe teksty napisano po rumuńsku i angielsku; tłumaczenia FR/IT/ES/PT/DE/HU (dodane jako wiersze tabeli tłumaczeń aplikacji) są tłumaczeniami maszynowymi, niezweryfikowanymi przez native speakerów.

## Historia / Lista zmian

- **5.2.0 — 2026-10-27:** „Prosty tryb generatora” (tylko panele generator-frecvente, zapamiętywany) + biblioteka scen (6 wbudowanych, własne sceny, eksport/import, plan CSV, kod udostępniania `GF1.`); ostrzeżenie o słuchu i ogranicznik w obu trybach; nowy plik testów; CHANGELOG.md (poprzednia: v5.1.0).
- **5.1.0 — 2026-10-27:** ostrzeżenie o ochronie słuchu z potwierdzeniem przed pierwszym dźwiękiem + ogranicznik głośności (pułap, domyślnie −6 dB, regulowany); uwaga „zobacz także” dla FrequencyLaboratory; wiersze Status/Offline; CHANGELOG.md (poprzednia: v5.0.0).
- **4.3.9 — 2026-10-22:** Cele dotykowe: znaczki „?” ELI5 osiągają 24×24 px (44 px na wskaźnikach zgrubnych). Ponowny audyt przy 360 i 1366 px (stan początkowy, rozwinięte sekcje, ukryte panele): nie pozostał żaden cel poniżej 24 px ani tekst poniżej 12 px.

### 4.3.13 — 2026-10-23

- Poprawka: presety użytkownika z błędnie otypowanymi polami (np. łańcuch `freqA`, brakujące `beatRate`) nie psują już panelu presetów; przeliczono hash CSP.

### 4.3.12 — 2026-10-23

- Poprawka: uruchomienie nie kończy się już błędem, gdy `module_order_v1` lub `midi_mappings` w localStorage są uszkodzone (obiekt/`null`/liczba); przeliczono hash CSP.

### 4.3.11 — 2026-10-23

- Dialogi: natywne okna `alert`/`confirm`/`prompt` zastąpiono dostępnymi, przetłumaczonymi dialogami `FFF.dialog` (klawiatura, pułapka fokusu, Escape) o tym samym zachowaniu (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 4.3.6 — 2026-10-22

własne klucze `localStorage` z prefiksem `frequencylaboratory.`, automatycznie migrowane ze starych kluczy `lab_frecv_` (które kolidowały z Generator de frecvențe w tym samym źródle); importowane presety są walidowane (tylko znane pola, poprawne typy, liczby skończone: wartość `1e309` nie psuje już parametrów audio); prawdziwy service worker i manifest (start offline, możliwość instalacji); usunięto numer wersji z tytułu strony; widoczny fokus klawiatury na każdej kontrolce. dopracowanie mobilne i dostępności: tekst co najmniej 12 px i cele dotykowe co najmniej 24 px.

### 4.3.5 — 2026-10-22
- Poprawka tłumaczenia: cztery teksty pomocy, które w rumuńskim interfejsie były jeszcze w połowie angielskie, są teraz w pełni rumuńskie; etykiety statusu sleep-fade, matrix, MIDI-clock, spectrogram-buffer i audio-context podążają teraz za językiem interfejsu.

### 4.3.4 — 2026-10-22
- Poprawka tłumaczenia: dostępne nazwy (Share URL, Pluck, Modules, przyciski „proste wyjaśnienie”) podążają teraz za językiem interfejsu zamiast mieszać rumuński; tytuł strony podąża za językiem; siedem tekstów pomocy po rumuńsku (i uwagę o automacie perkusyjnym) napisano poprawnie na nowo zamiast mieszać angielski i rumuński.

### 4.3.3 — 2026-10-22
- Naprawiono: rumuńska dostępna nazwa przycisku Wake lock zaczyna się teraz od widocznego tekstu („Wake lock – menține ecranul activ”), co spełnia WCAG Label in Name.

### 4.3.2 — 2026-10-19
- Skrypty dostępności aplikacji są znów obecne: automatyczne dostępne nazwy dla kontrolek bez etykiety, czcionka zastępcza dla liter Ă ă Ș ș Ț ț w czcionkach ekranowych oraz reguła widocznego tekstu w nazwie dostępnej (WCAG 2.5.3). Zostały usunięte przez pomyłkę podczas wcześniejszego porządkowania i przywrócone, wraz z przyrostkami generowanych nazw w 8 językach. Znany drobny problem: w interfejsie RO dostępna nazwa przycisku „Wake lock” nie zaczyna się od jego widocznego tekstu.

### 4.3.1 — 2026-10-19
- Wszystkie długie teksty (pomoc ELI5, uwagi o użytkowaniu, samouczek, listy zmian, katalog częstotliwości) w 8 językach; interfejs rumuński, który miał jeszcze około 800 tekstów tylko po angielsku, jest przetłumaczony.

### 4.2.1 — 2026-10-19
- Poprawka: przy wczytywaniu z `#state=<base64>` dodatkowe parametry w adresie (np. `&from=generator-frecvente`) nie psują już dekodowania stanu.

### 4.2.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 12 października 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: w aplikacji wyświetlane są wersja i data ostatniej aktualizacji

### 11 października 2026
- Pierwsza wizyta: domyślny język podąża za językiem przeglądarki (rumuński → RO, w przeciwnym razie EN) zamiast zawsze RO; wcześniej odwiedzający z angielską przeglądarką widzieli mieszany interfejs RO/EN.
- Usunięto trzy powiadomienia (toasty) przy ładowaniu (portamento, mikrostrój, „v4.1.2 loaded · MIDI”), które zachodziły na nagłówek; komunikat MIDI pojawia się przy użyciu MIDI. Znika także francuskie słowo „prêt” w jednym z nich.
- Przycisk darowizn podąża za językiem interfejsu (RO/EN), łącznie z etykietami ARIA.
- v4.1.2: ostrzeżenie o głośności (powyżej 60%, `role=status`, RO/EN) obok głośności master; skróty `[` / `]` dla głośności; CSP na hash (bez `'unsafe-inline'` w `script-src`, `blob:` zachowane dla worklet/nagrywania). Przetestowano offline: 0 błędów/naruszeń CSP, 0 przepełnienia poziomego, axe 0.
- Ujednolicona wersja v4.1.2 (tytuł, nagłówek, manifest, stopka; wcześniej tytuł podawał v4.0, a stopka v4.1).
- Przewodnik powitalny (pierwsze uruchomienie) ma teraz przyciski RO/EN i „Pomiń” (oraz klawisz Esc), jest dostępnym dialogiem i jest w pełni przetłumaczony na angielski; moduły/profile są tłumaczone przy wyświetlaniu. Na niskich ekranach nie ucina już góry.
- Wbudowane czcionki ekranowe nie zawierają Ă/Ș/Ț: dotknięte elementy przełączają się na czcionkę tekstową (klasa `dia-fb`), dzięki czemu tytuł nie miesza już glifów (np. „FRECVENȚE”, „CONTINUĂ”).
- Axe: 0 naruszeń (treść w `<main>`, 18 pól z `aria-label`, nagłówki h2 w „Uwagach o użytkowaniu”, `aside` dla darowizn, kontener powiadomień jako region). Poprawiono „uppended” → „suspended” we wskaźniku CTX.
