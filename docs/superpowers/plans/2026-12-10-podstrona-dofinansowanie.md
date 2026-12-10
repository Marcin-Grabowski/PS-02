# Podstrona „Dofinansowanie” — plan wdrożenia sekcji

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Użytkownik dokłada sekcje po jednej: rób tylko task tej sekcji, o którą prosi. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Podstrona `/dofinansowanie` z sekcjami w kolejności z Figmy, wdrażanymi po jednej, zaczynając od hero.

**Architecture:** Strona to lista nazwanych sekcji z treścią w stałych (jak `Rekrutacja.jsx`). Prawie wszystko już istnieje: sekcje wspólne dostają opcjonalne propsy z obecnymi wartościami jako domyślnymi, więc inne podstrony się nie zmieniają.

**Tech Stack:** React 19, Vite 8, Tailwind 4, `@base-ui/react`. Bez nowych zależności.

**Spec:** Figma `PS-Hi-Fi` (`KEeYXa2v9EHcMh95C4xxpc`), ramka `Page / Dofinansowanie / Desktop 1440` (`3873:19478`).

## Status (2026-12-10)

- **Task 1 (hero i podstrona), Task 2 (ścieżki finansowania), Task 3 (kroki), Task 4 (szkoła w rejestrach), Task 5 (CTA), Task 6 (FAQ) i Task 7 (kontakt): zrobione**, bez commita. Lint i build przechodzą; w przeglądarce sprawdzone 1440 / 768 / 320 px, zakładki z klawiatury i `/rekrutacja` bez zmian. Zakładki finansowania są w `offer/SciezkiFinansowania.jsx` (nie w `Dofinansowanie.jsx`).
- **Decyzje użytkownika:** sekcje 4 i 7 wchodzą; teksty z użyciem skilli UX i SEO; „Certyfikat z hologramem”; zdjęcie sali nie powtarza się, treść dostosowuje wdrażający.
- **Źródło tekstów, gdy Figma ma tekst zastępczy:** `PS-redesign/repository/docs/strategy/copy-deck.md`, „Dofinansowanie” (przy różnicy wygrywa Figma). Stąd lead w hero i title karty.
- **Do taska 6:** copy-deck ma odpowiedzi 1–4 i uwagę, że dopisek „O przyznaniu dofinansowania decyduje urząd pracy” (nadal w Figmie) jest nieścisły dla pożyczki i sponsora.
- **Poza zakresem, do decyzji:** brak mechanizmu meta description (copy-deck ma tekst); `Badge ghost` robi wersaliki, a Figma ma zwykłe litery; `images/people-team-color-swatches.png` (strona główna) ma znak wodny „Unsplash+”.

## Mapa sekcji (kolejność z Figmy)

| # | Figma (węzeł) | Task | Kod | Werdykt |
|---|---|---|---|---|
| 1 | Section / Hero (`8979:250262`) | 1 | `hero/CenteredHero.jsx` | nowy cienki wrapper + 1 prop |
| 2 | Funding paths, czyli „zapisy” (`7655:43720`) | 2 | `offer/MetodyZapisu.jsx` + `ui/enrollment-panel.jsx` | propsy, `steps` opcjonalne |
| 3 | Funding steps (`8476:16173`) | 3 | `offer/KrokiDofinansowanie.jsx` | propsy `title`, `description` |
| 4 | School introduction (`6517:72345`) ⚠ | 4 | `content/MediaSplit.jsx` | nowy wrapper |
| 5 | CTA final (`5242:121830`) | 5 | `contact/CtaFinal.jsx` | bez zmian, tylko treść |
| 6 | Text + accordion, czyli FAQ (`6673:96174`) | 6 | `content/Faq.jsx` | propsy `cta`, `note` |
| 7 | Contact (`7655:44501`) ⚠ | 7 | `contact/Contact.jsx` | `<Contact showCall />` |

⚠ Nie było go na pierwszej liście użytkownika (hero, zapisy, kroki, FAQ, CTA); potwierdzone 2026-12-10, wchodzi.

## Presety (z `PS-home-01/docs/cursor-agent-presets`)

