// Źródło zdjęcia: unsplash:58c1dnakdRQ (media/workspace-tablet-drawing w Figmie).
// Źródło zdjęcia: pixabay-2587219 (media/ui-website-gallery w Figmie).
import websiteGalleryMonitor from '@/assets/kursy-krotkie/website-gallery-monitor.jpg'
import workspaceTabletDrawing from '@/assets/kursy-krotkie/workspace-tablet-drawing.png'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import CourseListHero from '@/site/sections/hero/CourseListHero.jsx'
import CourseListSection from '@/site/sections/content/CourseListSection.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import CtaBanner from '@/site/sections/contact/CtaBanner.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { ABOUT_PATH, HOME_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'

// Okruszki z Figmy („Strona główna › Kursy krótkie”).
const BREADCRUMB = [
  { label: 'Strona główna', href: HOME_PATH },
  { label: 'Kursy krótkie', href: SHORT_COURSES_PATH },
]

// Figma: Section / Media split (media=left, content=list), ta sama sekcja co SchoolIntro na stronie głównej,
// z własnym zdjęciem i punktami. Plakietka „Default” w makiecie to niewypełniony tekst zastępczy, więc jest
// „Publishing School” jak na stronie głównej. „Poznaj szkołę” prowadzi na podstronę O szkole.
const INTRO = {
  image: workspaceTabletDrawing,
  badge: 'Publishing School',
  title: 'Uczymy praktycznie, od pierwszych zajęć',
  description:
    'Od 1998 roku przygotowujemy do pracy w zawodach graficznych. Nie prowadzimy wykładów: na każdych zajęciach pracujesz w programie nad konkretnym projektem.',
  items: [
    'Uczą doświadczeni praktycy: graficy, programiści, poligrafowie i projektanci.',
    'Online pracujesz na własnym komputerze, w Krakowie na komputerach Mac.',
    'Po kursie dostajesz certyfikat z hologramem szkoły.',
  ],
  cta: { label: 'Poznaj szkołę', href: ABOUT_PATH },
}

// Figma: Section / Media split (media=right, content=list-2col, bez przycisku). Plakietka „Default” to tekst
// zastępczy, więc jest „Kursy roczne” jak nad kursami rocznymi na stronie głównej. Treść z makiety.
const ANNUAL = {
  image: websiteGalleryMonitor,
  mediaSide: 'right',
  badge: 'Kursy roczne',
  title: 'Chcesz rozwijać się przez cały rok?',
  description:
    'Trwa nabór na kursy roczne 2026/2027. To 200 godzin nauki od podstaw do portfolio, w weekendy, online albo w Krakowie.',
  items: ['Grafika 3D', 'Web Designer UI/UX', 'Grafika DTP', 'Graphic Designer', '200 godzin od podstaw', 'Dyplom PL/EN'],
  itemsColumns: 2,
}

// Wzór: CtaFinal ze strony głównej (węzeł Figmy z tą sekcją był niepoprawny, więc tytuł i opis są napisane tu,
// pod listę kursów krótkich; etykiety przycisków z makiety). Opis powtarza ofertę z FAQ Rekrutacji (lista
// rezerwowa, sekretariat). „Zapytaj o termin” przewija do formularza Contact na końcu tej strony, a ta strona
// nie ma kursów rocznych, więc drugi przycisk prowadzi na stronę główną.
const CTA = {
  title: 'Nie ma terminu, który Ci pasuje?',
  description:
    'Zapisz się na listę rezerwową albo napisz do sekretariatu. Damy znać, gdy pojawi się nowy termin. Dla grup i firm ustalamy go indywidualnie.',
  primary: { label: 'Zapytaj o termin', href: '#kontakt' },
  secondary: { label: 'Zobacz kursy roczne', href: '/#kursy-roczne' },
}

/**
 * Podstrona Lista kursów krótkich (Figma: Section / Hero): okruszki, Hero, pusta sekcja na listę kursów,
 * MediaSplit, CtaFinal, CtaBanner (oferta dla firm, domyślna treść) i MediaSplit o kursach rocznych
 * (zdjęcie po prawej, lista w 2 kolumnach) oraz Contact z formularzem. Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function CourseList() {
  usePageTitle('Kursy krótkie | Publishing School')

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} />
      <CourseListHero />
      <CourseListSection />
      {/* Figma: padding góra 48 px, dół 96 px (padding/section/y); domyślne py-12 MediaSplit daje 48 na dole. */}
      <MediaSplit {...INTRO} className="lg:pb-24" />
      <CtaFinal {...CTA} />
      <CtaBanner />
      {/* Figma: pod banerem padding góra 96 px (padding/section/y), dół 48 px (domyślny py-12). */}
      <MediaSplit {...ANNUAL} className="lg:pt-24" />
      {/* Globalna sekcja Contact (Figma: type=general, z oceną Google pod leadem), ostatnia przed stopką. */}
      <Contact showRating />
    </>
  )
}
