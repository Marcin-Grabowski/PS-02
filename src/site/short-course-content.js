import { avifSrcSet } from '@/lib/avif.js'
import cubeIcon from '@/assets/icons/deployed-code.svg'
import designServicesIcon from '@/assets/icons/design-services.svg'
import menuBookIcon from '@/assets/icons/menu-book.svg'
import monitorIcon from '@/assets/icons/monitor.svg'
import printAddIcon from '@/assets/icons/print-add.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import searchIcon from '@/assets/icons/search.svg'
import workIcon from '@/assets/icons/work.svg'
import blenderHero from '@/assets/short-course/blender-hero.jpg'
import blenderHero800 from '@/assets/short-course/blender-hero-800.avif'
import blenderHero1200 from '@/assets/short-course/blender-hero-1200.avif'
import blenderHeroFull from '@/assets/short-course/blender-hero-1600.avif'
import blenderOutcomes from '@/assets/short-course/blender-outcomes.jpg'
import drukHero from '@/assets/short-course/druk-hero.jpg'
import drukHero800 from '@/assets/short-course/druk-hero-800.avif'
import drukHero1200 from '@/assets/short-course/druk-hero-1200.avif'
import drukHeroFull from '@/assets/short-course/druk-hero-1600.avif'
import drukOutcomes from '@/assets/short-course/druk-outcomes.jpg'
import indesignHero from '@/assets/short-course/indesign-hero.jpg'
import indesignHero800 from '@/assets/short-course/indesign-hero-800.avif'
import indesignHero1200 from '@/assets/short-course/indesign-hero-1200.avif'
import indesignHeroFull from '@/assets/short-course/indesign-hero-1600.avif'
import indesignOutcomes from '@/assets/short-course/indesign-outcomes.jpg'
import barwaHero from '@/assets/short-course/barwa-hero.jpg'
import barwaHero800 from '@/assets/short-course/barwa-hero-800.avif'
import barwaHero1200 from '@/assets/short-course/barwa-hero-1200.avif'
import barwaHeroFull from '@/assets/short-course/barwa-hero-1600.avif'
import barwaOutcomes from '@/assets/short-course/barwa-outcomes.jpg'
import instructorMedia from '@/assets/short-course/instructor-media.jpg'
import { getShortCoursePage } from '@/site/short-course-pages.js'

// Content of the short course pages, like long-course-content.js for annual ones. The key is the `slug` (the same as
// in short-courses.js). Amounts, dates, hours and the application deadline are written once, in the fields below;
// texts are built from them with templates, so changing a field changes the whole page. Amounts have a non-breaking
// space (U+00A0), as in enrollment.js.
//
// Course fields (`slug`, `title` and `date` come from short-course-pages.js):
// - `lead`, `cardDescription` (card description on the home page), `hours` (teaching hours), `place` ('online');
// - `date` (YYYY-MM-DD of the first class, for picking the nearest course), `dates` (for the badge), `datesShort`
//   (days and date, e.g. '9, 10 i 16.01.2027', for the form), `terms` (options of the "Termin" form field), `deadline` (applications and payments by);
// - `price` { total, unit }, `scheduleLead` (description of classes in the price section), `certificate` { title, note
//   }, `proof` (4 cards under the Hero);
// - `audience` { lead, items×4 }, `outcomes` { description, items }, `program` { heading, lead, modules },
//   `instructor` { label, name, description, items }, `includes`, `faq` (4 questions);
// - `images` { hero, outcomes, instructor }; `images.instructor: null` means a teacher section without a photo;
//   `faq[].note` is a line with a link to the company offer.

const blender = {
  ...getShortCoursePage('blender-3d-od-podstaw'),
  lead: 'Kurs online dla początkujących. W trzy dni budujesz scenę 3D: model, tekstury, światło i render do portfolio.',
  cardDescription: 'Od pierwszego uruchomienia programu do gotowego renderu własnej sceny 3D.',
  hours: 14,
  place: 'online',
  dates: '9, 10 i 16 stycznia 2027',
  datesShort: '9, 10 i 16.01.2027',
  deadline: '29.12.2026',
  price: { total: '880 zł', unit: 'brutto' },
  certificate: { title: 'Certyfikat ukończenia', note: 'Z hologramem Publishing School' },
}