| Preset | Ustawienie | Co to znaczy tutaj |
|---|---|---|
| wcag-2.2 | 2.2, poziom AA | kryteria podane przy taskach; wynik to dowody, nie deklaracja zgodności |
| kiss | pragmatic, 6 wymiarów | nic „na zapas”; nowy plik tylko, gdy istniejący nie pokrywa układu |
| structure | pragmatic, slap + dry | strona = lista sekcji; układ „zapisów” używany drugi raz, a nie kopiowany |
| solid | pragmatic, S O L I D | sekcja ma jedną odpowiedzialność, treść wchodzi propsami (D), rozszerzenie = prop z domyślną wartością (O) |

## Global Constraints

- Design System, tokeny, typografia i warianty komponentów są nietykalne.
- Wszystko po polsku; nazwa z Figmy w komentarzu JSDoc `Figma: …`.
- Treść z Figmy; gdzie Figma ma tekst zastępczy, z copy-decku (patrz Status) albo już istniejąca na stronie. Brak treści = tekst roboczy z komentarzem „do zatwierdzenia”. Numery rejestrów, kwoty i warunki finansowania potwierdza szkoła, nie kod.
- Teksty podane w taskach 2–6 są przepisane z pomniejszonego zrzutu strony: przed wklejeniem porównaj je z `get_design_context` węzła.
- Użytkownik edytuje pliki na żywo: przed każdą edycją czytaj plik od nowa.
- Bez commitów w trakcie. Commit = push na `main` = deploy, tylko na prośbę.
- **`CenteredHero.jsx`, `AppLogoGrid.jsx`, `RekrutacjaHeroShadcn.jsx` i `assets/apps/` nie są jeszcze w repo**, a 7 plików ma niezacommitowane zmiany spoza tej podstrony (w tym `Footer.jsx`, który buduje się tylko razem z `routes.js`). Commit tej podstrony musi je objąć, inaczej build na Vercelu się nie uda.
- Z Figmy pobieraj tylko sekcję z bieżącego tasku (`figma:figma-design-to-code`, potem `get_design_context`).

## Review Focus

1. Wejście wprost na `/dofinansowanie` i `/dofinansowanie/` na produkcji: dev serwuje każdą ścieżkę, więc brak rewrite widać dopiero na Vercelu (Task 1 i 8).
2. 320 px: „Dofinansowanie” w h1, 6 zakładek i `pozyczkinaksztalcenie.pl` mają się łamać bez poziomego scrolla (Task 1 i 2).
3. Rozszerzenie wspólnego komponentu nie zmienia Rekrutacji, Kursów krótkich ani stron kursów (porównanie przed i po w taskach 1, 2, 3, 6).
4. Zakładka bez listy kroków nie zostawia pustego `<ul>` (Task 2).
5. Zakładki z klawiatury: strzałki, Enter, widoczny fokus na gradiencie (Task 2).

---

### Task 1: Hero i sama podstrona

**Files:**
- Create: `src/site/sections/hero/DofinansowanieHero.jsx`, `src/site/Dofinansowanie.jsx`
- Modify: `src/site/sections/hero/CenteredHero.jsx`, `src/site/routes.js`, `src/App.jsx` (`STATIC_PAGES`), `vercel.json`

**Interfaces:**
- Produces: `export const DOFINANSOWANIE_PATH = '/dofinansowanie'`; `export default function Dofinansowanie()`; `DofinansowanieHero({ breadcrumb })`; w `CenteredHero` nowy prop `contentClassName`.

