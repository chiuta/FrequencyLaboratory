# Frequency Laboratory

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · **Español** · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versión:** 5.3.5 · **Última actualización:** 2026-12-13

**Estado:** estable · **Sin conexión:** completo

Idiomas de la interfaz: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Generador de audio completo en el navegador: osciladores, binaural, filtros, efectos, piano, analizadores y pruebas auditivas.

**Aplicación en línea:** https://chiuta.github.io/FrequencyLaboratory/

![Captura de pantalla](screenshot.es.png)

## Qué es

Frequency Laboratory (v4.2.0 en el título de la aplicación) es un laboratorio de audio en un único archivo HTML, basado en la Web Audio API. Combina generador de tonos, síntesis, efectos, sesiones programables, herramientas de medición con el micrófono y una base de datos de frecuencias (Solfeggio, Schumann, binaurales, afinaciones, etc.). La aplicación aclara que no es un tratamiento médico y que las categorías de frecuencias son informativas.

## Funciones

Las funciones siguientes aparecen como secciones/controles en la interfaz:

- **Generación:** Osc A y Osc B (seno, cuadrada, triangular, diente de sierra), modo binaural (Δ binaural), hard sync, ADSR, portamento, filtros (paso bajo/paso alto/paso banda, notch, shelf, peaking, comb), sweep, modulación AM/isocrónica (ISO 2/6/10/40 Hz), ruido blanco/rosa/marrón.
- **Síntesis y efectos:** acordes y arpegiador, suboscilador y supersaw, FM, ring, auto-pan, drive/compresor/ecualizador de 5 bandas/gate/chorus/flanger/delay/reverb, filtro de formantes vocales, matriz de modulación LFO, reproductor de progresiones de acordes, secuenciador por pasos de 8 pasos, Karplus-Strong, sintetizador granular, looper, afinaciones (12-TET, justa, pitagórica, 19-TET, 31-TET, raga, gamelán, etc.).
- **Piano y MIDI:** teclado, notas escritas (p. ej. A4), tap tempo, MIDI IN (Web MIDI, solo en navegadores que lo admiten), asignaciones MIDI.
- **Análisis:** osciloscopio, espectro FFT, espectrograma, histograma, osciloscopio de fase (Lissajous), RTA en tercios de octava, THD estimada, afinador con micrófono, sonómetro SPL con calibración, medición de sala (room sweep) con exportación CSV.
- **Pruebas:** identificación de canales, polaridad, impulso/chirp, rodaje de altavoces, audiograma interactivo (exportación PNG), juego «identifica la frecuencia», tinnitus matcher con enmascaramiento notch, tonos «mosquito».
- **Sonidos ambientales** generados de forma procedural (lluvia, océano, viento, fuego, bosque).
- **Sesiones:** etapas programables con crossfade, plantillas de Meditación / Conciliar el sueño / Solfeggio, temporizador de sueño con fundido, grabación WAV de 16 bits con pre-roll.
- **Datos:** preajustes de usuario, favoritos, exportación/importación JSON, deshacer/rehacer, compartir la configuración por URL, compartir WAV/JSON (Web Share), temas de color (Phosphor, Amber, Blue, Mono), Wake Lock, tutorial.
- Interfaz en 8 idiomas (RO, EN, FR, IT, ES, PT, DE, HU); se usa primero el idioma guardado, luego el del navegador (en otro caso EN), y se conserva la elección hecha con el selector de idioma. La ayuda (ELI5), las notas de uso, el tutorial, los registros de cambios y el catálogo de frecuencias (unas 230 entradas con nombres y descripciones) existen en los 8 idiomas, y la versión RO, en la que unos 800 textos estaban solo en inglés, está ahora traducida; los nombres propios, los formatos/códigos y los nombres estándar de los modos musicales se dejan tal cual. Las traducciones distintas de RO y EN son automáticas y no han sido verificadas por hablantes nativos.

## Manual de uso