const BLENDER = {
  ...blender,
  terms: [`${blender.datesShort} · online`],
  scheduleLead: `Trzy spotkania online na żywo: soboty 9 i 16.01.2027 od 9:00 do 13:15 oraz niedziela 10.01 od 9:00 do 12:00. Zgłoszenia i wpłaty do ${blender.deadline}.`,
  proof: [
    { title: `${blender.hours} godz. dyd.`, description: 'Jedna godzina trwa 45 minut' },
    { title: '3 dni zajęć', description: 'Pracujesz we własnym Blenderze' },
    { title: blender.price.total, description: 'Cena brutto za cały kurs' },
    { title: blender.certificate.title, description: blender.certificate.note },
  ],
  audience: {
    title: 'Blender 3D',
    lead: 'Dla osób zaczynających pracę w 3D. Poznasz obsługę Blendera i przećwiczysz cały proces na prostym obiekcie.',
    items: [
      {
        icon: rocketLaunchIcon,
        title: 'Blender po raz pierwszy',
        description: 'Poznasz interfejs, tryby pracy i narzędzia potrzebne do zbudowania pierwszego modelu.',
      },
      {
        icon: cubeIcon,
        title: 'Chcesz tworzyć wizualizacje',
        description: 'Sprawdzisz, jak model, tekstury i światło składają się na gotowy obraz.',
      },
      {
        icon: workIcon,
        title: 'Rozwijasz umiejętności graficzne',
        description: 'Uzupełnisz swój warsztat o podstawy modelowania i przygotowania scen 3D.',
      },
      {
        icon: searchIcon,
        title: 'Sprawdzasz nowy kierunek nauki',
        description: 'Wykonasz pierwsze ćwiczenia i poznasz kolejne etapy pracy w Blenderze.',
      },
    ],
  },
  outcomes: {
    description: 'Na zajęciach przejdziesz przez proces tworzenia obrazu 3D. Każdy etap programu wykorzystasz w praktyce.',
    items: [
      'Zbudujesz model low poly o niewielkiej liczbie wielokątów.',
      'Nadasz powierzchniom wygląd za pomocą materiałów i tekstur.',
      'Ustawisz światło i wybierzesz kadr.',
      'Przygotujesz render, czyli gotowy obraz sceny.',
    ],
  },
  program: {
    heading: 'Trzy dni pracy w Blenderze',
    lead: 'Najpierw zbudujesz obiekt. Następnie opracujesz jego wygląd i przygotujesz scenę do renderowania.',
    modules: [
      {
        title: '1. Poznaj program i zbuduj model • 9:00–13:15',
        subtitle: 'Sobota 9.01',
        description:
          'Zaczynasz od interfejsu i poruszania się w przestrzeni 3D. Potem budujesz pierwsze modele z prostych brył i składasz z nich własną scenę. Na tej scenie pracujesz przez cały kurs.',
        listTitle: 'Na zajęciach',
        items: [
          'Ustawiasz układ okien i poruszasz się swobodnie w widoku 3D',
          'Poznajesz skróty, które przyspieszają codzienną pracę w Blenderze',
          'Edytujesz siatkę: wierzchołki, krawędzie i ściany',
          'Modelujesz low poly: wyciągasz, fazujesz i dzielisz siatkę',
          'Używasz modyfikatorów, np. odbicia lustrzanego (Mirror)',
          'Porządkujesz scenę w kolekcjach i zapisujesz plik na kolejne zajęcia',
        ],
      },
      {
        title: '2. Dodaj tekstury i światło • 9:00–12:00',
        subtitle: 'Niedziela 10.01',
        description: 'Nadajesz powierzchniom wygląd za pomocą materiałów i tekstur, a potem ustawiasz światło.',
        listTitle: 'Na zajęciach',
        items: [
          'Tworzysz własną teksturę i nakładasz gotową',
          'Poznajesz możliwości shaderów',
          'Teksturujesz obiekt low poly, np. wnętrze lub budynek',
          'Poznajesz rodzaje świateł, ich parametry i zastosowanie',
        ],
      },
      {
        title: '3. Ustaw kamerę i wykonaj render • 9:00–13:15',
        subtitle: 'Sobota 16.01',
        description: 'Wybierasz kadr i przygotowujesz render, czyli gotowy obraz sceny.',
        listTitle: 'Na zajęciach',
        items: [
          'Oświetlasz scenę z obiektem low poly',
          'Ustawiasz kamerę i jej parametry',
          'Przygotowujesz scenę i wybierasz silnik renderujący',
          'Renderujesz gotowy obraz do portfolio',
        ],
      },
    ],
  },
  instructor: {
    label: 'Prowadząca',
    name: 'mgr Karolina Gorączko',
    description:
      'Graficzka 3D, specjalizuje się w Blenderze oraz After Effects. Prowadzi zajęcia online i przed kursem przesyła uczestnikom link do spotkania na Jitsi.',
    items: [
      'Uczysz się w małych grupach, z projektantami, którzy pracują w zawodzie.',
      'Pracujesz w Blenderze razem z prowadzącą, na żywo przez Jitsi. Nie musisz zakładać konta.',
    ],
  },
  includes: [
    `${blender.hours} godzin dydaktycznych zajęć.`,
    'Ćwiczenia z modelowania, teksturowania i renderowania.',
    'Certyfikat z hologramem Publishing School, wysyłany pocztą.',
  ],
  faq: [
    {
      question: 'Nigdy nie projektowałem(-am). Czy dam radę?',
      answer:
        'Tak. Kurs jest dla początkujących. Zaczynasz od interfejsu i poruszania się w widoku 3D, a scenę budujesz krok po kroku razem z prowadzącą.',
    },
    {
      question: 'Co trzeba przygotować do zajęć online?',
      answer:
        'Potrzebujesz komputera z Blenderem. Przed kursem dostajesz link do spotkania na Jitsi i pracujesz razem z prowadzącą na żywo. Nie musisz zakładać konta.',
    },
    {
      question: 'Ile trwa kurs i co oznacza godzina dydaktyczna?',
      answer: `Kurs to ${blender.hours} godzin dydaktycznych w trzy dni: soboty 9 i 16.01.2027 oraz niedziela 10.01. Jedna godzina dydaktyczna trwa 45 minut.`,
    },
    {
      question: 'Jak zapisać się na kurs Blender 3D?',
      answer: `Kliknij „Zapisz się na kurs” albo wypełnij formularz na tej stronie. Zgłoszenia i wpłaty przyjmujemy do ${blender.deadline}, a całą kwotę ${blender.price.total} wpłacasz przed rozpoczęciem kursu.`,
    },
  ],
  images: { hero: blenderHero, heroAvif: avifSrcSet(blenderHero800, blenderHero1200, blenderHeroFull, 1600), outcomes: blenderOutcomes, instructor: instructorMedia },
}

