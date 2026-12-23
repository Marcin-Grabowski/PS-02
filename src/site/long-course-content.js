import { avifSrcSet } from '@/lib/avif.js'
import campaignIcon from '@/assets/icons/campaign.svg'
import codeXmlIcon from '@/assets/icons/code-xml.svg'
import deployedCodeIcon from '@/assets/icons/deployed-code.svg'
import descriptionIcon from '@/assets/icons/description.svg'
import designServicesIcon from '@/assets/icons/design-services.svg'
import editLineIcon from '@/assets/icons/edit-line.svg'
import menuBookIcon from '@/assets/icons/menu-book.svg'
import photoCameraIcon from '@/assets/icons/photo-camera.svg'
import printAddIcon from '@/assets/icons/print-add.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import videocamIcon from '@/assets/icons/videocam.svg'
import workIcon from '@/assets/icons/work.svg'
import g3dHero from '@/assets/long-course/grafika-3d/hero.jpg'
import g3dHero800 from '@/assets/long-course/grafika-3d/hero-800.avif'
import g3dHero1200 from '@/assets/long-course/grafika-3d/hero-1200.avif'
import g3dHeroFull from '@/assets/long-course/grafika-3d/hero-1486.avif'
import g3dLearn from '@/assets/long-course/grafika-3d/learn.jpg'
import g3dCareer from '@/assets/long-course/grafika-3d/career.jpg'
import dtpHero from '@/assets/long-course/grafika-dtp/hero.jpg'
import dtpHero800 from '@/assets/long-course/grafika-dtp/hero-800.avif'
import dtpHero1200 from '@/assets/long-course/grafika-dtp/hero-1200.avif'
import dtpHeroFull from '@/assets/long-course/grafika-dtp/hero-1486.avif'
import dtpLearn from '@/assets/long-course/grafika-dtp/learn.jpg'
import dtpCareer from '@/assets/long-course/grafika-dtp/career.jpg'
import gdHero from '@/assets/long-course/graphic-designer/hero.jpg'
import gdHero800 from '@/assets/long-course/graphic-designer/hero-800.avif'
import gdHero1200 from '@/assets/long-course/graphic-designer/hero-1200.avif'
import gdHeroFull from '@/assets/long-course/graphic-designer/hero-1486.avif'
import gdLearn from '@/assets/long-course/graphic-designer/learn.jpg'
import gdCareer from '@/assets/long-course/graphic-designer/career.jpg'
import webHero from '@/assets/long-course/web-designer-ui-ux/hero.jpg'
import webHero800 from '@/assets/long-course/web-designer-ui-ux/hero-800.avif'
import webHero1200 from '@/assets/long-course/web-designer-ui-ux/hero-1200.avif'
import webHeroFull from '@/assets/long-course/web-designer-ui-ux/hero-1486.avif'
import webLearn from '@/assets/long-course/web-designer-ui-ux/learn.jpg'
import webCareer from '@/assets/long-course/web-designer-ui-ux/career.jpg'

// Content of the annual course pages (2025/26 curriculum from publishingschool.pl, wording adjusted for UX). The key
// is the slug from long-courses.js. Each entry replaces the default content of the section components:
// - `audience`  → CourseAudience ({ lead, items });
// - `learn`     → CourseLearn ({ title, description, cards });
// - `program`   → CourseProgram ({ lead, modules }); module: { title, description, listTitle, items };
// - `careerPaths` → CourseCareerPaths ({ description, cards }).
// When an entry or field is missing, the component shows its default content (the Web Designer UI/UX course).
// `images`: images from Figma (PS-Hi-Fi, Media section): hero, learn (CourseLearn) and career (CourseCareerPaths).
// They are 4:3 (1486 × 1120 px); the hero is decorative (empty alt), like the other course page images.

const SCHEDULE =
  'Zajęcia w soboty i niedziele, dwa razy w miesiącu. Wybierasz formę nauki: online na żywo z grupą albo stacjonarnie w Krakowie.'