1. Abre la página y, si hace falta, recorre el tutorial (`★ TUTORIAL`).
2. Ajusta la frecuencia en «Osc A» y la forma de onda; mantén el volumen «master» por debajo del 20 % al principio (aviso de la aplicación).
3. Pulsa `START ▶` (o Espacio); `STOP ◼` detiene; `PANIC ✕` (o `P`) detiene al instante.
4. Para binaural, arranca «Osc B», activa el «modo binaural» y ajusta el «Δ binaural»; usa auriculares.
5. Explora las secciones de la barra de módulos (Acordes, Efectos, Piano, RTA, Audiograma, Ambient, Presets, Database, etc.).
6. Atajos: Espacio start/stop, `P` panic, `R` grabación, `↑/↓` frecuencia A ±1 Hz, `Shift+↑/↓` ±10 Hz, `1–4` forma de onda, `[` / `]` volumen master ∓5 %, `S` ajuste a la nota, `D` drone, `?` lista de atajos, `Esc` cierra.
7. Grabación: `▶ START RECORDING`, luego `↓ DOWNLOAD WAV`.
8. Preajustes: guarda con un nombre, luego `↑ EXPORT JSON` para la copia de seguridad y `↓ IMPORT JSON` para restaurar (la importación se fusiona con los preajustes existentes).
9. El micrófono (SPL, afinador, RTA con micrófono, room sweep) se activa solo a petición; el navegador pide permiso.

## Privacidad y red

- **Almacenamiento local:** `localStorage`, claves con el prefijo `frequencylaboratory.` (idioma, tema, preajustes, favoritos, asignaciones MIDI, orden/estado de los módulos, marcas de onboarding). Borrar los datos del sitio elimina los preajustes; usa la exportación JSON como copia de seguridad.
- **Red:** la aplicación no realiza solicitudes `fetch` y no carga scripts ni fuentes externos. La CSP de la página limita `connect-src` a `'self'`. Los enlaces (Buy Me a Coffee, alexio.tf, creativecommons.org) son hipervínculos que se abren solo al hacer clic.
- El micrófono se usa en local, solo tras conceder el permiso; la aplicación no envía el audio a ninguna parte.

## Advertencia

Contenido informativo/educativo. La aplicación no es un producto sanitario ni un tratamiento médico y no sustituye el consejo médico (incluso para acúfenos, dolor o problemas de audición). Las frecuencias «Solfeggio», «Schumann», los ritmos binaurales/isocrónicos y los preajustes de la interfaz denominados «Pain Relief» o «Peak Performance» no tienen validación científica como terapia ni efecto médico demostrado (los nombres de los preajustes se mantienen como denominaciones orientativas; la interfaz muestra el aviso junto a ellos, en el idioma de la interfaz); la propia página avisa en el panel de preajustes. Usa un volumen bajo (por debajo del 20 % al principio), sobre todo con auriculares; evita las frecuencias agudas a volumen alto. El audiograma no sustituye a una audiometría médica. Las notas sobre la prueba auditiva y la seguridad y las descripciones del catálogo de frecuencias (solfeggio, ondas cerebrales, Schumann, etc., que en las fuentes llevan afirmaciones terapéuticas) se traducen automáticamente y requieren la revisión de un especialista.

## Ejecución local / sin conexión

Descarga `index.html` y ábrelo en el navegador; no requiere internet. El MIDI solo funciona donde existe Web MIDI (p. ej. Chrome de escritorio), y el acceso al micrófono requiere un contexto seguro (HTTPS o archivo local, según el navegador).

## Licencia

Apache-2.0 — véase el archivo LICENSE

## Auditoría

2026-10-11 (ronda 3): las etiquetas añadidas por la auditoría y el aviso están traducidos a RO/EN (requieren revisión nativa); aviso «sin efecto médico demostrado» junto a los preajustes Pain Relief / Peak Performance / Solfeggio.

2026-10-10: verificado (sin solicitudes de red en el código, CSP `connect-src 'self'`); añadidos nombres accesibles para los controles, contraste, aviso en el pie de página.

## Autor

Alexio — Alexandru-Ionuț Chiuță, contacto: alexio@trom.tf

## Resumen

Frequency Laboratory es un conjunto de herramientas Web Audio en un único archivo: osciladores y pulsos binaurales, filtros y efectos, piano/MIDI, secuenciador, analizadores (FFT, RTA, osciloscopio de fase), medición de SPL y de sala con micrófono, pruebas auditivas, sonidos ambientales, sesiones programables, grabación WAV y una base de datos de frecuencias. Interfaz en 8 idiomas (RO, EN, FR, IT, ES, PT, DE, HU). El estado se conserva en localStorage (claves `frequencylaboratory.`); la aplicación no realiza solicitudes de red (CSP `connect-src 'self'`). No es un producto sanitario.

## Protección auditiva y limitador de volumen (5.1.0)

