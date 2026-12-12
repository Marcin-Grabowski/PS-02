# Zakres prac do ukończenia projektu

Stan na 12.12.2026. Repozytorium: PS-02 (Vite + React 19, Tailwind 4, shadcn/Base UI, hosting Vercel z gałęzi `main`).
Lista powstała z przeglądu kodu, makiet Figmy (PS Hi-Fi) i dokumentacji w `PS-redesign/docs` (roadmapa, backlog B1–B55, mapa strony).
Znaczniki: `[ ]` do zrobienia, `[~]` zrobione częściowo. Wymagania zewnętrzne (decyzje, treści) oznaczono **„blokuje”**.

## Beta 14.12.2026 (poniedziałek): zakres minimalny

Do terminu zostają dwa dni (sobota 12.12 i niedziela 13.12). Przy takim czasie beta nie obejmuje czatu, n8n,
prawdziwego bloga ani 30 stron kursów krótkich; reszta dokumentu to zakres do pełnego wydania.

**P0, bez tego beta nie wychodzi**
- [ ] Przegląd mobile (390 i 320 px) wszystkich 14 tras na ekranie i poprawki błędów układu (pkt 3).
- [ ] Terminy: usunąć lub zastąpić daty z przeszłości (18.07.2026, zgłoszenia do 7.07.2026) albo oznaczyć jako przykład. Jedno źródło dla menu, kursu, sekcji Kursy krótkie i listy (pkt 1).
- [ ] Formularze w becie: komunikat sukcesu nie może obiecywać e-maila („Potwierdzenie wysłaliśmy…”), dopóki nie ma n8n. Albo podłączyć wysyłkę (B1), albo zmienić treść na demonstracyjną.
- [ ] Strona 404 zamiast powrotu na stronę główną (pkt 2).
- [ ] Beta nie może się indeksować: `noindex` w `index.html` i `robots.txt`, do wydania produkcyjnego. Dodać też meta description i Open Graph.
- [ ] Sprawdzić wdrożenie na Vercelu po pushu: wszystkie trasy (w tym `/blog`) otwierają się z odświeżenia i z linku bezpośredniego.
- [ ] Oznaczyć w becie treści zastępcze (blog, opinie, zdjęcia) albo je ukryć, żeby nikt nie wziął ich za prawdziwe.

**P1, jeśli starczy czasu**
- [ ] Sticky CTA na mobile (`7055:36704`) i linki „Przejdź do treści”.
- [ ] Strony „Polityka prywatności” i „Procedura reklamacyjna” (przynajmniej treść tymczasowa) zamiast wyłączonych linków.
- [ ] Spójność danych kursów (Blender), zdjęcia powtórzone na blogu i w opiniach.

**Poza betą (po 14.12):** czat (pkt 4), n8n i prawdziwa wysyłka (pkt 5), prawdziwy blog i artykuły, strony 30 kursów, lightbox, testy i CI, analityka, migracja domeny, CMS.

**Do decyzji właściciela przed betą:** kto ma widzieć betę (zespół czy klienci), czy formularze mają działać naprawdę, czy czat jest w becie (rekomendacja: nie), skąd wziąć aktualne terminy kursów.

## 0. Stan wyjściowy

Zrobione: 14 tras (Home, 4 sloty kursów rocznych, lista kursów krótkich, wzór strony kursu krótkiego, Rekrutacja,
Dofinansowanie, Dla firm, O szkole, Kadra, Prace absolwentów, Kontakt, Blog), nagłówek z menu mobilnym, stopka,
okruszki, formularz kontaktowy (typy: general, course-annual, course-short, business), listy z filtrami,
karuzela opinii, karty (kurs, artykuł, opinia, galeria), linki społecznościowe w stopce. `vite build` i `oxlint` bez błędów.

Nie zweryfikowano w przeglądarce (rozszerzenie Chrome niedostępne podczas przeglądu): wygląd wszystkich zmian
z ostatnich dni, w tym cała wersja mobilna.

## 1. Treści i dane (blokuje: właściciel / szkoła)