- [x] **Step 1: `CenteredHero`** (solid **O**, kiss **surface**: jeden prop z domyślnym zachowaniem) — dodać `contentClassName` do bloku z plakietką i tekstem: `cn('… text-center lg:pt-6', contentClassName)`. Powód: w tej instancji plakietka jest 56 px pod okruszkami (y = 176), a w Rekrutacji 80 px (y = 200).
- [x] **Step 2: `DofinansowanieHero.jsx`** (structure **dry**: układ z `CenteredHero`) — wrapper jak `CourseListHero`, z propsami:
  - `id="dofinansowanie-hero-title"`, `breadcrumb={breadcrumb}`, `contentClassName="lg:pt-0"`
  - `title={<>Dofinansowanie <br />kursów grafiki</>}` (bez `<br />` tytuł mieści się w jednym wierszu 842 px)
  - `lead`: „Kurs grafiki może opłacić urząd pracy, pracodawca z KFS, sponsor albo nieoprocentowana pożyczka. Sprawdź swoją ścieżkę i to, co przygotuje szkoła.” (Figma ma tu tylko „lead”; zdanie z copy-decku, Meta).
  - `proof`: `<p className="text-center text-body-md text-muted-foreground">Placówka kształcenia ustawicznego w rejestrach państwowych</p>` (bez `nowrap` z Figmy)
  - `certificateLabel="Certyfikat z hologramem"`
- [x] **Step 3: strona i routing** — `Dofinansowanie.jsx`: `usePageTitle('Dofinansowanie kursu grafiki: urząd pracy, KFS | Publishing School')` (copy-deck, Meta), okruszki `Strona główna` (`HOME_PATH`) → `Dofinansowanie`; wpis w `routes.js`, `STATIC_PAGES` i `vercel.json`.
- [x] **Step 4:** `npm run lint && npm run build` — bez błędów i nowych ostrzeżeń.
- [x] **Step 5: przeglądarka** (`npm run dev`, Playwright):
  - 1440 × 900: okruszki y = 96, plakietka y = 176, h1 w 2 wierszach, zdanie o rejestrach 96 px pod leadem;
  - 768 i 320: `document.documentElement.scrollWidth <= window.innerWidth` (1.4.10 AA);
  - jedno `h1`, tytuł karty ustawiony (2.4.2 A), okruszki dostępne z klawiatury z widocznym fokusem (2.4.7 AA);
  - `/rekrutacja` przy 1440: plakietka nadal na y = 200.

### Task 2: Ścieżki finansowania („zapisy”)

**Files:** Modify: `src/site/sections/offer/MetodyZapisu.jsx`, `src/components/ui/enrollment-panel.jsx`, `src/site/Dofinansowanie.jsx`; Create: zdjęcia w `src/assets/dofinansowanie/`

**Interfaces:**
- Produces: `MetodyZapisu({ badge, title, description, paths, tabsLabel })`, domyślne = obecna treść; w `EnrollmentPanel` `steps` opcjonalne.

- [x] **Step 1:** `EnrollmentPanel`: `<ul>` tylko, gdy są `steps`; dopisać to w JSDoc.
- [x] **Step 2:** `MetodyZapisu` (structure **dry**: ten sam układ drugi raz, więc bez nowego pliku; solid **O**): wyciągnąć obecną treść do wartości domyślnych i przekazać `tabsLabel` do panelu. Układ bez zmian (obie sekcje mają w Figmie 936 px).
- [x] **Step 3:** treść w `offer/SciezkiFinansowania.jsx`: `badge` „Ścieżki finansowania”, `title` „Skąd wziąć pieniądze na kurs?”, `description` „Wybierz sytuację, która Cię opisuje. Przy każdej ścieżce piszemy, od czego zacząć i co przygotuje szkoła.”, `tabsLabel` „Ścieżka finansowania”, `paths` o `value`: `urzad`, `kfs`, `pozyczka`, `pracodawca`, `koszty-firmy`, `sponsor`.
  - Tytuły i opisy: warianty komponentu `Funding / Paths panel` (`7655:41354`).
  - Ukryte w sekcji ramki `panel / *` (plakietka, przycisk, dopisek, h3) to starszy układ: nie wdrażać.
  - `pozyczkinaksztalcenie.pl` jako `ContactLink inverse` (jak e-mail w `MetodyZapisu`).
