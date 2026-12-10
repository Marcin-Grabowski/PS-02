# Podstrona „Dla firm” — plan wdrożenia sekcji

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Użytkownik dokłada sekcje po jednej: rób tylko task tej sekcji, o którą prosi. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Podstrona `/dla-firm` ze wszystkimi sekcjami z Figmy, zakończona działającym formularzem wyceny.

**Architecture:** `DlaFirm.jsx` to lista sekcji z treścią w stałych (jak `Dofinansowanie.jsx`). Istniejące sekcje i karty są używane ponownie; nowe są tylko: sekcja tematów, ogólna sekcja kroków (wyjęta z `KrokiDofinansowanie`) i lista wyboru na Base UI. Formularz dostaje konfigurację pól zamiast warunków w JSX.

**Tech Stack:** React 19, Vite 8, Tailwind 4, `@base-ui/react`. Bez nowych zależności.

**Spec:** Figma `PS-Hi-Fi` (`KEeYXa2v9EHcMh95C4xxpc`): desktop `6903:39539`, mobile `8250:17296`. Treść i decyzje: `PS-redesign/repository/docs/` (`architecture/for-business-content.md`, `strategy/copy-deck.md`, `decisions.md`). Przy różnicy wygrywa Figma, chyba że „Do decyzji” mówi inaczej.

## Status (2026-12-10)

- **Task 1 (hero i podstrona): zrobiony**, bez commita, rewrite na Vercelu niesprawdzony.
- **Task 2 (tematy szkoleń): zrobiony**, bez commita. Sprawdzony przy 1440 / 768 / 320.
- **Task 3, 5, 6 (dopasowanie, finansowanie, FAQ): zrobione**, bez commita. W Task 3 jest zdjęcie tymczasowe (`kursy-krotkie/workspace-tablet-drawing.png`), patrz „Do decyzji” 1.
- **Task 4, 7, 8 (kroki, konfiguracja formularza, zapytanie o wycenę): zrobione**, bez commita. Podstrona ma wszystkie sekcje z Figmy.
- **Zostało:** Task 9 (czeka na „tak”) i Task 10.
- Twoje późniejsze zmiany zostają: h1 bez słowa „graficzne”, aktywne linki „Dla firm” w nagłówku i stopce.
- Ukryte ramki w Figmie (`6903:39556`, `7151:60642`): nie wdrażać.

## Mapa sekcji

| # | Figma (węzeł desktop) | Task | Kod | Werdykt | Padding góra / dół (desktop) |
|---|---|---|---|---|---|
| 1 | Hero (`6903:39540`) | 1 | `hero/DlaFirmHero.jsx` | zrobione | — |
| 2 | Training topics (`8476:16325`) | 2 | `content/TrainingTopics.jsx` | nowa sekcja, karta `CardCourse` | 48 / 48 |
| 3 | Media split (`6903:39557`) | 3 | `content/MediaSplit.jsx` | bez zmian | 48 / 48 |
| 4 | Cooperation steps (`8476:17192`) | 4 | `offer/ProcessSteps.jsx` | wyjęte z `KrokiDofinansowanie` | 48 / 96 |
| 5 | Funding overview (`6903:39561`) | 5 | `offer/FundingOptions.jsx` | bez zmian | 96 / 96 |
| 6 | Text + accordion (`6903:39562`) | 6 | `content/Faq.jsx` | bez zmian | 96 / 48 |
| 7 | Contact (`6903:39564`) | 7, 8 | `contact/Contact.jsx`, `contact-form.jsx` | formularz `business` | 48 / 96 |
| — | Nagłówek i linki | 9, 10 | `Header.jsx`, `CtaFinal.jsx`, `CtaBanner.jsx` | po sekcji 7 | — |

Na mobile przyjmuję 48 px, jak w istniejących sekcjach.

## Presety (z `PS-home-01/docs/cursor-agent-presets`)