const LONG_COURSE_CONTENT = {
  'grafika-3d': {
    focus: 'Modelowanie i animacja 3D',
    includes: ['Naukę modelowania i animacji 3D od podstaw.', 'Pracę nad portfolio grafika 3D.'],
    beginnerAnswer: 'Tak. Zaczynasz od zera: poznajesz programy 3D i budujesz pierwsze sceny krok po kroku.',
    images: { hero: g3dHero, heroAvif: avifSrcSet(g3dHero800, g3dHero1200, g3dHeroFull, 1486), learn: g3dLearn, career: g3dCareer },
    audience: {
      lead: 'Dla osób, które chcą tworzyć modele, sceny i animacje 3D. Nie potrzebujesz doświadczenia: każdego programu uczymy od podstaw, a każde zajęcia to praca przy komputerze.',
      items: [
        {
          icon: rocketLaunchIcon,
          title: 'Zaczynasz od zera',
          description: 'Poznajesz interfejs programów 3D i budujesz pierwsze sceny krok po kroku.',
        },
        {
          icon: deployedCodeIcon,
          title: 'Chcesz modelować do gier',
          description: 'Rzeźbisz postacie, teksturujesz je i wprowadzasz do silnika Unity.',
        },
        {
          icon: videocamIcon,
          title: 'Chcesz animować i montować',
          description: 'Piszesz scenariusz, rysujesz storyboard i składasz gotowy klip w After Effects.',
        },
        {
          icon: workIcon,
          title: 'Chcesz mieć portfolio 3D',
          description: 'Kończysz kurs własnym portfolio, które ktoś recenzuje z Tobą na zajęciach.',
        },
      ],
    },
    learn: {
      title: 'Czego nauczysz się na kursie Grafika 3D?',
      description:
        'Przechodzisz cały proces produkcji 3D: od modelu i oświetlenia, przez animację i renderowanie, po postprodukcję gotowego klipu. Pracujesz w programach używanych w branży i budujesz portfolio z własnych projektów.',
      cards: [
        { icon: deployedCodeIcon, title: 'Blender', description: 'modelowanie, światło i animacja' },
        { icon: designServicesIcon, title: 'Maya', description: 'architektura, postacie i compositing' },
        { icon: editLineIcon, title: 'ZBrush', description: 'rzeźbienie postaci do gier' },
        { icon: codeXmlIcon, title: 'Unity', description: 'modele w silniku gier' },
        { icon: videocamIcon, title: 'After Effects', description: 'postprodukcja i montaż klipu' },
        { icon: screenshotMonitorIcon, title: 'Photoshop i AI', description: 'storyboard i materiały do animatiku' },
      ],
    },
    program: {
      lead: `200 godzin dydaktycznych w 6 blokach, od pierwszego modelu po portfolio. ${SCHEDULE}`,
      modules: [
        {
          title: '1. Blender i Cinema 4D • 50 godzin',
          description:
            'Zaczynasz od prostych brył i dochodzisz do kompletnych scen z animacją. Przy okazji poznajesz możliwości Cinema 4D.',
          listTitle: 'Na zajęciach:',
          items: [
            'budowanie sceny i oświetlenie obiektów',
            'modelowanie przedmiotów codziennego użytku, np. samochodu',
            'modelowanie mebli i wnętrz, np. całego pokoju',
            'animowanie i renderowanie zbudowanych obiektów',
          ],
        },
        {
          title: '2. Maya • 28 godzin',
          description:
            'Uczysz się drugiego programu używanego w produkcji 3D i stosujesz go do architektury oraz postaci.',
          listTitle: 'Na zajęciach:',
          items: [
            'modelowanie elementów budynku i zieleni wokół niego',
            'oświetlenie i renderowanie scen',
            'tworzenie i animowanie postaci oraz przedmiotów, np. samochodu',
            'compositing klipu 3D',
          ],
        },
        {
          title: '3. Modele 3D do gier • 40 godzin',
          description:
            'Projektujesz modele pod gry w ZBrushu albo Blenderze i sprawdzasz je w silniku Unity.',
          listTitle: 'Na zajęciach:',
          items: [
            'modele obiektów organicznych i nieorganicznych, w tym roślin',
            'rzeźbienie postaci zgodnie z anatomią, z ubraniem i wyposażeniem',
            'retopologia, riggowanie i teksturowanie',
            'podstawy pracy w Unity i import gotowych modeli',
          ],
        },
        {
          title: '4. Scenariusz i animatic • 22 godziny',
          description:
            'Planujesz własny film animowany: od pomysłu do pierwszej wersji montażowej. Pomysły i materiały przygotowujesz z pomocą AI, Photoshopa i After Effects.',
          listTitle: 'Na zajęciach:',
          items: [
            'pomysł na fabułę i scenariusz',
            'rozrysowanie storyboardu',
            'montaż czołówki, głównej części i tyłówki',
            'udźwiękowienie, korekty i prezentacja',
          ],
        },
        {
          title: '5. Postprodukcja w After Effects • 42 godziny',
          description:
            'Składasz i wykańczasz animacje oraz własne portfolio. Ten blok uczy też pracy z kamerą, światłem i dźwiękiem.',
          listTitle: 'Na zajęciach:',
          items: [
            'warstwy, klatki kluczowe i timing',
            'maski, światło i animacja kamery',
            'trakowanie wideo i praca z audio',
            'końcowy montaż portfolio',
          ],
        },
        {
          title: '6. Portfolio grafika 3D • 18 godzin',
          description:
            'Z projektów z zajęć budujesz portfolio. Prowadzący sprawdza jego zawartość i strukturę, a na koniec prezentujesz je na recenzowanym pokazie.',
        },
      ],
    },
    careerPaths: {
      description:
        'Umiejętności z programu odpowiadają zadaniom grafika i animatora 3D w agencjach, studiach gier i pracowniach projektowych. Zatrudnienie zależy także od portfolio i doświadczenia.',
      cards: [
        { icon: deployedCodeIcon, title: 'Grafik 3D', description: 'Agencje reklamowe i interaktywne' },
        { icon: designServicesIcon, title: 'Wizualizator 3D', description: 'Pracownie architektury i projektowe' },
        { icon: editLineIcon, title: 'Grafik postaci do gier', description: 'Modele i tekstury 3D' },
        { icon: videocamIcon, title: 'Animator i montażysta', description: 'Filmy animowane, reklamy i gry' },
      ],
    },
  },

  'grafika-dtp': {
    focus: 'Skład i przygotowanie do druku',
    includes: ['Naukę składu i przygotowania publikacji do druku od podstaw.', 'Pracę nad portfolio grafika DTP.'],
    beginnerAnswer: 'Tak. Zaczynasz od zera: poznajesz programy graficzne i zasady składu tekstu.',
    images: { hero: dtpHero, heroAvif: avifSrcSet(dtpHero800, dtpHero1200, dtpHeroFull, 1486), learn: dtpLearn, career: dtpCareer },
    audience: {
      lead: 'Dla osób, które chcą przygotowywać publikacje do druku. Nie potrzebujesz doświadczenia: InDesigna, Photoshopa i Illustratora uczymy od podstaw, a o drukarni uczysz się przy konkretnych projektach.',
      items: [
        {
          icon: rocketLaunchIcon,
          title: 'Zaczynasz od zera',
          description: 'Poznajesz programy graficzne i zasady składu tekstu, zanim złożysz pierwszą publikację.',
        },
        {
          icon: menuBookIcon,
          title: 'Chcesz składać publikacje',
          description: 'Projektujesz książki, katalogi, plakaty, ulotki i opakowania.',
        },
        {
          icon: printAddIcon,
          title: 'Chcesz rozumieć druk',
          description: 'Wiesz, jak przygotować plik, żeby drukarnia przyjęła go bez poprawek.',
        },
        {
          icon: workIcon,
          title: 'Chcesz mieć własny katalog',
          description: 'Kończysz kurs katalogiem i portfolio, które pokazujesz klientom.',
        },
      ],
    },
    learn: {
      title: 'Czego nauczysz się na kursie Grafika DTP?',
      description:
        'Uczysz się pełnej drogi publikacji: od projektu i składu, przez przygotowanie plików, po wybór techniki druku i wykończenia. Efektem jest Twój własny katalog gotowy do druku.',
      cards: [
        { icon: editLineIcon, title: 'InDesign', description: 'skład książek, katalogów i plakatów' },
        { icon: photoCameraIcon, title: 'Photoshop', description: 'retusz, kolaż i grafiki do druku' },
        { icon: designServicesIcon, title: 'Illustrator', description: 'logotypy, ikony i wykrojniki' },
        { icon: printAddIcon, title: 'Techniki druku', description: 'offset, cyfra, sitodruk i inne' },
        { icon: menuBookIcon, title: 'Typografia', description: 'fonty, układy i redakcja techniczna' },
        { icon: descriptionIcon, title: 'Materiały do druku', description: 'papiery, podłoża, farby i introligatornia' },
      ],
    },
    program: {
      lead: `200 godzin dydaktycznych w 5 blokach, z naciskiem na pracę w programach (140 godzin). ${SCHEDULE}`,
      modules: [
        {
          title: '1. Projektowanie druków • 28 godzin',
          description:
            'Uczysz się planować publikację, zanim ją złożysz: układ, fonty i zawartość. Na tej podstawie projektujesz kolejne druki.',
          listTitle: 'Na zajęciach:',
          items: [
            'fonty, układy graficzne i wyróżnienia',
            'typografia książek oraz struktura książki niekonwencjonalnej',
            'projekty opakowań, plakatów, ulotek, wizytówek i outdoorów',
            'redakcja techniczna, zasady składania i montażu oraz korekta',
          ],
        },
        {
          title: '2. DTP: pliki do druku • 140 godzin',
          description:
            'Najważniejszy blok kursu. W trzech programach przygotowujesz projekty dla druku cyfrowego, offsetowego i fleksograficznego, aż po inspekcję plików pod kątem drukarni.',
          listTitle: 'Na zajęciach:',
          items: [
            'Photoshop: retusz, kolaż, wizytówka, ulotka, etykieta, metka, pudełko z reklamą i własna identyfikacja wizualna',
            'Illustrator: kompozycje liternicze, logotypy, ikony, baner, opakowanie do druku fleksograficznego i wykrojnik',
            'InDesign: katalog, plakat, okładka miękka i twarda, dokumenty wielostronicowe',
            'inspekcja plików pod wymagania drukarni i próba pracy dla klienta',
          ],
        },
        {
          title: '3. Drukowanie i wykańczanie • 16 godzin',
          description:
            'Poznajesz techniki druku i wykończenia, żeby wybierać je świadomie już na etapie projektu.',
          listTitle: 'Na zajęciach:',
          items: [
            'offset, druk cyfrowy, sitodruk, fleksografia, rotograwiura i Indigo',
            'hot-stamping, termotransfer, druk UV, solwent i lateks',
            'rastry oraz CMYK i RGB',
            'techniki finishingu i wykończenie introligatorskie',
          ],
        },
        {
          title: '4. Dobór materiałów do druku • 11 godzin',
          description:
            'Uczysz się dobierać materiały do projektu, od papieru po zabezpieczenia przed fałszowaniem marki.',
          listTitle: 'Na zajęciach:',
          items: [
            'papiery i podłoża niepapierowe',
            'farby, tonery i materiały introligatorskie',
            'zdobienie oraz zabezpieczanie opakowań przed fałszowaniem marki',
          ],
        },
        {
          title: '5. Autorski katalog i portfolio • 5 godzin',
          description:
            'Kończysz kurs własnym katalogiem i portfolio. Prowadzący omawia z Tobą typografię i redakcję, a Ty prezentujesz projekt.',
        },
      ],
    },
    careerPaths: {
      description:
        'Umiejętności z programu odpowiadają zadaniom grafika DTP w agencjach, wydawnictwach i drukarniach. Zatrudnienie zależy także od portfolio i doświadczenia.',
      cards: [
        { icon: printAddIcon, title: 'Grafik DTP', description: 'Agencje, wydawnictwa i drukarnie' },
        { icon: menuBookIcon, title: 'Redaktor techniczny', description: 'Skład, redakcja i korekta' },
        { icon: descriptionIcon, title: 'Specjalista prepress', description: 'Przygotowanie plików dla drukarni' },
        { icon: workIcon, title: 'Freelancer', description: 'Katalogi, ulotki i opakowania dla klientów' },
      ],
    },
  },

  'graphic-designer': {
    focus: 'Reklama do internetu i druku',
    includes: ['Naukę projektowania reklamy do internetu i druku od podstaw.', 'Pracę nad portfolio graphic designera.'],
    beginnerAnswer: 'Tak. Zaczynasz od zera: poznajesz programy graficzne na prostych projektach reklamowych.',
    images: { hero: gdHero, heroAvif: avifSrcSet(gdHero800, gdHero1200, gdHeroFull, 1486), learn: gdLearn, career: gdCareer },
    audience: {
      lead: 'Dla osób, które chcą projektować reklamę do internetu i druku. Nie potrzebujesz doświadczenia: programów graficznych uczymy od podstaw, a tekstów reklamowych uczysz się razem z grafiką.',
      items: [
        {
          icon: rocketLaunchIcon,
          title: 'Zaczynasz od zera',
          description: 'Poznajesz Photoshopa, Illustratora i InDesigna na prostych projektach reklamowych.',
        },
        {
          icon: campaignIcon,
          title: 'Chcesz tworzyć kampanie',
          description: 'Projektujesz banery, posty, plakaty i materiały do social mediów.',
        },
        {
          icon: editLineIcon,
          title: 'Chcesz pisać teksty reklamowe',
          description: 'Na warsztatach piszesz slogany, oferty i posty, korzystając z AI.',
        },
        {
          icon: workIcon,
          title: 'Chcesz mieć portfolio',
          description: 'Kończysz kurs pakietem reklamowym do social mediów i własnym portfolio.',
        },
      ],
    },
    learn: {
      title: 'Czego nauczysz się na kursie Graphic Designer?',
      description:
        'Łączysz grafikę, tekst i ruch w jedną kampanię. Projektujesz materiały do internetu i druku, piszesz do nich treści z pomocą AI i animujesz krótki film reklamowy.',
      cards: [
        { icon: photoCameraIcon, title: 'Photoshop', description: 'banery, posty i grafiki do druku' },
        { icon: designServicesIcon, title: 'Illustrator', description: 'logotypy, piktogramy i infografiki' },
        { icon: editLineIcon, title: 'InDesign', description: 'katalogi, plakaty i e-katalogi' },
        { icon: descriptionIcon, title: 'Copywriting z AI', description: 'oferty, posty i slogany' },
        { icon: videocamIcon, title: 'After Effects', description: 'krótki film reklamowy' },
        { icon: printAddIcon, title: 'Typografia i druk', description: 'kolor, papier i techniki druku' },
      ],
    },
    program: {
      lead: `200 godzin dydaktycznych w 7 blokach, od grafiki po tekst i ruch. ${SCHEDULE}`,
      modules: [
        {
          title: '1. Grafika do mediów cyfrowych • 44 godziny',
          description:
            'Projektujesz materiały do internetu w trzech programach i korzystasz z wybranych generatorów AI.',
          listTitle: 'Na zajęciach:',
          items: [
            'Photoshop: prosta animacja reklamowa, post na Facebooka i baner na stronę www',
            'Illustrator: piktogramy, logotyp, identyfikacja do internetu, infografika i baner wektorowy',
            'InDesign: wizytówka cyfrowa, plakat interaktywny i e-katalog reklamowy',
            'generatory AI, np. ChatGPT, DALL-E i OpenArt, oraz montaż reelsów w CapCut lub Edits',
          ],
        },
        {
          title: '2. Grafika do mediów drukowanych • 86 godzin',
          description:
            'Najobszerniejszy blok kursu. Projektujesz druki reklamowe i uczysz się przygotować je do drukarni.',
          listTitle: 'Na zajęciach:',
          items: [
            'Photoshop: kolaż, własna identyfikacja do druku, aplikacja na T-shirt, baner outdoorowy, naklejka i etykieta',
            'Illustrator: kompozycje liternicze, logotypy, wizytówka, metka, naklejki i wykrojniki do zdobienia wydruków',
            'InDesign: praca z tekstem i kolorem, plakat, dokumenty kilkustronicowe i kolorowy katalog z okładką',
            'próba pracy graficznej dla klienta',
          ],
        },
        {
          title: '3. Trening kreatywności reklamowej • 11 godzin',
          description:
            'Ćwiczysz pomysły na reklamę: od oceny własnych predyspozycji po twórcze rozwiązywanie problemów.',
          listTitle: 'Na zajęciach:',
          items: [
            'zadania typu „cokolwiek myślisz, pomyśl odwrotnie”',
            'myślenie kombinacyjne i łączenie idei',
            'ćwiczenia twórczej ekspresji',
          ],
        },
        {
          title: '4. Warsztaty copywritingowe z AI • 15 godzin',
          description:
            'Uczysz się pisać teksty reklamowe i korzystać przy tym z AI.',
          listTitle: 'Na zajęciach:',
          items: [
            'oferty sprzedażowe, posty na Facebooka i mailingi',
            'treści na blogi, strony www i do social mediów',
            'slogany i opisy produktów',
            'teksty poradnikowe i artykuły sponsorowane',
          ],
        },
        {
          title: '5. Krótki film reklamowy w After Effects • 23 godziny',
          description:
            'Z własnych grafik składasz krótki film animowany, od importu materiałów po dźwięk.',
          listTitle: 'Na zajęciach:',
          items: [
            'warstwy, klatki kluczowe i timing',
            'maski, światło i animacja kamery',
            'dodawanie wideo i udźwiękowienie',
            'renderowanie gotowego filmu',
          ],
        },
        {
          title: '6. Typografia, kompozycja, kolor, druk • 17 godzin',
          description:
            'Uczysz się zasad, dzięki którym projekt wygląda spójnie i drukuje się tak, jak zaplanowano.',
          listTitle: 'Na zajęciach:',
          items: [
            'fonty, teksty i kompozycja',
            'CMYK i RGB, rastry i techniki druku',
            'papier, podłoża niepapierowe i farby',
            'zdobienie wydruków i zabezpieczanie ich przed fałszowaniem marki',
          ],
        },
        {
          title: '7. Pakiet do social mediów i portfolio • 4 godziny',
          description:
            'Na koniec składasz pakiet reklamowy do social mediów i własne portfolio. Konsultujesz je indywidualnie i prezentujesz projekt.',
        },
      ],
    },
    careerPaths: {
      description:
        'Umiejętności z programu odpowiadają zadaniom grafika w zespołach reklamowych i marketingowych. Zatrudnienie zależy także od portfolio i doświadczenia.',
      cards: [
        { icon: campaignIcon, title: 'Graphic designer', description: 'Grafika reklamowa do internetu i druku' },
        { icon: editLineIcon, title: 'Copywriter', description: 'Treści reklamowe i social media' },
        { icon: workIcon, title: 'Asystent w zespole kampanii', description: 'Koncepcja, produkcja i planowanie mediów' },
        { icon: screenshotMonitorIcon, title: 'Freelancer', description: 'Własna firma lub projekty dla klientów' },
      ],
    },
  },

  'web-designer-ui-ux': {
    images: { hero: webHero, heroAvif: avifSrcSet(webHero800, webHero1200, webHeroFull, 1486), learn: webLearn, career: webCareer },
    program: {
      lead: `200 godzin dydaktycznych w 7 modułach. ${SCHEDULE}`,
      modules: [
        {
          title: '1. UI i UX • 38 godzin',
          description:
            'Poznajesz cały proces tworzenia produktów interaktywnych z wykorzystaniem AI: od badań użytkowników po prototyp.',
          listTitle: 'Na zajęciach:',
          items: [
            'UI: wireframe, architektura informacji, responsive web design i mobile first',
            'UI: projektowanie pod dotyk, breakpointy i interaktywny prototyp',
            'UX: persona i mapa doświadczeń użytkownika',
            'UX: badania jakościowe i ilościowe',
          ],
        },
        {
          title: '2. Figma • 33 godziny',
          description:
            'Projektujesz interfejsy w Figmie z narzędziami AI i kończysz moduł własnym projektem responsywnej strony.',
          listTitle: 'Na zajęciach:',
          items: [
            'narzędzia, kształty, maski i wtyczki',
            'design system: biblioteki kolorów i stylów tekstu oraz komponenty',
            'responsywne layouty',
            'wstęp do prototypowania',
          ],
        },
        {
          title: '3. WordPress z elementami SEO • 37 godzin',
          description:
            'Budujesz strony w WordPressie, od instalacji po formularz kontaktowy. Ćwiczysz na projektach pizzerii, agencji interaktywnej i studia foto.',
          listTitle: 'Na zajęciach:',
          items: [
            'motywy i wtyczki, edytor Gutenberg, Elementor i szablony blokowe',
            'nagłówek, menu, stopka, slidery i kotwice',
            'blog, mapa Google i formularz kontaktowy',
            'wtyczka Yoast SEO i podstawy WooCommerce',
          ],
        },
        {
          title: '4. Grafika i wideo www • 38 godzin',
          description:
            'Przygotowujesz grafiki i krótkie animacje na strony w trzech programach Adobe.',
          listTitle: 'Na zajęciach:',
          items: [
            'Photoshop (11 godzin): warstwy, retusz, banery w RGB i animacja internetowa',
            'Illustrator (11 godzin): ikony, logotypy i wykresy wektorowe',
            'After Effects (16 godzin): krótki film z warstw, klatek kluczowych, kamery i dźwięku',
          ],
        },
        {
          title: '5. Webflow • 20 godzin',
          description:
            'Uczysz się budować strony bez kodowania, w edytorze „przeciągnij i puść”, z podejściem no-code i narzędziami AI.',
          listTitle: 'Na zajęciach:',
          items: [
            'możliwości, zalety i ograniczenia platformy',
            'szablony i funkcje Webflow',
            'SEO w Webflow',
            'ćwiczenia na obiektach statycznych i interaktywnych',
          ],
        },
        {
          title: '6. HTML5 i CSS3 • 32 godziny',
          description:
            'Poznajesz kod, na którym działa każda strona, i uczysz się wprowadzać w nim poprawki.',
          listTitle: 'Na zajęciach:',
          items: [
            'tekst, multimedia, odnośniki, tabele i formularze',
            'selektory CSS, box model i pozycjonowanie',
            'responsywność z media queries',
            'animacje i transformacje',
          ],
        },
        {
          title: '7. Portfolio web designera • 2 godziny',
          description:
            'Z projektów z zajęć budujesz portfolio. Konsultujesz je z prowadzącym i prezentujesz swój projekt.',
        },
      ],
    },
  },
}

export const getLongCourseContent = (slug) => LONG_COURSE_CONTENT[slug] ?? {}