- [x] **Step 4: zdjęcia** — `urzad`: z instancji w sekcji (kalkulator), pozostałe zakładki: po jednym innym zdjęciu z podstron (do podmiany na docelowe). Wszystkie 6 obejrzane w pełnej rozdzielczości, bez znaku wodnego.
- [x] **Step 5:** lint i build; przeglądarka: 6 zakładek zawija się przy 320 px (1.4.10), strzałki i Enter przełączają (2.1.1 A), `tablist` ma nazwę (4.1.2 A), fokus widoczny (2.4.7 AA), tekst na gradiencie ≥ 4,5:1 (1.4.3 AA), w DOM brak pustych `ul`; zakładki na `/rekrutacja` bez zmian.

### Task 3: Kroki dofinansowania

**Files:** Modify: `src/site/sections/offer/KrokiDofinansowanie.jsx`, `src/site/Dofinansowanie.jsx`

**Interfaces:** Produces: `KrokiDofinansowanie({ title, description })`, domyślne = obecne teksty.

- [x] **Step 1** (structure **dry**, solid **O**)**:** dodać dwa propsy; karty `STEPS` są w Figmie takie same, zostają.
- [x] **Step 2:** na stronie: `title="Jak uzyskać dofinansowanie w 4 krokach?"`, `description="Kurs może sfinansować urząd pracy albo pracodawca z KFS."`
- [x] **Step 3:** lint i build; porównanie z Figmą przy 1440, brak scrolla przy 320 (1.4.10), na `/rekrutacja` bez zmian.

### Task 4: Szkoła w rejestrach

**Files:** Create: `src/site/sections/content/SchoolRegisters.jsx`; Modify: `src/site/Dofinansowanie.jsx`. Zdjęcie tymczasowe: `assets/rekrutacja/people-classroom-lecture.jpg` (to z Figmy ma znak wodny).

**Interfaces:** Consumes: `MediaSplit`, `ABOUT_PATH`. Produces: `SchoolRegisters()`.

- [x] **Step 1:** wrapper jak `SchoolIntro`; teksty z `get_design_context` węzła `6517:72345`, `cta` „Poznaj szkołę” → `ABOUT_PATH`. Plakietka w Figmie to „Default” (tekst zastępczy), więc „Publishing School”. Zdjęcie: tymczasowo sala wykładowa z repo.
- [x] **Step 2:** lint i build; zdjęcie ozdobne `imageAlt` puste (1.1.1 A), brak scrolla przy 320.

### Task 5: CTA final

**Files:** Modify: `src/site/Dofinansowanie.jsx`

- [x] **Step 1:** stała `CTA` jak w `Rekrutacja.jsx`: `title` „Nie wiesz, które dofinansowanie wybrać?”, `description` „Zadzwoń albo napisz. Telefon odbieramy codziennie od 9:00 do 20:00.”, `primary` „Zadaj pytanie” → `#kontakt`, `secondary` „Zobacz kursy” → `/#kursy-roczne` (jak „Kursy” w nagłówku). Telefony dokłada komponent.
- [x] **Step 2:** lint i build; porównanie z Figmą przy 1440 i 320. `#kontakt` zadziała po tasku 7.

### Task 6: FAQ

**Files:** Modify: `src/site/sections/content/Faq.jsx`, `src/site/Dofinansowanie.jsx`

**Interfaces:** Produces: w `Faq` opcjonalne `cta: { label, href }` i `note: string` pod leadem; bez nich render jak dziś.

- [x] **Step 1** (solid **O**, kiss **surface**)**:** `cta` jako `buttonVariants({ variant: 'outline' })`, `note` w stylu caption (`text-xs`), oba w lewej kolumnie, jak w węźle `6673:96174`. `note` ma osobny prop, bo w Figmie stoi pod przyciskiem (w Rekrutacji takie zdanie jest częścią `description`). `Rekrutacja.jsx` i `CourseFaq.jsx` nie podają nowych propsów.
- [x] **Step 2:** stała `FAQ` w `Dofinansowanie.jsx`: tytuł, lead, dopisek i odpowiedź 1 z Figmy, `cta` „Zadaj pytanie” → `#kontakt`; odpowiedzi 2–4 z copy-decku (3 bez numeru wpisu do RIS, 4 bez znacznika `[NEED]`).
- [x] **Step 3:** lint i build; akordeon z klawiatury (2.1.1 A, 4.1.2 A); FAQ na `/rekrutacja` i stronie kursu bez zmian.