Al iniciar aparece una advertencia con confirmación («Entendido — activar el sonido»): hasta entonces la salida de audio está en silencio. Incluye un **limitador de volumen** (techo para todo el sonido hacia altavoces/auriculares, incluida la prueba auditiva): −6 dB por defecto, ajustable de −30 dB a 0 dB desde la etiqueta «LÍMITE … dB» de la cabecera; el límite se guarda en `localStorage` (`frequencylaboratory.volcap`) y la confirmación solo durante la sesión. El volumen «Master» queda dentro del límite; los archivos grabados (WAV) no se ven afectados. No es un producto sanitario: empieza con el volumen del dispositivo al mínimo.

## Véase también: FrequencyLaboratory

**FrequencyLaboratory** (esta aplicación) y **Frequency Laboratory (generator-frecvente)** comparten base de código y se solapan mucho. FrequencyLaboratory es la versión más nueva y completa; generator-frecvente conserva la interfaz clásica de un solo panel y tiene la biblioteca de escenas. Las dos aplicaciones NO se han fusionado; usan claves de almacenamiento separadas y pueden pasarse la configuración mediante un enlace (`#state=`). generator-frecvente: https://chiuta.github.io/generator-frecvente/

## Modo Generador simple y biblioteca de escenas (v5.2.0)

