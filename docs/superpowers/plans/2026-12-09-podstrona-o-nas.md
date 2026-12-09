# Podstrona „O szkole” — plan wdrożenia sekcji

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Podstrona `/o-szkole` złożona z sekcji w kolejności ze szkicu [src/site/About.jsx](../../../src/site/About.jsx), z nawigacją, routingiem i tytułem karty.

**Architecture:** Strona to czysta lista nazwanych sekcji (jak `Home.jsx`, `Rekrutacja.jsx`). Sekcje już istniejące są używane przez propsy; nowe dochodzą po jednej, każda w folderze zgodnym z obecnym podziałem `src/site/sections/{hero,proof,content,offer,contact}`. Routing przez mapę statycznych stron w `App.jsx` + rewrite w `vercel.json`.

**Tech Stack:** React 19, Vite 8, Tailwind 4, tokeny DS z `src/styles/tokens.css`, `@base-ui`, embla-carousel (już w projekcie). Bez nowych zależności.

**Spec:** Figma `PS-Hi-Fi` (fileKey `KEeYXa2v9EHcMh95C4xxpc`), ramka `Page / O nas / Desktop 1440` (`3873:19308`). Kolejność sekcji strony odczytana z metadanych kanwy `367:11039` (tabela niżej, z id węzłów).

## Status (2026-12-09)

| Task | Stan |
|---|---|
| 0 Figma | struktura strony odczytana; do pobrania `get_design_context` per sekcja, gdy przychodzi jej kolej |
| 1 Szkielet | zrobione: `ABOUT_PATH`, `AboutPage`, mapa `STATIC_PAGES`, rewrite, CTA „Poznaj szkołę”, **linki „O nas” w Headerze i Footerze** |
| 2 Hero | zrobione, sprawdzone w przeglądarce (1440 / 768 / 320 px) |
| 3 SocialProof (Fakty o szkole) | zrobione: reuse `SocialProof` z propsem `items` (`FACTS` w `About.jsx`) |
| 4 HowLearn (Teaching approach) | zrobione: `content/HowLearn.jsx` + nowa karta `CardFeature` |
| 5 Awards | zrobione: `content/Awards.jsx` na `MediaSplit` (logo Orły Edukacji na ciemnym tle), sprawdzone przy 1440 i 320 px |
| 6–9 | czekają: Teachers, Gallery, Reviews, Dokumenty, LongCourses, CtaFinal |

Struktura strony w Figmie (`Page / O nas`), w tej kolejności: Hero — Kim jesteśmy `5764:34827`, Social proof — Fakty o szkole `5256:30566`, Teaching approach `8476:17969`, Awards `8503:5`, Teachers `8476:18219`, Gallery `8476:18466`, Carousel / Reviews — Opinie `7410:79177`, Funding overview — Dokumenty `7017:95785`, Annual courses `8476:17357`, CTA final — Pomoc w wyborze kursu `5855:63101`, potem Footer. **Contact nie występuje na tej stronie** (decyzja zamknięta), a `documentation` ze szkicu to „Funding overview — Dokumenty”.