### Task 7: Kontakt

**Files:** Modify: `src/site/Dofinansowanie.jsx`

- [x] **Step 1:** `<Contact showCall />` jako ostatnia sekcja (kolejność CTA → FAQ → Kontakt jak w Rekrutacji, 3.2.6 A).
- [x] **Step 2:** lint i build; „Zadaj pytanie” z CTA i FAQ przewija do formularza, a nagłówek nie chowa się pod menu (2.4.11 AA).

### Task 8: Linki i zamknięcie (gdy strona jest kompletna)

**Files:** Modify: `src/site/sections/layout/Footer.jsx:35`, `src/site/sections/offer/FundingOptions.jsx` (`DEFAULT_CTA`), `src/site/sections/offer/CoursePricing.jsx` (`funding`, ok. linii 57)

- [ ] **Step 1:** trzem linkom dać `DOFINANSOWANIE_PATH` (dziś: kotwica na stronie głównej i dwa wyłączone przyciski); poprawić komentarze „strona jeszcze nie istnieje”. Linki włączamy na końcu, żeby deploy nie prowadził na niepełną stronę. Stopka już prowadzi na podstronę (stan z 2026-12-10, zmiana niezacommitowana), więc zostały dwa przyciski.
- [ ] **Step 2:** lint i build; na całej stronie przy 320 / 768 / 1440: jedno `h1`, brak zdublowanych `id`, każde `img` z `alt`, przejście Tab bez pułapki i bez fokusu schowanego pod nagłówkiem (2.1.2 A, 2.4.11 AA).
- [ ] **Step 3 (opcjonalnie, na prośbę):** przegląd readonly presetami `wcag-2.2`, `kiss`, `structure`, `solid` (raport w formacie z ich `SKILL.md`; zakres: `Dofinansowanie.jsx`, nowe i zmienione pliki).
- [ ] **Step 4:** commit i podgląd na Vercelu tylko na prośbę; po deployu otworzyć wprost `/dofinansowanie` i `/dofinansowanie/`.

## Otwarte, wymagają szkoły

1. Docelowe zdjęcia do 5 zakładek (dziś zdjęcia z innych podstron).
2. Czy wszystkie ścieżki finansowania dotyczą też kursów krótkich (copy-deck, „Do potwierdzenia”).
3. **RIS a BUR:** według [Zielonej Linii](https://zielonalinia.gov.pl/bur-zamiast-ris-przygotuj-instytucje-szkoleniowa-na-nadejscie-2026-roku/) (stan na 10.12.2025) od 2026 r. rolę RIS przejmuje BUR; obecny stan niesprawdzony. Czy szkoła jest w BUR? Zdania o RIS są w tej sekcji, w hero (`CenteredHero.jsx`), na stronie głównej, „O szkole” i w cenach kursów. Przed publikacją. W FAQ (odpowiedź 3) numer wpisu do RIS pominięty, a sekcja o szkole wyżej nadal go podaje: ujednolicić po odpowiedzi.
4. Zdjęcie sekcji „Szkoła w rejestrach”: w Figmie podgląd Unsplash+ ze znakiem wodnym; dziś zdjęcie sali z repo.
5. FAQ, odpowiedź 2 („Tak, na kurs roczny i krótki”): z copy-decku, który sam ma to w „Do potwierdzenia”.
6. FAQ, odpowiedź 4: czy szkoła trzyma miejsce do decyzji urzędu (`[NEED]` z copy-decku, nie ma go na stronie).
7. FAQ, dopisek z Figmy „O przyznaniu dofinansowania decyduje urząd pracy” kłóci się z odpowiedzią 1; copy-deck proponuje „Informacje ogólne, nie stanowią porady prawnej ani finansowej.”

## Poza stroną, do decyzji

- Linki z kotwicą z innych podstron (`/#kursy-roczne`: „Kursy” w nagłówku, „Zobacz kursy”) otwierają stronę główną na górze (sprawdzone na serwerze deweloperskim).