// Three more courses. Texts written from the school's announcements (dates, hours, prices, topics, teachers); what the
// announcements do not give is marked "to be confirmed with the school". The courses have no teacher photo
// (`images.instructor: null`), so the teacher section has none. The Hero and "Czego się nauczysz" images of each
// course are separate Unsplash photos (sources: blender = egWTpKFu8rU, LpbyDENbQQg; druk = Tzm3Oyu_6sk, EgB66PkGZbQ;
// indesign = V9zInThgKa4, RJhFuru-0uw; barwa = PtabTe6iJ_8, fxv5qihaqGE).

const FIRMS_NOTE = 'Kurs dla firmy lub zespołu zorganizujemy osobno.'

const druk = {
  ...getShortCoursePage('techniki-drukowania'),
  lead: 'Kurs online o tym, jak powstaje druk. Poznasz techniki druku i pracę drukarni, a potem sprawdzisz, jak zamówić wydruk i porównać oferty.',
  cardDescription: 'Wybierz właściwą drukarnię i najkorzystniejszy kosztorys. Poznaj techniki druku i pracę drukarni.',
  hours: 12,
  place: 'online',
  dates: '13, 15 i 16 stycznia 2027',
  datesShort: '13, 15 i 16.01.2027',
  deadline: '8.01.2027',
  price: { total: '590 zł', unit: 'brutto' },
  certificate: { title: 'Certyfikat ukończenia', note: 'Z logo Publishing School' },
}