- [ ] **Terminy są przeterminowane.** Strona pokazuje start Blendera 18.07.2026, zgłoszenia do 7.07.2026
      (`ShortCourseHero`, `ShortCoursePricing`, `ShortCourseFaq`, `Header`, `ShortCourses`, `ShortCoursePage`),
      a dziś jest grudzień 2026. W `short-courses.js` Blender ma 15–17.01.2027. Ustalić jedno źródło terminów
      i wariant „termin minął / zapytaj o kolejną edycję”. Dotyczy też `enrollment.js` (nabór 2027/2028 do 30 września).
- [ ] Ceny i terminy 30 kursów krótkich (B44); Final Cut Pro X bez ceny.
- [ ] Trzy kursy roczne bez pełnej treści: Grafika 3D, Grafika DTP, Graphic Designer (B42); cena Web Designera niepotwierdzona.
- [ ] 30 stron kursów krótkich (B41): dziś wszystkie karty prowadzą do jednej strony wzorcowej (B43).
- [ ] Blog: 9 wpisów w `blog-posts.js` to teksty i zdjęcia zastępcze. Podłączyć prawdziwe wpisy (414 na publishingschool.pl),
      strona pojedynczego artykułu (1–2 powiązane kursy), decyzja o adresie bloga w menu (B7, B5).
- [ ] Opinie Google: 8 kart w `Reviews.jsx` to dane zastępcze (powtórzone 1 i 2); ocena 5,0 / 109 opinii wpisana na stałe.
- [ ] Zdjęcia prac absolwentów, kadra i prowadzący, zdjęcia kursów (zdjęcia zastępcze lub powtórzone) (B8).
- [ ] Lead sekcji opinii oznaczony w Figmie jako tekst roboczy (P1); lead hero Bloga i teksty sekcji „od artykułu do kursu” napisane roboczo.
- [ ] Teksty prawne: polityka prywatności, procedura reklamacyjna, zgody w formularzach (zgoda wymaga sprawdzenia przez osobę od RODO).
- [ ] Lista „Najbliższe”/status dostępności w katalogu kursów (B45).

## 2. Strony i funkcje do zbudowania (desktop)

- [ ] **404.** Nieznany adres pokazuje dziś stronę główną (fallback w `App.jsx`). Dodać stronę 404 (i właściwy kod odpowiedzi na Vercelu).
- [ ] Strony „Dziękujemy” po zapisie i po zapytaniu (`/dziekujemy/`, `/dla-firm/dziekujemy/`) albo potwierdzenie w miejscu (dziś jest w formularzu).
- [ ] Polityka prywatności i procedura reklamacyjna (linki w stopce i zgodzie formularza są wyłączone: `linkProps()`).
- [ ] Lightbox galerii prac absolwentów (Figma: Carousel / Lightbox, Gallery / Lightbox); dziś brak `Dialog`.
- [ ] Strona artykułu bloga i paginacja/„Pokaż kolejne” na prawdziwych danych.
- [ ] Wyróżniony kurs w mega menu i „Najbliższe terminy” bez dat (N2), wymaga danych z punktu 1.
- [ ] Rozjazdy adresów z mapą strony: `/dofinansowanie` w kodzie vs `/dofinansowania/` w dokumentacji, brak końcowego ukośnika, wzór kursu krótkiego pod `/kursy-krotkie/blender-3d-od-podstaw`.
- [ ] Zasady odstępstw od Figmy do potwierdzenia z projektantem: nagłówek Kursy krótkie (`text-4xl` vs h2), padding kart kursu (16 vs 24 px), cień hover `shadow-lg` zamiast `shadow/md`, unoszenie kart-linków o 4 px.
- [ ] Sprzątanie po zmianach: zbędne `!href && 'hover:shadow-sm'` w 4 plikach, nieużywane warianty DS (zgłaszać, nie usuwać).

## 3. Wersja mobilna (Figma Mobile 390 px: ramki dla wszystkich stron poza Blogiem)