Zmiany względem pierwszej wersji planu (z dowodem z Figmy):
- **HowLearn nie jest wrapperem na `MediaSplit`:** Teaching approach to nagłówek wyśrodkowany + 3 karty Card / Feature (bez zdjęcia). W kodzie nie było takiej karty (`CardInfo` ma tło i tekst do lewej), więc doszedł `components/ui/card/card-feature.jsx` (odpowiednik komponentu Figmy, bez zmian tokenów DS).
- **`MediaSplit` dostał 3 opcjonalne propsy** (`mediaClassName`, `imageClassName`, `contentClassName`; domyślnie nic się nie zmienia): instancja Awards ma ciemną ramkę z logo (`#1f1d1e`, literał w Figmie bez zmiennej) i tekst odsunięty o 32 px (`spacing/8`), a „School introduction” 24 px (`spacing/6`). Plakietka „Default” w Figmie to tekst zastępczy, więc jako etykieta jest „Nagrody”.
- **Logo Orły Edukacji** (`src/assets/o-szkole/awards-orly-edukacji.png`) ma tylko 327 × 220 px, a w makiecie jest wyświetlane na 360 × 242 px; na ekranach 2× będzie miękkie. Lepszy byłby SVG lub większy plik od szkoły.
- **Nowe ikony** (brak w repo, pobrane z Figmy): `verified.svg`, `design-services.svg`, `location-on-24.svg` (istniejący `location-on.svg` ma 20 px, a makieta używa 24 px). Pozostałe ikony (`history`, `workspace-premium`, `computer`, `work`) są w repo identyczne z makietą.
- **Slug `/o-szkole`, nie `/o-nas`:** okruszki w makiecie to „Strona główna › O szkole”, a w kodzie przycisk „Poznaj szkołę”.
- **Hero to wariant split jak `CourseHero`** (h1, lead, lista z ptaszkami, zdjęcie 624 × 468 z `shadow-md`), nie „centered” jak `RekrutacjaHero`. Odstęp 56 px pod okruszkami w makiecie = `lg:pb-14` w `PageBreadcrumb`, więc okruszki zostają w osobnym komponencie.
- **`id` nagłówka hero jest stały** (`about-hero-title`), jak w `CourseHero` i `RekrutacjaHero`, a nie z `useId`.
- **Zdjęcie z makiety ma znak wodny „Unsplash+”** (podgląd, źródło `unsplash:MWdcDtDTq9E`). Plik `src/assets/o-szkole/students-group-laptop.jpg` jest tymczasowy: **przed commitem podmienić na licencjonowany oryginał** (komentarz w `AboutHero.jsx`).
- Dane hero (nagłówek, lead, 3 punkty, w tym „RSPO nr 277460”) są skopiowane z makiety bez zmian; ich prawdziwość potwierdza szkoła, nie kod.

## Poziomy presetów (z plików `*.config.json` w `PS-home-01/docs/cursor-agent-presets`)

| Preset | Ustawienie | Co to znaczy tutaj |
|---|---|---|
| wcag-2.2 | standard 2.2, poziom AA | kryteria A + AA; AAA poza zakresem |
| kiss | pragmatic, wszystkie 6 wymiarów | nic „na zapas”, abstrakcja dopiero przy 2. użyciu |
| structure | pragmatic, slap + dry | strona = lista kroków; przed nową kartą szukamy istniejącej |
| solid | pragmatic, paradigm `oop`, S O L I D | w komponentach funkcyjnych: jedna odpowiedzialność, treść przez propsy (D), rozszerzanie propsami z domyślną wartością (O) |

Weryfikacja daje **dowody do raportu, nie deklarację zgodności** (żadnego „spełnia WCAG” ani „w pełni SOLID”).

## Global Constraints

- Design System, tokeny Figmy, typografia i warianty komponentów są nietykalne; nowy wariant karty tylko po potwierdzeniu użytkownika.
- Wszystko po polsku; nazwy z Figmy zostają w komentarzu JSDoc `Figma: …` (wzór: `MediaSplit.jsx`).
- Treść wyłącznie z Figmy / copy-decku. **Żadnych zmyślonych nazwisk, nagród, liczb i cytatów** (to fakty o realnej szkole i osobach); brak treści = tekst roboczy z komentarzem „do zatwierdzenia” (wzór: lead w `Reviews.jsx`).
- Bez nowych zależności, bez autoodtwarzania (2.2.2 A), bez abstrakcji „na zapas”.
- Użytkownik edytuje pliki na żywo: **przed każdą edycją czytaj plik od nowa**.
- Bez commitów w trakcie. Commit = push na main = deploy Vercel, więc jeden commit na końcu i tylko na prośbę.
- Każdy plik sekcji: dane na górze, jeden `<section aria-labelledby>`, `h2` z `useId`, `section-gutter` + `section-container` (wzór z `Reviews.jsx`). Stałe id (`long-courses-title`, `cta-final-title`, `faq-title`) oznaczają: **każda z tych sekcji najwyżej raz na stronie**.

## Review Focus (przypadki, których nie pokrywa żaden task „z automatu”)