| Preset | Ustawienie | Jak go tu stosować |
|---|---|---|
| wcag-2.2 | 2.2 AA | każdy task kończy się sprawdzeniem w przeglądarce; wynik to dowód, nie deklaracja zgodności |
| kiss | pragmatic, 6 wymiarów | najpierw istniejący komponent; nowy plik tylko, gdy go brak |
| structure | pragmatic, slap + dry | jedna lista tematów dla kart i formularza; układ kroków w jednym miejscu |
| solid | pragmatic, S O L I D | układ oddzielony od treści (S); nowy typ formularza to nowe dane, nie nowe `if` (O); sekcje dostają treść propsami (D) |

## Global Constraints

- Design System, tokeny, typografia i warianty istniejących komponentów są nietykalne; dopasowania tylko przez `className` w miejscu użycia.
- Teksty po polsku, dokładnie jak w taskach. Komentarz JSDoc z `Figma: …` przy każdym nowym komponencie.
- Przed edycją czytaj plik od nowa (użytkownik edytuje na żywo).
- Bez commitów. Commit = push na `main` = deploy, tylko na prośbę; obejmie też niezacommitowane Dofinansowanie (wspólne pliki).
- Przed kodem sekcji pobierz `get_design_context` jej węzła. Nowe ikony mają ramkę 24 × 24.
- Każdy task: `npm run lint && npx vite build` bez błędów, potem Playwright na `http://localhost:5173/dla-firm` przy 1440, 768 i 320 px. Przy 320 px brak poziomego scrolla: `scrollWidth === clientWidth` na `document.documentElement` (z paskiem przewijania obie wartości są mniejsze niż 320).

## Review Focus

1. `lib/submit-form.js` to atrapa: zapytanie nigdzie nie trafia, a komunikat mówi o wysłanym e-mailu. Przed publikacją trzeba podłączyć wysyłkę.
2. Formularz `business` nie ma „Imię i nazwisko”: walidacja i podsumowanie błędów nie mogą go wymagać (Task 8).
3. Przebudowa formularza nie zmienia formularzy `general` i `course-annual` (Task 7).
4. 320 px: długie nagłówki, karty i lista wyboru bez poziomego scrolla (Task 2–8).
5. „Zamów wycenę” ląduje przy formularzu tej strony, także z menu mobilnego (Task 8, 9).

---

### Task 1: Hero i podstrona — zrobiony

Sprawdzone (przed Twoją zmianą h1): wysokość okna przy 1280 × 800 do 1920 × 1080 (przy 1024 × 768 i 1280 × 720 hero jest o 48–72 px wyższe), bez scrolla poziomego przy 768 / 390 / 320, skok do `/#kontakt` po poprawce w `App.jsx`.

### Task 2: Tematy szkoleń

**Files:**
- Create: `src/lib/training-topics.js`, `src/site/sections/content/TrainingTopics.jsx`, `src/assets/icons/{edit,photo-camera,alt-route}.svg`
- Modify: `src/site/DlaFirm.jsx`

**Interfaces:**
- Produces: `TRAINING_TOPICS: { title, description, icon, category }[]` w `lib/` (obok `contact.js`, bo użyje go też formularz, Task 8); `TrainingTopics()`.

| `title` | `category` | `icon` | `description` |
|---|---|---|---|
| Materiały marketingowe | `grafika-i-marketing` | `campaign` | Grafiki do social mediów, reklamy i prezentacje w Photoshopie, Illustratorze i Canvie. |
| Teksty i treści z AI | `grafika-i-marketing` | `edit` (nowa; `edit-line` to inny glif) | Posty, opisy produktów i teksty reklamowe pisane z pomocą narzędzi AI. |
| Wideo i animacja | `grafika-i-marketing` | `photo-camera` (nowa) | Montaż filmów i animacje do social mediów w Final Cut Pro i After Effects. |
| Przygotowanie do druku | `dtp-i-druk` | `menu-book` | Skład katalogów, ulotek i raportów w InDesignie oraz pliki gotowe dla drukarni. |
| Projektowanie stron | `web-i-ux` | `alt-route` (nowa) | Projekty stron w Figmie, podstawy UX oraz strony w Webflow i WordPressie. |
| Wizualizacje 3D | `grafika-3d` | `deployed-code` | Modele i wizualizacje produktów w Blenderze. |