- [ ] **Pełny przegląd 14 tras przy 390 px i 320 px** z porównaniem do ramek Mobile (nikt tego jeszcze nie zrobił na ekranie).
- [ ] **Sticky CTA / Mobile** (Figma `7055:36704`, pasek zapisu z ceną na stronach kursów): brak w kodzie.
- [ ] Przełączniki ścieżek na mobile: Funding / Enrollment path picker (`8565:32478`, `8568:3365`) i karuzela dofinansowania (`7214:50616`): sprawdzić, czy istnieją.
- [ ] Karuzela opinii (`bleed`, licznik) i karuzele innych sekcji na wąskim ekranie; przewijanie dotykiem.
- [ ] Formularz kontaktowy na mobile (`7871:61674`): listy Termin/Temat na dotyku, klawiatura ekranowa, zawijanie błędów.
- [ ] Blog: brak makiety mobile, zdecydować i zrobić (karty w jednej kolumnie, filtry jako lista rozwijana).
- [ ] Karty-linki: na dotyku nie ma hover, więc stan `:active` i fokus muszą wystarczyć; zamiast hover tylko akcje czytelne bez myszy.
- [ ] Kotwice pod nagłówkiem fixed (80 px, B52), menu mobilne (4 stany), stopka mobile (według 11 ekranów).
- [ ] Tablet 768–1023 px nie ma makiety (U1): sprawdzić, że układ nie psuje się na przełomie breakpointów.
- [ ] Przegląd przepełnień i zawijania (WCAG 1.4.10 przy 320 px), rozmiary celów dotykowych ≥ 44 px, Badge z długą etykietą (B31).

## 4. Czat rozmawiający z klientem (roadmapa v1.2.0, B3; nie zaczęty)

**Decyzje, które blokują start (właściciel):**
- [ ] Model językowy i dostawca API; infrastruktura n8n (hosting, limity, koszt).
- [ ] Zakres tematów i granice odpowiedzi (informacje o szkole, kursach, rekrutacji, cenach, dofinansowaniu, dobór kierunku).
- [ ] Przekazanie człowiekowi: kanał, godziny pracy sekretariatu, co czat mówi poza godzinami.
- [ ] Prywatność: czy rozmowy są zapisywane, jak długo, treść zgody RODO, informacja „rozmawiasz z asystentem AI”.

**Do zrobienia po decyzjach:**
- [ ] Baza wiedzy z zatwierdzonych źródeł (copy-deck, FAQ, dane kursów, ceny, terminy). Wymaga jednego źródła prawdy dla cen i terminów (pkt 1), inaczej czat będzie powtarzał nieaktualne dane.
- [ ] Backend: funkcja serverless na Vercelu lub webhook n8n; klucze tylko po stronie serwera (front jest statyczny).
- [ ] Ochrona: limity zapytań, ochrona przed nadużyciami i wstrzykiwaniem instrukcji, odpowiedź „nie wiem” zamiast zgadywania, obsługa błędów i niedostępności modelu.
- [ ] Przekazanie rozmowy: linki `tel:` i `mailto:`, formularz kontaktowy z uzupełnionymi danymi z rozmowy.
- [ ] Interfejs: przycisk czatu, panel (desktop) i pełny ekran (mobile), dostępność (Dialog z nazwą, fokus, Esc, `aria-live`, obsługa klawiaturą), stany: wysyłanie, błąd, pusty. Brak makiety w Figmie: zaprojektować i zatwierdzić.
- [ ] Testy: zestaw pytań kontrolnych (ceny, terminy, dofinansowanie, kursy, pytania spoza zakresu), sprawdzenie, że czat nie wymyśla faktów.

## 5. Formularze, integracje i konwersja