const DRUK = {
  ...druk,
  terms: [`${druk.datesShort} · online`],
  scheduleLead: `Trzy spotkania online na żywo: środa 13.01.2027 od 17:30 do 20:15, piątek 15.01 od 17:30 do 20:15 oraz sobota 16.01 od 9:30 do 14:00. Zgłoszenia i wpłaty do ${druk.deadline}.`,
  proof: [
    { title: `${druk.hours} godz. dyd.`, description: 'Jedna godzina trwa 45 minut' },
    { title: '3 spotkania', description: 'Online na żywo przez Jitsi' },
    { title: druk.price.total, description: 'Cena brutto za cały kurs' },
    { title: druk.certificate.title, description: druk.certificate.note },
  ],
  audience: {
    title: 'Techniki drukowania',
    lead: 'Dla osób, które projektują, zamawiają lub realizują druk. Poznasz drukarnię od strony zamawiającego i wykonawcy.',
    items: [
      {
        icon: designServicesIcon,
        title: 'Projektujesz do druku',
        description: 'Poznasz wymagania drukarni i sprawdzisz, na co zwrócić uwagę, przygotowując projekt.',
      },
      {
        icon: menuBookIcon,
        title: 'Zamawiasz druk w redakcji',
        description: 'Zobaczysz, jak zamówić ulotki, plakaty, katalog, broszurę i książkę oraz porównać oferty.',
      },
      {
        icon: workIcon,
        title: 'Szukasz pracy w poligrafii',
        description: 'Poznasz słownictwo branży i podstawy pracy drukarni, które przydają się w rozmowie o pracę.',
      },
      {
        icon: printAddIcon,
        title: 'Pracujesz w drukarni',
        description: 'Uporządkujesz wiedzę o technikach druku i lepiej zrozumiesz potrzeby klientów.',
      },
    ],
  },
  outcomes: {
    description: 'W programie jest wirtualna wizyta w drukarni, przegląd technik druku i praktyczne wyceny zleceń.',
    items: [
      'Rozpoznasz techniki druku: cyfrowy, wielkonakładowy, małonakładowy i wielkoformatowy.',
      'Odróżnisz barwę od koloru i poznasz modele RGB i CMYK.',
      'Zamówisz ulotki, plakaty, katalog, broszurę i książkę, także w drukarniach internetowych.',
      'Oszacujesz koszt zlecenia i porównasz oferty drukarni.',
    ],
  },
  program: {
    heading: 'Trzy spotkania o druku',
    lead: 'Zaczynasz od wizyty w drukarni i podstaw. Potem poznajesz rodzaje druku i uczysz się zamawiać oraz wyceniać zlecenia.',
    modules: [
      {
        title: '1. Drukarnia i podstawy',
        description: 'Zwiedzasz drukarnię wirtualnie i poznajesz słownictwo, którym posługują się poligrafowie.',
        listTitle: 'Na zajęciach',
        items: [
          'Zwiedzasz drukarnię wirtualnie',
          'Poznajesz słownik poligraficzny',
          'Odróżniasz barwę od koloru',
          'Poznajesz modele RGB i CMYK',
        ],
      },
      {
        title: '2. Techniki druku',
        description: 'Porównujesz rodzaje druku i sprawdzasz, do jakich zleceń się nadają.',
        listTitle: 'Na zajęciach',
        items: [
          'Poznajesz techniki druku',
          'Porównujesz druk cyfrowy, wielkonakładowy i małonakładowy',
          'Poznajesz druk wielkoformatowy',
        ],
      },
      {
        title: '3. Zamawianie i wycena',
        description: 'Przechodzisz od wyboru drukarni do kosztorysu zlecenia.',
        listTitle: 'Na zajęciach',
        items: [
          'Zamawiasz ulotki, plakaty, katalog, broszurę i książkę',
          'Korzystasz z drukarni internetowych',
          'Szacujesz koszt zlecenia i porównujesz oferty',
        ],
      },
    ],
  },
  instructor: {
    label: 'Prowadząca',
    name: 'mgr Krystyna N-Wawszczak',
    description:
      'Technik poligraf i magister ekonomii, związana z edukacją poligraficzną. Prowadzi zajęcia online i przed kursem przesyła uczestnikom link do spotkania na Jitsi.',
    items: [
      'Uczysz się na żywo przez Jitsi. Nie musisz zakładać konta.',
      'Zajęcia prowadzi osoba z doświadczeniem w edukacji poligraficznej.',
    ],
  },
  includes: [
    `${druk.hours} godzin dydaktycznych zajęć online.`,
    'Skrypt, prezentację filmową i test do samodzielnego sprawdzenia wiedzy.',
    'Certyfikat z logo Publishing School, wysyłany pocztą.',
  ],
  faq: [
    {
      question: 'Jakie materiały dostanę na kursie?',
      answer: 'Dostajesz skrypt, prezentację filmową i test do samodzielnego sprawdzenia wiedzy.',
    },
    {
      // to be confirmed with the school: whether a camera and microphone are needed
      question: 'Co trzeba przygotować do zajęć online?',
      answer:
        'Potrzebujesz komputera z dostępem do internetu. Zajęcia odbywają się na żywo przez Jitsi, a link do spotkania dostajesz przed kursem. Nie musisz zakładać konta.',
    },
    {
      question: 'Ile trwa kurs i co oznacza godzina dydaktyczna?',
      answer: `Kurs to ${druk.hours} godzin dydaktycznych w trzy dni: środa 13.01.2027, piątek 15.01 i sobota 16.01. Jedna godzina dydaktyczna trwa 45 minut, a po każdych dwóch godzinach jest 15 minut przerwy.`,
    },
    {
      question: 'Jak zapisać się na kurs Techniki drukowania?',
      answer: `Kliknij „Zapisz się na kurs” albo wypełnij formularz na tej stronie. Zgłoszenia i wpłaty przyjmujemy do ${druk.deadline}, a całą kwotę ${druk.price.total} wpłacasz przelewem przed rozpoczęciem kursu.`,
      note: FIRMS_NOTE,
    },
  ],
  images: { hero: drukHero, heroAvif: avifSrcSet(drukHero800, drukHero1200, drukHeroFull, 1600), outcomes: drukOutcomes, instructor: null },
}