- [x] **Step 1:** dane i 3 ikony z węzła `8476:16325`.
- [x] **Step 2:** `TrainingTopics`: nadtytuł `Badge variant="ghost" size="sm" color="important"` „Proponowane szkolenia”; h2 „Czego ma się nauczyć Twój zespół?” w `text-4xl font-semibold` (36/40, jak `CourseAudience`) z `hyphens-auto wrap-break-word`; lead „Wybierz obszar, w którym zespół potrzebuje wsparcia. Szczegółowy program ustalimy przy wycenie.”
- [x] **Step 3:** `ul` `grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3`; każda karta to `CardCourse` bez `href`, `badge` i meta, z `className="w-full hover:shadow-sm"` (karta nie jest linkiem, więc nie udaje klikalnej; decyzje 25.11 i 4.12).
- [x] **Step 4:** pod siatką link `buttonVariants({ variant: 'outline' })` z `max-sm:w-full`: „Zobacz pełną listę kursów” → `SHORT_COURSES_PATH`.
- [x] **Step 5 (przeglądarka):** 3 / 2 / 1 kolumny przy 1440 / 768 / 320; 6 × `h3` w `ul`, zero `a` w kartach (1.3.1 A); ikony `aria-hidden` (1.1.1 A) i 32 px, bo tak ma `CardCourse` (Figma: 24, patrz „Do decyzji” 6); przycisk 48 px z widocznym fokusem (2.4.7 AA).

### Task 3: Co dopasujemy

**Files:** Modify: `src/site/DlaFirm.jsx`; Create: zdjęcie w `src/assets/dla-firm/`.

**Warunek startu:** zdjęcie w Figmie (`media/team-color-wheel-desk`) ma znak wodny „Unsplash+”. Poproś o licencjonowany oryginał albo zamiennik; pliku z Figmy nie dodawaj do repo.

- [x] **Step 1:** `MediaSplit` bez zmian w komponencie: `badge="Dopasowanie"`, `title="Co dopasujemy do Twojego zespołu"`, `description="Program układamy pod zadania, które zespół wykonuje w firmie. Na zajęciach uczestnicy pracują na praktycznych zadaniach. Przed szkoleniem ustalamy:"`.
- [x] **Step 2:** `items`: „Zakres: jeden temat albo kilka połączonych, np. InDesign i przygotowanie do druku.” · „Poziom: od podstaw albo dla osób, które już pracują w programie.” · „Forma, termin i liczba godzin: online lub w Krakowie, w terminie ustalonym z firmą.”
- [x] **Step 3 (przeglądarka):** przy 1440 zdjęcie ma 468 px wysokości i leży po lewej; 3 punkty w `ul`; `alt=""`.

### Task 4: Kroki współpracy

**Files:**
- Create: `src/site/sections/offer/ProcessSteps.jsx`
- Modify: `src/site/sections/offer/KrokiDofinansowanie.jsx`, `src/site/sections/hero/DlaFirmHero.jsx`, `src/site/DlaFirm.jsx`

**Interfaces:**
- Produces: `ProcessSteps({ badge, title, description, steps, cta, className })`; `steps` to propsy `CardInfo` (`number` albo `icon`, `title`, `description`), `cta` to opcjonalne `{ label, href }`.
- `KrokiDofinansowanie({ title, description })` zachowuje sygnaturę, więc `Rekrutacja.jsx` i `Dofinansowanie.jsx` się nie zmieniają.
- `DlaFirmHero({ breadcrumb, quoteHref })`; w `DlaFirm.jsx` jedna stała `QUOTE_HREF = '/#kontakt'` dla hero i kroków.