El botón **«Modo Generador simple»** muestra solo los paneles del generador clásico [generator-frecvente](https://chiuta.github.io/generator-frecvente/) y la nueva biblioteca de escenas; el resto queda **oculto, no eliminado**, y el modo completo está a un clic (elección recordada). La **biblioteca de escenas** (lógica copiada de generator-frecvente) ofrece 6 escenas integradas y las tuyas: búsqueda, carga en sesiones, ejecución, exportación/importación (JSON `gf-scenes`), CSV del plan y código de uso compartido `GF1.…` compatible con generator-frecvente. Son simples secuencias de frecuencias y pulsos binaurales, informativas y experimentales. La advertencia auditiva y el limitador de volumen funcionan en ambos modos. generator-frecvente sigue disponible, sin cambios. Los textos nuevos se escribieron en rumano e inglés; las traducciones FR/IT/ES/PT/DE/HU son automáticas (traducción automática, no validada por hablantes nativos).

## Historial / Changelog

- **5.2.0 — 2026-10-27:** «Modo Generador simple» + biblioteca de escenas (6 integradas, exportar/importar, CSV, código `GF1.`); advertencia auditiva y limitador en ambos modos; nuevo archivo de pruebas; CHANGELOG.md (anterior: v5.1.0).
- **5.1.0 — 2026-10-27:** advertencia de protección auditiva con confirmación antes del primer sonido + limitador de volumen (techo, −6 dB por defecto, ajustable); nota «véase también» FrequencyLaboratory; líneas Estado/Sin conexión; CHANGELOG.md (anterior: v5.0.0).
- **4.3.9 — 2026-10-22:** Objetivos táctiles: las insignias «?» ELI5 llegan a 24×24 px (44 px con puntero grueso). Nueva auditoría a 360 y 1366 px (estado inicial, secciones expandidas, paneles ocultos): no queda ningún objetivo por debajo de 24 px ni texto por debajo de 12 px.

### 4.3.13 — 2026-10-23

- Fix: user presets with wrongly typed fields (e.g. string `freqA`, missing `beatRate`) no longer break the presets panel; CSP hash recalculated.

### 4.3.12 — 2026-10-23

- Fix: startup no longer fails when `module_order_v1` or `midi_mappings` in localStorage are corrupt (object/`null`/number); CSP hash recalculated.

### 4.3.11 — 2026-10-23

- Diálogos: los cuadros nativos `alert`/`confirm`/`prompt` se sustituyeron por diálogos `FFF.dialog` accesibles y traducidos (teclado, trampa de foco, Esc), con el mismo comportamiento (fff-kit 1.2.0).

### 4.3.8 — 2026-10-22

fff-kit 1.1.4: áreas táctiles y texto mínimo. Áreas táctiles/texto corregidos en la aplicación.

### 4.3.7 — 2026-10-22

fff-kit 1.1.2: PBKDF2 con 600.000 iteraciones, protección anti-clickjacking.

### 4.3.6 — 2026-10-22

claves `localStorage` propias con el prefijo `frequencylaboratory.`, migradas automáticamente desde las antiguas claves `lab_frecv_` (que colisionaban con Generator de frecvențe en el mismo origen); los preajustes importados se validan (solo campos conocidos, tipos correctos, números finitos: un valor `1e309` ya no rompe los parámetros de audio); service worker y manifiesto reales (arranque sin conexión, instalable); número de versión retirado del título de la página; foco de teclado visible en cada control. mejoras para móvil y accesibilidad: texto de al menos 12 px y áreas táctiles de al menos 24 px.

### 4.3.5 — 2026-10-22
- Corrección de traducción: cuatro textos de ayuda que seguían a medias en inglés en la interfaz rumana ahora están totalmente en rumano; las etiquetas de estado de sleep-fade, matriz, reloj MIDI, búfer del espectrograma y contexto de audio siguen ahora el idioma de la interfaz.

### 4.3.4 — 2026-10-22
- Corrección de traducción: los nombres accesibles (Share URL, Pluck, Módulos, botones de «explicación sencilla») siguen ahora el idioma de la interfaz en lugar de mezclar rumano; el título de la página sigue el idioma; siete textos de ayuda en rumano (y una nota de la caja de ritmos) se han reescrito correctamente en lugar de mezclar inglés y rumano.

### 4.3.3 — 2026-10-22
- Corregido: el nombre accesible rumano del botón Wake lock ahora empieza con el texto visible («Wake lock – menține ecranul activ»), conforme a WCAG Label in Name.

### 4.3.2 — 2026-10-19
- Los scripts de accesibilidad de la aplicación vuelven a estar presentes: nombres accesibles automáticos para los controles sin etiqueta, fuente de reserva para las letras Ă ă Ș ș Ț ț en las fuentes de visualización y regla del texto visible en el nombre accesible (WCAG 2.5.3). Se habían eliminado por error en una limpieza anterior y se restauraron, con los sufijos de los nombres generados en 8 idiomas. Problema menor conocido: en la interfaz RO el nombre accesible del botón «Wake lock» no empieza por su texto visible.

### 4.3.1 — 2026-10-19
- Todos los textos largos (ayuda ELI5, notas de uso, tutorial, registros de cambios, catálogo de frecuencias) en 8 idiomas; la interfaz en rumano, que aún tenía unos 800 textos solo en inglés, está traducida.

### 4.2.1 — 2026-10-19
- Corrección: al cargar desde `#state=<base64>`, los parámetros adicionales de la dirección (p. ej. `&from=generator-frecvente`) ya no estropean la decodificación del estado.

### 4.2.0 — 2026-10-14
- Copia de seguridad y etiquetado de datos (fff-kit).

### 12 de octubre de 2026 (v4.1.3)
- 4.1.3 — 2026-10-12: la versión y la fecha de la última actualización se muestran en la aplicación

### 11 de octubre de 2026
- Primera visita: el idioma por defecto sigue al del navegador (rumano → RO, en otro caso EN) en lugar de ser siempre RO; antes los visitantes con navegador en inglés veían una interfaz mezclada RO/EN.
- Eliminadas las tres notificaciones (toasts) de la carga (portamento, microafinación, «v4.1.2 cargado · MIDI»), que se superponían a la cabecera; el mensaje sobre MIDI aparece al usar MIDI. Desaparece también la palabra francesa «prêt» de una de ellas.
- La píldora de donaciones sigue el idioma de la interfaz (RO/EN), incluidas las etiquetas ARIA.
- v4.1.2: aviso de volumen (por encima del 60 %, `role=status`, RO/EN) junto al volumen master; atajos `[` / `]` para el volumen; CSP por hash (sin `'unsafe-inline'` en `script-src`, `blob:` conservado para el worklet/grabación). Probado sin conexión: 0 errores/infracciones de CSP, 0 desbordamiento horizontal, axe 0.
- Versión unificada v4.1.2 (título, cabecera, manifiesto, pie de página; antes el título decía v4.0 y el pie v4.1).
- La guía de bienvenida (primera ejecución) tiene ahora botones RO/EN y «Omitir» (más la tecla Esc), es un diálogo accesible y está traducida por completo al inglés; los módulos/perfiles se traducen al mostrarse. En pantallas bajas ya no corta la parte superior.
- Las fuentes de visualización incorporadas no contienen Ă/Ș/Ț: los elementos afectados pasan a la fuente de texto (clase `dia-fb`), de modo que el título ya no mezcla glifos (p. ej. «FRECVENȚE», «CONTINUĂ»).
- Axe: 0 infracciones (contenido en `<main>`, 18 campos con `aria-label`, encabezados h2 en «Usage notes», `aside` para donaciones, contenedor de notificaciones como región). Corregido «uppended» → «suspended» en el indicador CTX.