const indesign = {
  ...getShortCoursePage('indesign-zaawansowany'),
  lead: 'Kurs online dla osób, które składają publikacje wielostronicowe. W czterech spotkaniach pracujesz nad przygotowaniem do druku, automatyzacją i publikacjami interaktywnymi.',
  cardDescription: 'Usprawnij skład publikacji dzięki stylom i GREP. Pracuj z grafiką oraz przygotuj dokumenty do drukowania.',
  hours: 16,
  place: 'online',
  dates: '15, 16, 22 i 23 stycznia 2027',
  datesShort: '15, 16, 22 i 23.01.2027',
  deadline: '10.01.2027',
  price: { total: '850 zł', unit: 'brutto' },
  certificate: { title: 'Certyfikat ukończenia', note: 'Z hologramem Publishing School' },
}

const INDESIGN = {
  ...indesign,
  terms: [`${indesign.datesShort} · online`],
  scheduleLead: `Cztery spotkania online na żywo: piątki 15 i 22.01.2027 od 17:30 do 20:00 oraz soboty 16 i 23.01 od 9:00 do 13:15. Zgłoszenia i wpłaty do ${indesign.deadline}.`,
  proof: [
    { title: `${indesign.hours} godz. dyd.`, description: 'Jedna godzina trwa 45 minut' },
    { title: '4 spotkania', description: 'Pracujesz we własnym InDesignie' },
    { title: indesign.price.total, description: 'Cena brutto za cały kurs' },
    { title: indesign.certificate.title, description: indesign.certificate.note },
  ],
  audience: {
    // to be confirmed with the school: the level of knowledge required at entry
    title: 'InDesign zaawansowany',
    lead: 'Dla osób, które znają InDesigna i chcą sprawniej składać większe publikacje oraz przygotowywać je do druku i do sieci.',
    items: [
      {
        icon: menuBookIcon,
        title: 'Składasz publikacje wielostronicowe',
        description: 'Pogłębisz pracę nad książkami, katalogami i broszurami.',
      },
      {
        icon: printAddIcon,
        title: 'Przygotowujesz pliki do druku',
        description: 'Sprawdzisz dokument w Preflight, w podglądzie separacji i w ustawieniach eksportu do PDF.',
      },
      {
        icon: screenshotMonitorIcon,
        title: 'Tworzysz publikacje cyfrowe',
        description: 'Dodasz elementy interaktywne, wyeksportujesz e-pub i zbudujesz formularz PDF.',
      },
      {
        icon: rocketLaunchIcon,
        title: 'Chcesz przyspieszyć pracę',
        description: 'Poznasz korespondencję seryjną, atrybuty obiektów i układ elastyczny (Flex Layout).',
      },
    ],
  },
  outcomes: {
    description: 'Na zajęciach pracujesz na plikach ćwiczeniowych. Każdy temat sprawdzasz w praktyce, we własnym InDesignie.',
    items: [
      'Sprawdzisz dokument i przygotujesz go do druku: Preflight, separacje, pakiet i ustawienia PDF.',
      'Połączysz dane z szablonem w korespondencji seryjnej.',
      'Zaprojektujesz okładkę książki i impozycję broszury.',
      'Przygotujesz publikację interaktywną: e-pub i formularz PDF.',
    ],
  },
  program: {
    heading: 'Cztery spotkania w InDesignie',
    lead: 'Zaczynasz od ustalenia potrzeb grupy. Potem przechodzisz przez przygotowanie plików do druku, automatyzację składu i publikacje cyfrowe.',
    modules: [
      {
        title: '1. Przygotowanie do druku',
        description: 'Sprawdzasz, jak poprawnie przygotować i wyeksportować dokument do drukarni.',
        listTitle: 'Na zajęciach',
        items: [
          'Ustalasz z prowadzącą, czego potrzebuje grupa',
          'Pakietujesz dokument',
          'Ustawiasz atrybuty obiektów',
          'Sprawdzasz podgląd separacji',
          'Kontrolujesz plik w Preflight',
          'Dobierasz ustawienia eksportu do PDF',
        ],
      },
      {
        title: '2. Skład i automatyzacja',
        description: 'Przyspieszasz pracę nad większymi publikacjami i przygotowujesz je do wydania w druku.',
        listTitle: 'Na zajęciach',
        items: [
          'Łączysz dane z szablonem w korespondencji seryjnej',
          'Projektujesz okładkę książki',
          'Dostosowujesz układ publikacji do innego formatu',
          'Przygotowujesz impozycję broszury',
          'Przekształcasz kształty poleceniem Convert Shape',
        ],
      },
      {
        title: '3. Publikacje interaktywne',
        description: 'Przygotowujesz publikację do czytania na ekranie i do wypełniania formularzy.',
        listTitle: 'Na zajęciach',
        items: [
          'Prowadzisz interaktywną korektę',
          'Dodajesz elementy interaktywne',
          'Eksportujesz e-pub',
          'Tworzysz formularze PDF',
          'Układasz strony za pomocą Flex Layout',
          'Podsumowujesz kurs',
        ],
      },
    ],
  },
  instructor: {
    label: 'Prowadząca',
    name: 'mgr Ludmiła Mikołajczyk',
    // to be confirmed with the school: the class platform (the announcement only says "online")
    description:
      'Graficzka DTP, specjalizuje się w publikacjach wielostronicowych. Prowadzi zajęcia online i przed kursem przesyła uczestnikom link do spotkania.',
    items: [
      'Pracujesz we własnym InDesignie, razem z prowadzącą, na żywo.',
      'Dostajesz pliki ćwiczeniowe do pracy na zajęciach.',
    ],
  },
  includes: [
    `${indesign.hours} godzin dydaktycznych zajęć online.`,
    'Pliki ćwiczeniowe do pracy w InDesignie.',
    'Certyfikat z hologramem Publishing School, wysyłany pocztą.',
  ],
  faq: [
    {
      question: 'Jakie materiały dostanę na kursie?',
      answer: 'Dostajesz pliki ćwiczeniowe, na których pracujesz w trakcie zajęć.',
    },
    {
      question: 'Co trzeba przygotować do zajęć online?',
      answer:
        'Potrzebujesz komputera z własnym programem InDesign. Jeśli go nie masz, możesz zainstalować wersję próbną na 7 dni. Link do spotkania dostajesz przed kursem.',
    },
    {
      question: 'Ile trwa kurs i co oznacza godzina dydaktyczna?',
      answer: `Kurs to ${indesign.hours} godzin dydaktycznych w cztery dni: piątki 15 i 22.01.2027 oraz soboty 16 i 23.01. Jedna godzina dydaktyczna trwa 45 minut.`,
    },
    {
      question: 'Jak zapisać się na kurs InDesign zaawansowany?',
      answer: `Kliknij „Zapisz się na kurs” albo wypełnij formularz na tej stronie. Zgłoszenia i wpłaty przyjmujemy do ${indesign.deadline}, a całą kwotę ${indesign.price.total} wpłacasz przelewem przed rozpoczęciem kursu.`,
      note: FIRMS_NOTE,
    },
  ],
  images: { hero: indesignHero, heroAvif: avifSrcSet(indesignHero800, indesignHero1200, indesignHeroFull, 1600), outcomes: indesignOutcomes, instructor: null },
}