- [x] **Step 1:** przed zmianą zapisz w scratchpadzie `innerText` i listy klas sekcji kroków z `/rekrutacja` i `/dofinansowanie`.
- [x] **Step 2:** przenieś układ do `ProcessSteps`: `useId` dla nagłówka, `key={step.title}` (kroki z ikoną nie mają `number`), padding bazowy `py-12`, kolumny z mapy `{ 3: 'lg:grid-cols-3', 4: 'sm:grid-cols-2 xl:grid-cols-4' }`, przycisk primary z `max-sm:w-full`.
- [x] **Step 3:** `KrokiDofinansowanie` zostaje samą treścią: `STEPS` i teksty domyślne, `badge="Dofinansowanie"`, `className="lg:pt-24"`.
- [x] **Step 4:** w `DlaFirm.jsx` `ProcessSteps` z `className="lg:pb-24"`, „Współpraca”, h2 „Od zapytania do szkolenia w trzech krokach”, lead „Sekretariat prowadzi Cię przez każdy etap, od wyceny po certyfikat.”, przycisk „Zamów wycenę” → `QUOTE_HREF`.

| `icon` | `title` | `description` |
|---|---|---|
| `rocket-launch` | 1. Zapytanie | Opisz temat, potrzeby zespołu i orientacyjną liczbę osób. Formularz zajmie ok. 2 minuty. |
| `deployed-code` | 2. Program i wycena | Proponujemy zakres, poziom, formę, termin i cenę. Wycena jest bezpłatna i niezobowiązująca. |
| `work` | 3. Realizacja szkolenia | Zespół ćwiczy na praktycznych zadaniach. Każdy uczestnik dostaje certyfikat. |

- [x] **Step 5 (przeglądarka):** `/dla-firm` przy 1440: 3 kolumny, padding 48 / 96, `ol` z 3 pozycjami (1.3.1 A). `/rekrutacja` i `/dofinansowanie`: tekst i klasy jak w Step 1, 4 kolumny przy 1440, padding 96 / 48.

### Task 5: Finansowanie

**Files:** Modify: `src/site/DlaFirm.jsx`

- [x] **Step 1:** `FundingOptions` bez zmian w komponencie: `badge="Finansowanie"`, `title="Jak można sfinansować szkolenie"`, `description="Dostępność wsparcia zależy od aktualnych naborów i decyzji instytucji. Dokumenty ze strony szkoły przygotujemy na zapytanie."`, `cta={{ label: 'Sprawdź możliwe dofinansowania', href: DOFINANSOWANIE_PATH }}`.

| `icon` | `title` | `description` |
|---|---|---|
| `account-balance` | Budżet firmy | Firma pokrywa całość kosztu albo część, a resztę uczestnicy. |
| `business-center` | Krajowy Fundusz Szkoleniowy | Pracodawca składa wniosek w naborze urzędu pracy właściwego dla firmy. |
| `savings` | Inne programy | Zapytaj w sekretariacie o aktualne nabory, z których można sfinansować szkolenie. |
| `handshake` | Pomoc szkoły | Przygotujemy ofertę z programem i kosztem szkolenia, potrzebną do wniosku. |

- [x] **Step 2 (przeglądarka):** 4 / 2 / 1 kolumny przy 1440 / 768 / 320; przycisk prowadzi na `/dofinansowanie`; fokus na ciemnym tle widoczny (2.4.7 AA).

### Task 6: FAQ

**Files:** Modify: `src/site/DlaFirm.jsx`

- [x] **Step 1:** `Faq` z `className="lg:pt-24"`, `title="Pytania przed zamówieniem szkolenia"`, `description="Koszt, program, organizacja i formalności."`. Odpowiedź 1 z Figmy; 2–4 z dokumentów (Figma ich nie udostępnia, bo są zwinięte; w komentarzu: do potwierdzenia przez szkołę). Odpowiedzi 3 i 4 wpisano do makiety z planu tekstów z 29.11. Odpowiedzi 2 tamten plan nie zmieniał, więc Figma ma pewnie własny tekst, który wygrywa: poproś użytkownika o wklejenie, a do tego czasu użyj poniższego.

