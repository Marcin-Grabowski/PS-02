import {
  ABOUT_PATH,
  ADMISSIONS_PATH,
  BLOG_PATH,
  COMPLAINTS_PATH,
  CONTACT_PATH,
  FACULTY_PATH,
  FOR_COMPANIES_PATH,
  FUNDING_PATH,
  GRADUATE_WORK_PATH,
  PRIVACY_PATH,
  SHORT_COURSES_PATH,
  blogPostPath,
  longCoursePath,
  shortCoursePath,
} from './routes.js'

/**
 * Page titles and meta descriptions (SEO), by URL. usePageTitle appends " | Publishing School" to the title, so
 * the title itself should be about 40 characters and the description 120–160. No prices or dates, so descriptions
 * do not go stale. The home page ("/") has the same text in index.html too: when changing one, change both.
 */
export const PAGE_META = {
  '/': {
    title: 'Kursy grafiki komputerowej w Krakowie',
    description: 'Kursy grafiki komputerowej online i w Krakowie: roczne od podstaw do portfolio i krótkie z jednego programu. Zajęcia na żywo z praktykami.',
  },
  [ABOUT_PATH]: {
    title: 'O szkole grafiki w Krakowie',
    description: 'Szkoła grafiki komputerowej w Krakowie od 1998 roku. Praktyczne zajęcia z grafiki 3D, web designu i DTP w grupach od 10 do 12 osób.',
  },
  [ADMISSIONS_PATH]: {
    title: 'Jak się zapisać na kurs grafiki',
    description: 'Zapis na kurs roczny w 4 krokach, opłata dopiero po przyjęciu. Na kurs krótki wystarczy formularz. Pomoc telefoniczna codziennie 9:00–20:00.',
  },
  [FUNDING_PATH]: {
    title: 'Dofinansowanie kursu grafiki: KFS, urząd',
    description: 'Kurs grafiki może opłacić urząd pracy, pracodawca z KFS, sponsor albo nieoprocentowana pożyczka. Sprawdź swoją ścieżkę finansowania.',
  },
  [FOR_COMPANIES_PATH]: {
    title: 'Szkolenia graficzne dla firm',
    description: 'Szkolenia z grafiki, DTP, projektowania stron i 3D dla zespołów, online lub w Krakowie. Program dopasowany do zadań firmy, bezpłatna wycena.',
  },
  [FACULTY_PATH]: {
    title: 'Kadra: praktycy grafiki i DTP',
    description: 'Poznaj wykładowców Publishing School: grafików, projektantów i poligrafów, którzy prowadzą zajęcia z DTP, web designu i grafiki 3D.',
  },
  [GRADUATE_WORK_PATH]: {
    title: 'Prace absolwentów',
    description: 'Projekty dyplomowe i prace z portfolio absolwentów Publishing School: grafika 3D, DTP, grafika reklamowa i web design.',
  },
  [CONTACT_PATH]: {
    title: 'Kontakt – szkoła grafiki w Krakowie',
    description: 'Zadzwoń, napisz albo przyjdź: ul. Kosynierów 15B w Krakowie. Odpowiemy na pytania o kursy, terminy i dofinansowanie.',
  },
  [SHORT_COURSES_PATH]: {
    title: 'Kursy krótkie z grafiki i DTP',
    description: 'Jeden temat, kilka dni nauki z praktykami i certyfikat na koniec. Kursy z DTP i druku, grafiki, 3D i web designu. Sprawdź najbliższe terminy.',
  },
  [BLOG_PATH]: {
    title: 'Blog o grafice, druku i 3D',
    description: 'Praktyczne artykuły o grafice, web designie, druku i grafice 3D, pisane przez ludzi, którzy uczą w Publishing School.',
  },
  [PRIVACY_PATH]: {
    title: 'Polityka prywatności',
    description: 'Zasady ochrony danych osobowych w Publishing School zgodnie z RODO: administrator danych, pliki cookies i Twoje prawa.',
  },
  [COMPLAINTS_PATH]: {
    title: 'Procedura reklamacyjna',
    description: 'Jak złożyć reklamację kursu w Publishing School: zgłoszenie listem lub e-mailem w ciągu 14 dni i pisemna odpowiedź szkoły.',
  },

  [longCoursePath('grafika-3d')]: {
    title: 'Kurs grafiki 3D, Kraków i online',
    description: 'Roczny kurs grafiki 3D od podstaw: Blender, Maya i Cinema 4D, modelowanie i animacja. Zajęcia na żywo online lub w Krakowie.',
  },
  [longCoursePath('grafika-dtp')]: {
    title: 'Kurs grafiki DTP, Kraków i online',
    description: 'Roczny kurs grafiki DTP: złożysz katalog w InDesignie, opracujesz zdjęcia i ilustracje i przygotujesz publikację do druku. Online lub w Krakowie.',
  },
  [longCoursePath('web-designer-ui-ux')]: {
    title: 'Kurs Web Designer UI/UX, Kraków i online',
    description: 'Roczny kurs web designu: badanie użytkowników, projektowanie interfejsów w Figmie, Webflow, WordPress, HTML i CSS. Online lub w Krakowie.',
  },
  [longCoursePath('graphic-designer')]: {
    title: 'Kurs Graphic Designer, Kraków i online',
    description: 'Roczny kurs grafiki reklamowej: kampanie do internetu i druku w Photoshopie i Illustratorze, teksty i animacja w After Effects. Online lub w Krakowie.',
  },

  [shortCoursePath('blender-3d-od-podstaw')]: {
    title: 'Kurs Blender 3D od podstaw online',
    description: 'Kurs Blendera dla początkujących: w trzy dni zbudujesz scenę 3D z modelem, teksturami i światłem i wykonasz render do portfolio.',
  },
  [shortCoursePath('techniki-drukowania')]: {
    title: 'Kurs technik drukowania online',
    description: 'Jak powstaje druk: techniki drukowania, praca drukarni, zamawianie wydruku i porównywanie ofert. Kurs online na żywo.',
  },
  [shortCoursePath('indesign-zaawansowany')]: {
    title: 'Kurs InDesign zaawansowany online',
    description: 'Kurs dla osób składających publikacje wielostronicowe: przygotowanie do druku, automatyzacja i publikacje interaktywne w InDesignie.',
  },
  [shortCoursePath('zarzadzanie-barwa')]: {
    title: 'Kurs zarządzania barwą online',
    description: 'Jak kolor przechodzi z ekranu na wydruk: profile ICC, kalibracja monitora i przygotowanie plików do druku. Kurs online.',
  },

  // Articles: only a shorter tab title and possibly a description; the H1 heading and body stay from blog-articles.js.
  [blogPostPath('projektowanie-opakowan-dlaczego-wyglad-produktu-ma-znaczenie')]: {
    title: 'Projektowanie opakowań – po co wygląd?',
  },
  [blogPostPath('dlaczego-ai-czasami-rysuje-nam-szesc-palcow')]: {
    title: 'Dlaczego AI rysuje sześć palców?',
    description: 'AI tworzy imponujące obrazy, a mimo to potrafi narysować dłoń z sześcioma palcami. Sprawdź, skąd biorą się takie błędy.',
  },
  [blogPostPath('grafika-2d-3d-i-projektowanie-stron-www-to-nadal-umiejetnosci-z-przyszloscia')]: {
    title: 'Grafika i web design a przyszłość',
  },
  [blogPostPath('male-nawyki-ktore-realnie-poprawiaja-jakosc-projektow-graficznych')]: {
    title: 'Nawyki, które poprawiają projekty',
    description: 'Lepsze projekty to nie tylko nowe narzędzia i tutoriale. Poznaj małe nawyki, które na co dzień realnie podnoszą jakość prac graficznych.',
  },
  [blogPostPath('przyszlosc-grafiki-3d-dokad-zmierzamy')]: {
    title: 'Przyszłość grafiki 3D',
  },
  [blogPostPath('jak-zbudowac-swoje-pierwsze-portfolio-graficzne')]: {
    title: 'Pierwsze portfolio graficzne',
    description: 'Chcesz zdobyć pierwsze zlecenia, staż albo pracę jako grafik? Zobacz, jak zbudować swoje pierwsze portfolio i co w nim pokazać.',
  },
}