1. Wejście na `/o-szkole` i `/o-szkole/` bezpośrednio na produkcji: Vite dev serwuje każdą ścieżkę, więc lokalnie przejdzie nawet bez rewrite → Task 1 sprawdza `vercel.json` i podgląd Vercela.
2. Teksty z brakującą treścią (nazwisko, tytuł zawodowy, podpis zdjęcia) i bardzo długie wartości przy 320 px → zawijanie bez poziomego scrolla (1.4.10 AA).
3. Zdjęcia nauczycieli / galerii / nagród: alt zależny od tego, czy obok jest tekst z tą samą informacją (1.1.1 A); wymiary zarezerwowane, `loading="lazy"` poza pierwszym ekranem.
4. Fokus pod przypiętym nagłówkiem (`fixed`, 80 px, [Header.jsx:58](../../../src/site/sections/layout/Header.jsx#L58)): w CSS nie ma `scroll-padding`, a precedens to `scroll-mt-20` na sekcji (2.4.11 AA) → sprawdzenie klawiaturą w karuzeli i po skoku do kotwicy.
5. Parzystość i liczba elementów (1, 2, 5 nauczycieli / prac): siatka bez osieroconej karty i bez pustych slajdów.

---

## Mapa sekcji ze szkicu

Szkic jest niepoprawnym kodem (top-level `return`, import `Award` z lucide, tagi małą literą `<opinion />`, `<documentation />`) — Task 1 zastępuje go całym plikiem.

| # | Szkic | Plik | Źródło | Uwagi |
|---|---|---|---|---|
| 0 | *(brak)* | `layout/PageBreadcrumb` | **reuse** | Konwencja każdej podstrony; dodajemy, hero bez `pt` ([RekrutacjaHero.jsx](../../../src/site/sections/hero/RekrutacjaHero.jsx)) |
| 1 | `Hero` | `hero/AboutHero.jsx` | **nowy** | Home `Hero` ma wpisane badge i zdjęcie, więc nie jest do użycia bez refaktoru; precedens: `CourseHero`, `RekrutacjaHero` (jeden hero na stronę). `h1` tylko tu |
| 2 | `SocialProof` | `proof/SocialProof.jsx` | **reuse** (`items`) — ✅ | Figma ma inne 4 fakty niż strona główna → `FACTS` w `About.jsx` |
| 3 | `HowLearn` | `content/HowLearn.jsx` | **nowy** — ✅ | Teaching approach: 3 × `CardFeature`, bez zdjęcia (nie `MediaSplit`) |
| 4 | `Award` | `content/Awards.jsx` | **nowy** — ✅ | Cienki wrapper na `MediaSplit` (jak `content/About.jsx`); nazwa w liczbie mnogiej, **nie** lucide `Award` |
| 5 | `Teachers` | `content/Teachers.jsx` | **nowy** | Z linku stopki „Kadra” (`Footer.jsx:42`). Nowa karta (np. `card-teacher.jsx`) tylko jeśli żadna `card-*` nie pasuje |
| 6 | `StartToGallery` | `content/Gallery.jsx` | **nowy** | Figma: „Section / Gallery” `8476:18466` (odrębna strona „Galeria” też istnieje, ale jest poza zakresem). Karuzela = istniejący `Carousel`, jeśli makieta ją pokazuje |
| 7 | `opinion` | `proof/Reviews.jsx` | **reuse** (`reviews`, `rating`, `reviewCount`) | Figma: „Carousel / Reviews — Opinie” `7410:79177`; sprawdzić, czy treść nagłówka różni się od strony głównej |
| 8 | `documentation` | `offer/` | **Funding overview — Dokumenty** `7017:95785` | Wariant sekcji „Funding overview”; porównać z `Dofinansowania.jsx` przed nowym plikiem |
| 9 | `LongCourses` | `content/LongCourses.jsx` | **reuse** (`title`, `description`, `className`) | Wzór użycia: `Rekrutacja.jsx` (`ANNUAL_COURSES`) |
| 10 | `ctaFinal` | `contact/CtaFinal.jsx` | **reuse** (`title`, `description`, `primary`, `secondary`) | Fix w szkicu: wielka litera |

`Contact` nie jest dodawany: ramka `Page / O nas` w Figmie kończy się CTA final i stopką.

---

### Task 0: Wejście z Figmy (bez kodu)

**Files:** brak.

- [x] **Step 1:** Link do hero dostarczony (węzeł `5764:34827`). **Do uzyskania:** linki do węzłów pozostałych sekcji (SocialProof, HowLearn, Awards, Teachers, StartToGallery, Reviews, documentation, LongCourses, CtaFinal); metadane węzła hero nie wskazują rodzica, więc listy sekcji strony nie da się odczytać z samego hero.
- [x] **Step 2:** Skill `figma:figma-design-to-code`, `create_session` (`c4f31f77-a821-4ac7-8fe1-e906c828ac36`), `get_design_context`, `get_metadata` wykonane dla hero. Dla każdego kolejnego węzła: ta sama sesja, `get_design_context` z `skillNames: figma-design-to-code`.
- [ ] **Step 3:** Zaktualizować tabelę: znaczenie `documentation` i `StartToGallery`, warianty `MediaSplit`, ewentualne nowe karty (→ potwierdzenie przed ruszaniem DS), obecność `Contact`.

### Task 1: Szkielet strony, routing i nawigacja

**Files:**
- Modify: `src/site/About.jsx` (cały plik)
- Modify: `src/App.jsx:1-29`
- Modify: `vercel.json`
- Modify: `src/site/sections/layout/Header.jsx:19`, `src/site/sections/layout/Footer.jsx:41`, `src/site/sections/content/About.jsx` (`cta.href`)

**Interfaces:**
- Produces: `export const ABOUT_PATH = '/o-szkole'` (nazwa slug to moja decyzja, spójna z etykietą „O nas” w menu); `export default function AboutPage()` (nazwa inna niż `About` z `content/About.jsx`, żeby w `App.jsx` nie było kolizji).
- Consumes: `PageBreadcrumb({ items: [{ label, href }] })`, istniejące sekcje.

- [ ] **Step 1: `src/site/About.jsx`** — `ABOUT_PATH`, `BREADCRUMB = [{ label: 'Strona główna', href: '/strona-glowna' }, { label: 'O szkole', href: ABOUT_PATH }]`, efekt `document.title = 'O szkole | Publishing School'` (2.4.2 A, wzór z `Rekrutacja.jsx`). Na tym etapie renderuje breadcrumb i sekcje reuse (2, 7, 9, 10) w kolejności ze szkicu, z treścią z propsów lub domyślną.
- [ ] **Step 2: `App.jsx`** — zastąpić zagnieżdżony ternary mapą `STATIC_PAGES = { [REKRUTACJA_PATH]: Rekrutacja, [ABOUT_PATH]: AboutPage }` z normalizacją ukośnika na końcu (kryterium KISS **flow**: druga strona statyczna to moment, w którym ternary przestaje się opłacać). Kolejność: kurs → strona statyczna → Home.
- [ ] **Step 3: `vercel.json`** — dodać `{ "source": "/o-szkole", "destination": "/index.html" }`.
- [x] **Step 4: linki** — CTA „Poznaj szkołę” w `content/About.jsx`, Header i Footer „O nas”: `href={ABOUT_PATH}`. Id `o-nas` na stronie głównej zostaje. „Kadra” i „Prace absolwentów” w stopce to osobne strony w Figmie (`Page / Kadra`, `Page / Galeria`), poza tym planem.
- [ ] **Step 5: weryfikacja** — `npm run lint` (0 błędów), `npm run build` (sukces); w przeglądarce `/o-szkole`: renderuje się, tytuł karty zmieniony, link „O nas” w Headerze i Footerze prowadzi na stronę.

### Task 2: `hero/AboutHero.jsx`

**Files:** Create: `src/site/sections/hero/AboutHero.jsx`; Modify: `src/site/About.jsx` (pozycja 1, nad `SocialProof`).

**Interfaces:** Produces: `export default function AboutHero()` (bez propsów — jedna strona, YAGNI/surface).

- [ ] **Step 1:** Odczytać wariant hero z Figmy (centered jak `RekrutacjaHero` albo split jak `Hero`); skopiować tylko strukturę, nie logikę.
- [ ] **Step 2:** Napisać plik: jedyny `h1` na stronie (`aria-labelledby` z `useId`), `hyphens-auto wrap-break-word` na `h1` (wzór `RekrutacjaHero`, 1.4.10 AA), bez `pt` (padding daje `PageBreadcrumb`). Zdjęcie dekoracyjne: `alt=""`, informacyjne: alt opisowy (1.1.1 A).
- [x] **Step 3a:** `npm run lint` (jedyne ostrzeżenie to dotychczasowe: nieużywany `Carusel.jsx`) i `npm run build` przechodzą.
- [x] **Step 3b:** zrzuty i pomiary w przeglądarce przy 1440 / 1024 / 768 / 320 px: h1 ma 3 wiersze (168 px) i punkty po 32 px jak w makiecie, brak poziomego scrolla (1.4.10), jedno `h1`, brak duplikatów `id`. Zdjęcie w makiecie jest rozciągnięte pionowo o ok. 12% względem pliku (ułamek 218,69% wysokości); kod zachowuje proporcje (`object-cover`, `object-[50%_73%]`), więc kadr jest zbliżony, nie identyczny. Przy 1024 px nagłówek ma 5 wierszy (kolumna 297 px przez `lg:pr-20`, ten sam wzór co w `CourseHero`).

### Tasks 3–7: nowe sekcje (jedna na task, ten sam szablon)

Kolejność: **HowLearn → Awards → Teachers → StartToGallery → documentation** (w kolejności strony, każda niezależna od poprzedniej).

**Files (na task):** Create: `src/site/sections/<folder>/<Nazwa>.jsx`; Modify: `src/site/About.jsx` (jedna linia w miejscu ze szkicu).

**Interfaces:** Produces: `export default function <Nazwa>({ <dane> = DEFAULT })`; dane (`const ITEMS = [...]`) na górze pliku, propsy tylko dla tego, co strona faktycznie podaje (KISS **surface**). Consumes: wyłącznie istniejące `components/ui/*`.

- [ ] **Step 1 (dry, przed pisaniem):** `grep -rn "card-\|MediaSplit\|Carousel" src/components src/site/sections` i wskazać, co pasuje. Nowy plik karty tylko wtedy, gdy żaden istniejący nie pokrywa układu z Figmy; wariant istniejącej karty = decyzja użytkownika.
- [ ] **Step 2:** Pobrać węzeł z Figmy (Task 0), napisać plik: JSDoc `Figma: <nazwa węzła>`, `<section aria-labelledby>`, `h2`, listy jako `ul/li` (1.3.1 A), karty z nagłówkiem `h3`.
- [ ] **Step 3 (WCAG, per sekcja):**
  - obrazy: alt = pusty, gdy obok jest ta sama informacja tekstem (np. imię przy zdjęciu nauczyciela), inaczej opisowy (1.1.1 A);
  - sekcja z kotwicą (`id="kadra"`, itp.): `scroll-mt-20` (2.4.11 AA);
  - karuzela: tylko istniejący `Carousel` z przyciskami „Poprzedni/Następny” (2.1.1 A, 2.5.7 AA), bez autoplay (2.2.2 A);
  - kontrolki ≥ 24×24 px (2.5.8 AA), kontrast z tokenów DS (1.4.3, 1.4.11 AA), tekst na zdjęciu tylko na pełnym podkładzie.
- [ ] **Step 4:** `npm run lint && npm run build`; zrzut 320 / 768 / 1280 px vs Figma; Tab przez sekcję — widoczny fokus (2.4.7 AA), kolejność zgodna z wizualną (2.4.3 A).

Wskazówki per sekcja:

- **HowLearn** (`content/`): wrapper `MediaSplit` z propsami `image`, `title`, `description`, `items` albo `cards` — jak `CourseLearn.jsx`. Obraz do `src/assets/o-szkole/`.
- **Awards** (`proof/`): sprawdzić `CardStat`; fakty (nazwa nagrody, lata) wyłącznie z copy-decku. Spójnie z kartą „Orły Edukacji” w `SocialProof` — nie dublować tej samej informacji bez potrzeby.
- **Teachers** (`content/`): `id="kadra"`; imiona i tytuły tylko z dostarczonej treści.
- **StartToGallery** (`content/`): siatka lub `Carousel` wg Figmy; bez lightboxa i filtrów (yagni).
- **documentation**: struktura po potwierdzeniu znaczenia (Task 0 Step 3).

### Task 8: Sekcje reuse z treścią „O nas”

**Files:** Modify: `src/site/About.jsx`.

- [ ] **Step 1:** Stałe na górze pliku jak w `Rekrutacja.jsx`: `ANNUAL_COURSES` (`title`, `description`), `CTA` (`title`, `description`, `primary`, `secondary`) — treść z Figmy; reszta propsów = domyślne.
- [ ] **Step 2:** `LongCourses` z `className="lg:py-12"` tylko jeśli Figma ma 48 px nad sekcją (jak w Rekrutacji, bo sąsiad nie wymaga 96).
- [ ] **Step 3:** Sprawdzić, że `CtaFinal` ma niepuste `href` w obu przyciskach albo świadomie przycisk bez akcji (tak jak dziś w `DEFAULT_PRIMARY`); `href: '#'` zostawić z komentarzem „adres nieznany”.

### Task 9: Przegląd końcowy i zamknięcie

**Files:** brak zmian poza poprawkami z przeglądu.

- [ ] **Step 1: build** — `npm run lint` i `npm run build` bez błędów.
- [ ] **Step 2: kontrola w przeglądarce (Playwright MCP, `browser_evaluate`)** przy 320, 768 i 1280 px na `/o-szkole`:
  - jedno `h1`, brak przeskoku poziomu nagłówków;
  - `document.documentElement.scrollWidth <= window.innerWidth` (brak poziomego scrolla, 1.4.10 AA);
  - każde `img` ma atrybut `alt`; brak duplikatów `id`;
  - każdy `a`/`button` ma nazwę dostępną i rozmiar ≥ 24 px (albo wyjątek odstępu) (2.4.4 A, 4.1.2 A, 2.5.8 AA);
  - przejście Tab od początku do końca strony: fokus widoczny i nigdy w całości pod nagłówkiem (2.4.7, 2.4.11 AA); w karuzeli dojście do przycisków i brak pułapki (2.1.2 A).
- [ ] **Step 3: produkcja** — po deployu podglądu: `/o-szkole` i `/o-szkole/` otwierane bezpośrednio (nie z kliknięcia), odświeżenie strony.
- [ ] **Step 4 (opcjonalnie, na prośbę):** niezależny przegląd readonly według presetów `wcag-2.2`, `kiss`, `structure`, `solid` (raport w formacie z ich SKILL.md; zakres: `src/site/About.jsx` + nowe pliki sekcji).
- [ ] **Step 5: commit** — tylko na prośbę użytkownika, jeden commit na `main` (push = deploy).

---

## Self-review

- **Pokrycie szkicu:** 10 sekcji ze szkicu + okruszki mają task (1–2, 3–8); poza szkicem tylko `PageBreadcrumb` (konwencja) i flaga `Contact`.
- **Spójność nazw:** `ABOUT_PATH`, `AboutPage`, `AboutHero`, `Awards`, `HowLearn`, `Teachers`, `StartToGallery` użyte jednakowo we wszystkich taskach; `documentation` i `StartToGallery` mają nazwy pliku do ustalenia po Figmie (Task 0).
- **Proporcje:** plan nie zawiera kodu sekcji, bo bez makiety byłby zgadywaniem; ciała komponentów powstaną z Figmy.
- **Otwarte, wymagają użytkownika:** (1) link do Figmy, (2) znaczenie `documentation`, (3) czy dodać `Contact`, (4) zgoda na ewentualny nowy wariant karty.