| `question` | `answer` |
|---|---|
| Ile kosztuje szkolenie dla firmy? | Cenę ustalamy indywidualnie. Zależy od tematu, liczby godzin, liczby osób i formy zajęć. Wycena jest bezpłatna i niezobowiązująca. |
| Czy program musi być taki sam jak w katalogu? | Nie. Możesz wskazać tematy z katalogu albo opisać zadania zespołu. Program ustalimy pod potrzeby i poziom grupy. |
| Gdzie i kiedy odbywają się zajęcia? | Online albo w Krakowie, w terminie ustalonym z firmą. |
| Jakie dokumenty dostanie firma i uczestnicy? | Każdy uczestnik dostaje certyfikat z hologramem szkoły. Firma dostaje fakturę. |

- [x] **Step 2 (przeglądarka):** otwarte pierwsze pytanie; Tab i Enter otwierają drugie (2.1.1 A); fokus widoczny (2.4.7 AA).

### Task 7: Formularz z konfiguracją pól (bez zmiany działania)

**Files:**
- Create: `src/components/contact-form-config.jsx` (co pytamy i kiedy to jest poprawne)
- Modify: `src/components/contact-form.jsx` (jak formularz wygląda i działa)

**Interfaces:**
- Produces: `COPY`, `INITIAL_VALUES`, `fieldProps(name, copy)`, `validate(values, copy): Record<string, string>`.
- `FIELDS[name] = { props, check? }` (`props` zawiera też `control`, np. `Textarea`), `check(value, props, copy): string | null`; `value` po `trim()`.
- `fieldProps(name, copy) = { ...FIELDS[name].props, ...copy[name] }` (istniejące klucze `copy.phone` i `copy.message` działają bez zmian).
- Każdy `COPY[type]` ma `fields: string[]` (kolejność na ekranie); `general` i `course-annual`: `['name', 'company', 'email', 'phone', 'message']`, `messageMissing: 'Napisz, w czym możemy pomóc.'` tam, gdzie wiadomość jest wymagana.

- [x] **Step 1:** przed zmianą zapisz dla `/` i `/kursy-roczne/grafika-3d`: etykiety, `type`, `autocomplete`, `required` pól oraz teksty błędów i podsumowania po pustym wysłaniu.
- [x] **Step 2:** przenieś `COPY`, wzorce i walidację do konfiguracji; `validate` iteruje po `copy.fields`, na końcu sprawdza zgodę.
- [x] **Step 3:** JSX renderuje `copy.fields.map(...)` zamiast pięciu wypisanych pól; `TextField` → `FormField`; pole „Kurs” (`hasCourse`) zostaje bez zmian.
- [x] **Step 4:** podsumowanie bierze nazwy z `label` bez „ (opcjonalnie)” (consent → „Zgoda”), `SUMMARY_LABELS` znika. `onSubmit` dostaje tylko `copy.fields` i `consent` (czyli to samo co dziś).
- [x] **Step 5 (przeglądarka):** wynik jak w Step 1 na obu stronach; `/rekrutacja`, `/dofinansowanie`, `/kursy-krotkie` bez błędów w konsoli.

### Task 8: Zapytanie o wycenę

**Files:**
- Create: `src/components/ui/select.jsx`
- Modify: `contact-form-config.jsx`, `src/site/sections/contact/Contact.jsx`, `src/site/DlaFirm.jsx`

**Interfaces:**
- Consumes: `TRAINING_TOPICS` (Task 2), `fields` i `check` (Task 7), `QUOTE_HREF` (Task 4).
- Produces: `Select({ options, placeholder, value, onChange, ...triggerProps })`, jedyny eksport; `onChange` dostaje `{ target: { value } }`, więc `FormField` traktuje go jak `Input` (solid **L**). `ContactForm type="business"`; `Contact({ badge, title, description, formType = 'general', showRating, showCall, showNote = false })`, domyślne teksty = obecne.