const barwa = {
  ...getShortCoursePage('zarzadzanie-barwa'),
  lead: 'Kurs online o tym, jak kolor przechodzi z ekranu na wydruk. Poznasz profile ICC, kalibrację monitora i zasady przygotowania plików do druku.',
  cardDescription: 'Oddaj do druku pliki bez niespodzianek w kolorze. Poznaj RGB i CMYK, profile ICC i proofing.',
  hours: 11,
  place: 'online',
  dates: '16 i 17 stycznia 2027',
  datesShort: '16 i 17.01.2027',
  // to be confirmed with the school: the announcement says "Monday 10.01.2027", but 10.01.2027 is a Sunday
  deadline: '10.01.2027',
  price: { total: '580 zł', unit: 'brutto' },
  certificate: { title: 'Certyfikat ukończenia', note: 'Z logo Publishing School' },
}

const BARWA = {
  ...barwa,
  terms: [`${barwa.datesShort} · online`],
  scheduleLead: `Dwa spotkania online na żywo: sobota 16.01.2027 od 8:30 do 13:30 oraz niedziela 17.01 od 8:30 do 12:45. Zgłoszenia i wpłaty do ${barwa.deadline}.`,
  proof: [
    { title: `${barwa.hours} godz. dyd.`, description: 'Jedna godzina trwa 45 minut' },
    { title: '2 dni zajęć', description: 'Pracujesz we własnych programach Adobe' },
    { title: barwa.price.total, description: 'Cena brutto za cały kurs' },
    { title: barwa.certificate.title, description: barwa.certificate.note },
  ],
  audience: {
    title: 'Zarządzanie barwą',
    lead: 'Dla osób, które przygotowują pliki do druku i chcą, żeby kolory z ekranu zgadzały się z wydrukiem.',
    items: [
      {
        icon: designServicesIcon,
        title: 'Projektujesz do druku',
        description: 'Zobaczysz, jak kolor zmienia się między monitorem, wydrukiem i próbnikiem PANTONE.',
      },
      {
        icon: printAddIcon,
        title: 'Przygotowujesz pliki dla drukarni',
        description: 'Poznasz wymagania normy ISO 12647-2, profile ICC, limit farby i budowę czerni.',
      },
      {
        icon: searchIcon,
        title: 'Poprawiasz pliki po uwagach drukarni',
        description: 'Nauczysz się rozpoznawać najczęstsze błędy w plikach do druku.',
      },
      {
        icon: monitorIcon,
        title: 'Pracujesz z kolorem na co dzień',
        description: 'Poznasz kalibrację monitora i sprawdzisz, jak programy Adobe zarządzają barwą.',
      },
    ],
  },
  outcomes: {
    description: 'Zajęcia łączą wiedzę o barwie z pracą w programach Adobe. Na końcu przygotowujesz plik tak, jak wymaga drukarnia.',
    items: [
      'Zrozumiesz, jak człowiek postrzega barwę i czym różnią się RGB, LAB i CMYK.',
      'Poznasz kalibrację monitora i profile ICC.',
      'Ustawisz limit farby i budowę czerni zgodnie z zasadami druku.',
      'Przygotujesz plik PDF i sprawdzisz go w Acrobacie (preflight) przed wysłaniem do drukarni.',
    ],
  },
  program: {
    heading: 'Od barwy do pliku dla drukarni',
    lead: 'Zaczynasz od tego, jak widzimy kolor, a kończysz na gotowym pliku do druku.',
    modules: [
      {
        title: '1. Barwa i jej opis',
        description: 'Porządkujesz podstawy: czym jest barwa i jak opisują ją różne modele kolorów.',
        listTitle: 'Na zajęciach',
        items: [
          'Poznajesz sposób postrzegania barwy',
          'Porównujesz modele RGB, LAB i CMYK',
          'Kalibrujesz monitor',
          'Używasz próbników PANTONE',
        ],
      },
      {
        title: '2. Standardy i profile',
        description: 'Poznajesz zasady, według których drukarnie przewidują wygląd koloru na wydruku.',
        listTitle: 'Na zajęciach',
        items: [
          'Poznajesz normę ISO 12647-2',
          'Pracujesz z profilami ICC',
          'Oceniasz wydruki próbne (proofy)',
        ],
      },
      {
        title: '3. Plik dla drukarni',
        description: 'Przygotowujesz plik do druku i sprawdzasz go przed wysłaniem.',
        listTitle: 'Na zajęciach',
        items: [
          'Ustawiasz limit farby i budowę czerni',
          'Kontrolujesz plik w Acrobacie (preflight)',
          'Przygotowujesz pliki do druku w programach Adobe',
          'Poznajesz najczęstsze błędy w plikach',
        ],
      },
    ],
  },
  instructor: {
    label: 'Prowadzący',
    name: 'mgr Mirosław Klotzer',
    description:
      'Prowadzi zajęcia o zarządzaniu barwą i kierowaniu poprawnych plików do druku. Zajęcia odbywają się online na żywo, a przed kursem dostajesz link do spotkania na Jitsi.',
    items: [
      'Pracujesz we własnych programach Adobe, razem z prowadzącym, na żywo przez Jitsi.',
      'Uczysz się w grupie do pięciu osób.',
    ],
  },
  includes: [
    `${barwa.hours} godzin dydaktycznych zajęć online.`,
    'Zajęcia w grupie do pięciu osób.',
    'Certyfikat z logo Publishing School, wysyłany pocztą.',
  ],
  faq: [
    {
      question: 'Ile osób jest w grupie?',
      answer: 'W grupie jest od trzech do pięciu osób. Kurs rusza, gdy zapisze się co najmniej trzy osoby.',
    },
    {
      question: 'Co trzeba przygotować do zajęć online?',
      answer:
        'Potrzebujesz komputera z własnymi programami Photoshop, Illustrator i InDesign. Jeśli ich nie masz, możesz zainstalować wersje próbne. Link do spotkania na Jitsi dostajesz przed kursem.',
    },
    {
      question: 'Ile trwa kurs i co oznacza godzina dydaktyczna?',
      answer: `Kurs to ${barwa.hours} godzin dydaktycznych w dwa dni: sobota 16.01.2027 i niedziela 17.01. Jedna godzina dydaktyczna trwa 45 minut.`,
    },
    {
      question: 'Jak zapisać się na kurs Zarządzanie barwą?',
      answer: `Kliknij „Zapisz się na kurs” albo wypełnij formularz na tej stronie. Zgłoszenia i wpłaty przyjmujemy do ${barwa.deadline}, a całą kwotę ${barwa.price.total} wpłacasz przelewem przed rozpoczęciem kursu.`,
      note: FIRMS_NOTE,
    },
  ],
  images: { hero: barwaHero, heroAvif: avifSrcSet(barwaHero800, barwaHero1200, barwaHeroFull, 1600), outcomes: barwaOutcomes, instructor: null },
}

const SHORT_COURSE_CONTENT = [BLENDER, DRUK, INDESIGN, BARWA]

export const getShortCourse = (slug) => SHORT_COURSE_CONTENT.find((course) => course.slug === slug)
