// Źródło zdjęcia: unsplash:58c1dnakdRQ (media/workspace-tablet-drawing w Figmie).
// Źródło zdjęcia: pixabay-2587219 (media/ui-website-gallery w Figmie).
import websiteGalleryMonitor from '@/assets/short-courses/website-gallery-monitor.jpg'
import workspaceTabletDrawing from '@/assets/short-courses/workspace-tablet-drawing.png'
import CourseListHero from '@/site/sections/hero/CourseListHero.jsx'
import CourseListSection from '@/site/sections/content/CourseListSection.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import CtaBanner from '@/site/sections/contact/CtaBanner.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { ABOUT_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'
import { SHORT_COURSES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Okruszki z Figmy („Strona główna › Kursy krótkie”); „Strona główna” dokłada PageBreadcrumb.
const BREADCRUMB = [
  { label: 'Kursy krótkie', href: SHORT_COURSES_PATH },
]

// Figma: Section / Media split (media=left, content=list), ta sama sekcja co SchoolIntro na stronie głównej,
// z własnym zdjęciem i punktami. Plakietka „Default” w makiecie to niewypełniony tekst zastępczy, więc jest
// „Publishing School” jak na stronie głównej. „Zobacz, jak uczymy” prowadzi na podstronę O szkole.
const INTRO = {
  image: workspaceTabletDrawing,
  badge: 'Publishing School',
  title: 'Uczymy praktycznie, od pierwszych zajęć',
  description:
    'Od 1998 roku przygotowujemy do pracy w zawodach graficznych. Nie prowadzimy wykładów: na każdych zajęciach pracujesz w programie nad konkretnym projektem.',
  items: [
    'Uczą doświadczeni praktycy: graficy, programiści, poligrafowie i projektanci.',
    'Online pracujesz na własnym komputerze, w Krakowie na komputerach Mac.',
    'Po kursie dostajesz certyfikat Publishing School.',
  ],
  cta: { label: CTA_LABELS.viewTeaching, href: ABOUT_PATH },
}

// Figma: Section / Media split (media=right, content=list-2col, bez przycisku). Plakietka „Default” to tekst
// zastępczy, więc jest „Kursy roczne” jak nad kursami rocznymi na stronie głównej. Treść z makiety.
const ANNUAL = {
  image: websiteGalleryMonitor,
  mediaSide: 'right',
  badge: 'Kursy roczne',
  title: 'Chcesz rozwijać się przez cały rok?',
  description:
    `Trwa nabór na kursy roczne ${ENROLLMENT_SEASON}. To 200 godzin nauki od podstaw do portfolio, w weekendy, online albo w Krakowie.`,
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
  primary: { label: CTA_LABELS.askTerm, href: '#contact' },
  secondary: { label: CTA_LABELS.viewAnnual, href: '/#long-courses' },
}

/**
 * Podstrona Lista kursów krótkich (Figma: Section / Hero): okruszki, Hero, lista kursów z filtrami,
 * MediaSplit, CtaFinal, CtaBanner (oferta dla firm, domyślna treść) i MediaSplit o kursach rocznych
 * (zdjęcie po prawej, lista w 2 kolumnach) oraz Contact z formularzem (z `?kurs=<slug>` nagłówek i wiadomość dotyczą kursu). Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function CourseList() {
  usePageTitle('Kursy grafiki komputerowej')

  // Karta kursu bez podstrony prowadzi tu z `?kurs=<slug>#contact`: formularz dostaje nazwę kursu w nagłówku
  // i w wiadomości. Nieznany slug jest ignorowany.
  const inquiry = SHORT_COURSES.find(({ slug }) => slug === new URLSearchParams(window.location.search).get('kurs'))

  return (
    <>
      <CourseListHero breadcrumb={BREADCRUMB} />
      <CourseListSection />
      {/* Figma: padding góra 48 px, dół 96 px (padding/section/y); domyślne py-12 MediaSplit daje 48 na dole. */}
      <CtaFinal {...CTA} />
      <MediaSplit {...INTRO} className="lg:pb-24" />
      {/* Figma: pod banerem padding góra 96 px (padding/section/y), dół 48 px (domyślny py-12). */}
      <MediaSplit {...ANNUAL} className="lg:pt-24" />
      <CtaBanner />
      {/* Globalna sekcja Contact (Figma: type=general, z oceną Google pod leadem), ostatnia przed stopką. */}
      <Contact
        showRating
        title={inquiry && `Zapytaj o kurs: ${inquiry.title}`}
        initialMessage={inquiry && `Dzień dobry, proszę o informację o najbliższym terminie kursu ${inquiry.title}.`}
      />
    </>
  )
}