- [x] **Step 1:** `Select` na `@base-ui/react/select`, według węzłów `Select` (`6274:42782`) i `Select / Item`; ikony przez `Icon` (`keyboard-arrow-down`, `check-20`), jak w `checkbox.jsx`. Nie przez `npx shadcn add`, bo dołożyłby `lucide-react`. `id` i `aria-*` trafiają na trigger; pusta wartość `''` → `null`, żeby pokazał się `placeholder`.
- [x] **Step 2:** pola `business` w kolejności `['topic', 'message', 'participants', 'company', 'email', 'phone']`:

| pole | etykieta i podpowiedź | błąd |
|---|---|---|
| `topic` | „Temat szkolenia”, „Wybierz temat”, wymagane; opcje: 6 tytułów z `TRAINING_TOPICS` i „Inny” | Wybierz temat szkolenia. |
| `message` | „Potrzeby zespołu”, „np. skład katalogów w InDesignie albo grafiki do kampanii”, wymagane | Opisz krótko, czego ma się nauczyć zespół. (`messageMissing`) |
| `participants` | „Orientacyjna liczba osób (opcjonalnie)”, „np. 8”, `inputMode="numeric"`; poprawne: puste albo liczba od 1 | Wpisz liczbę, np. 8. |
| `company` | jak dziś | — |
| `email` | jak dziś, `placeholder` „np. anna@firma.pl” | jak dziś |
| `phone` | „Telefon (opcjonalnie)”, „Podaj, jeśli wolisz rozmowę telefoniczną.” | jak dziś |

- [x] **Step 3:** teksty `business`: tytuł „Zamów wycenę szkolenia dla zespołu”; lead „Opisz krótko, czego ma się nauczyć zespół. Na tej podstawie ustalimy szczegóły potrzebne do przygotowania programu i wyceny.”; przycisk „Wyślij zapytanie o wycenę”; notka „Zapytanie nie zobowiązuje do zamówienia szkolenia.”; `consentPurpose` „przygotowania wyceny szkolenia”; `consentMissing` „Zaznacz zgodę. Bez niej nie możemy przygotować wyceny.”; sukces „Dziękujemy za zapytanie” / „Potwierdzenie wysłaliśmy na Twój e-mail. Skontaktujemy się w sprawie potrzeb zespołu i szczegółów szkolenia.”
- [x] **Step 4:** w `DlaFirm.jsx`: `Contact badge="Wycena" title="Zamów wycenę szkolenia dla zespołu" description={lead z Step 3} formType="business" showCall showNote`; `QUOTE_HREF = '#kontakt'`.
- [x] **Step 5 (przeglądarka):** puste wysłanie → „Popraw pola, żeby wysłać formularz: Temat szkolenia, Potrzeby zespołu, E-mail, Zgoda.” z fokusem na podsumowaniu (3.3.1 A, 3.3.3 AA); `participants` = „abc” → błąd, telefon = „123” → błąd; poprawne dane → „Wysyłanie…” → „Dziękujemy za zapytanie”.
- [x] **Step 6 (przeglądarka):** każde pole ma etykietę (3.3.2 A); `email`, `phone`, `company` mają `autocomplete` (1.3.5 AA); lista wyboru ma nazwę z etykiety (4.1.2 A), otwiera się i zamyka z klawiatury, a przy 320 mieści się na ekranie; wszystko z klawiatury (2.1.1 A); „Zamów wycenę” z hero i kroków → `#kontakt` 80 px od góry; przy 320 bez scrolla; `/`, `/rekrutacja`, kurs: formularze jak przed zmianą.

### Task 9: „Zamów wycenę” w nagłówku (czeka na „tak”)

**Files:** Modify: `src/App.jsx`, `src/site/sections/layout/Header.jsx`