- [ ] Rzeczywista wysyłka formularzy przez n8n (B1, B2): `submitForm` tylko czeka sekundę, a komunikat sukcesu mówi o wysłaniu. Do czasu integracji nie obiecywać potwierdzenia e-mailem.
- [ ] Ochrona formularzy: honeypot, limit częstotliwości, ewentualnie CAPTCHA (B55).
- [ ] Pola z listą wyboru bez JavaScript (B54); statyczny fallback albo świadome ograniczenie.
- [ ] Pomiar konwersji: dziś brak analityki. Zdarzenia: wysłanie formularza (po typie), kliknięcia telefonu/e-maila, CTA „Zapisz się”, „Zapytaj o kurs”. Dodanie analityki uruchamia obowiązek banera cookies i polityki cookies.
- [ ] Sekcja „od artykułu do kursu” na blogu: ocena skuteczności po wdrożeniu pomiaru; ewentualne dodatkowe sekcje konwersyjne (lista rezerwowa, newsletter wymaga dostawcy e-mail, D9).

## 6. SEO, wydajność, dostępność, jakość

- [ ] `index.html` ma tylko `<title>`: dodać meta description, canonical, Open Graph, Twitter, `theme-color`; osobne tytuły i opisy dla podstron (dziś tylko `<title>`); dane strukturalne (organizacja, kursy, artykuły).
- [ ] `robots.txt`, `sitemap.xml`; `public/` zawiera tylko favicon (brak ikon PWA/apple-touch, obrazu OG).
- [ ] SPA bez renderowania po stronie serwera: ocenić wpływ na indeksowanie (prerender/SSG dla stron treści i bloga).
- [ ] Wydajność: paczka JS 760 KB, brak dzielenia kodu; obrazy do 650 KB bez `srcset`/WebP/AVIF; lazy loading poza ekranem (karty bloga już `loading="lazy"`). Cele: Core Web Vitals na mobile.
- [ ] Dostępność (WCAG 2.2 AA): brak linku „Przejdź do treści”, przegląd kontrastu, fokus i kolejność tabulatora, nazwy dostępne (B21, B33, B35), czytnik ekranu, ruch zredukowany (`motion-reduce` jest w kartach, sprawdzić resztę).
- [ ] Testy: brak testów i CI (w `package.json` tylko `dev`, `build`, `lint`, `preview`). Dodać testy formularzy, routingu, dostępności (axe) i smoke e2e; workflow GitHub Actions (lint + build).
- [ ] Przeglądarki i urządzenia: Safari/iOS, Chrome/Android, Firefox; skrajne szerokości.
- [ ] Higiena repo: README jest szablonem Vite; 22 pliki `.playwright-mcp` są śledzone mimo wpisu w `.gitignore`; pakiet `cn` i import `cn` ze shadcn (`@/lib/utils` działa, ale sprawdzić zależność); `shadcn` i `tw-animate-css` w `dependencies` (B13); `version` 0.0.0.
- [ ] Zgodność dokumentacji z repo: `PS-redesign/docs` opisuje aplikację Next.js (App Router, Server Actions, `proxy.ts`), a PS-02 to Vite z własnym routerem. Ustalić, które repo jest docelowe, i uaktualnić backlog (część pozycji B10, B14, B23, B24 nie dotyczy PS-02).
- [ ] Figma: porządki z B9, B26, B36–B39, B45 (cienie przycisków, Rating, `text-4xl`, duplikaty, ukryte warstwy „(stara)”).

## 7. Wydanie i utrzymanie

- [ ] Środowisko: podgląd na Vercelu (gałąź `main` buduje się automatycznie), domena produkcyjna, HTTPS, nagłówki bezpieczeństwa, cache statycznych zasobów.
- [ ] Migracja domeny publishingschool.pl i przekierowania 301 z obecnych adresów, 410 dla usuniętych stron (B4, B5); obsługa `/blog/` po przeniesieniu.
- [ ] CMS dla kursów, terminów, kadry, galerii i bloga (B6) albo decyzja o plikach danych.
- [ ] Kontrola przed wydaniem: brak treści zastępczych i znaczników braków, brak wyłączonych linków, spójne dane kontaktowe (telefon, e-mail, adres), test wszystkich formularzy, test mobile na urządzeniach.
- [ ] Kolejność prac: (1) przegląd i poprawki mobile, (2) dane i terminy, strony 404/„dziękujemy”/prawne, (3) SEO i wydajność, (4) n8n i formularze, (5) blog z prawdziwymi wpisami, (6) czat po decyzjach z pkt 4.