**Interfaces:** `Header({ cta = { label: 'Zapytaj o kurs', href: '/#kontakt' } })`; w `App.jsx` `HEADER_CTA = { [DLA_FIRM_PATH]: { label: 'Zamów wycenę', href: '#kontakt' } }`.

- [ ] **Step 1:** oba przyciski w `Header` (pasek i menu mobilne) biorą `cta`.
- [ ] **Step 2 (przeglądarka):** na `/dla-firm` i `/dla-firm/` „Zamów wycenę” → `#kontakt`; z menu mobilnego przy 390 menu się zamyka, a formularz jest 80 px od góry; na `/` bez zmian.

### Task 10: Pozostałe linki

**Files:** Modify: `CtaFinal.jsx`, `CtaBanner.jsx`, `Header.jsx` (komentarz)

- [ ] **Step 1:** `href: DLA_FIRM_PATH` w `DEFAULT_SECONDARY` i `DEFAULT_ACTION`; popraw komentarze mówiące, że strony „Dla firm” nie ma.
- [ ] **Step 2 (przeglądarka):** przyciski „Oferta dla firm” na `/` i `/kursy-krotkie` prowadzą na `/dla-firm`.

## Do decyzji (obok to, co plan przyjmuje)

1. **Zdjęcie w sekcji 3** (przed publikacją): teraz jest tymczasowe z kursów krótkich. Docelowe: oryginał bez znaku wodnego albo zamiennik, import w `DlaFirm.jsx`.
2. **Nagłówek strony:** decyzja O7 z PS-redesign mówi „Zamów wycenę”, Figma „Zapytaj o kurs” → Task 9 czeka na „tak”.
3. **Nadtytuł sekcji 3:** przyjęte „Dopasowanie” (dokument treści); Figma desktop ma zastępcze „Default”, mobile „Jak uczymy”.
4. **Przycisk w finansowaniu:** przyjęty (jest w mobile i w dokumencie treści); Figma desktop go nie ma.
5. **Ocena Google nad formularzem:** przyjęta jak w Figmie; decyzja z 25.11 mówi, że na tej stronie ocen Google nie ma.
6. **Różnice, w których zostaje kod:** ikony tematów w kolorach kategorii (Figma: wszystkie granatowe), tytuły kart tematów semibold (Figma: regular), nadtytuły wersalikami, ikony na kartach tematów 32 px (Figma: 24; mogę dodać `iconSize` do `CardCourse`, jak ma `CardStat`), etykieta „Temat szkolenia” 12 px (Figma: 14), lista wyboru wysoka jak pole tekstowe (Figma desktop: niższa), na mobile nagłówki wyśrodkowane (Figma: do lewej), h1 48 px (Figma mobile: 36) i okruszki.
7. **Wysyłka formularza** (przed publikacją): podaj adres lub usługę, która ma przyjmować zapytania. Plan zostawia atrapę z `lib/submit-form.js`.
8. **Lista „Temat szkolenia”:** przyjęta na Base UI (jak pozostałe kontrolki i `Select` z Figmy). Prostsza opcja to natywny `<select>`: mniej kodu i systemowa lista na telefonie, ale otwarta lista nie wygląda jak w Figmie.
9. **Odpowiedź FAQ 2:** wklej tekst z makiety (Task 6).

## Poza zakresem

- Znak wodny „Unsplash+” w zakomitowanych zdjęciach: `images/people-team-color-swatches.png` (strona główna), `o-szkole/students-group-laptop.jpg` i `o-szkole/teacher-placeholder.jpg` („O szkole”).
- Powtórzenia (structure **dry**): „tekst + zdjęcie” w 5 hero; `CourseEnrollment` mógłby użyć `ProcessSteps`; `CourseContact` to prawie kopia `Contact`.
- Na stronie głównej „Sprawdź możliwe dofinansowania” jest wyłączone, choć `/dofinansowanie` istnieje.
