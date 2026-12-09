import cubeIcon from '@/assets/icons/deployed-code.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import searchIcon from '@/assets/icons/search.svg'
import workIcon from '@/assets/icons/work.svg'
import learnMedia from '@/assets/kurs-krotki/learn-media.jpg'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import ShortCourseAnchorNav from '@/site/sections/layout/ShortCourseAnchorNav.jsx'
import ShortCourseHero from '@/site/sections/hero/ShortCourseHero.jsx'
import CourseAudience from '@/site/sections/content/CourseAudience.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import ShortCourseSection from '@/site/sections/content/ShortCourseSection.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { HOME_PATH, SHORT_COURSE_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'

// Treść z Figmy (Section / Hero, wariant kursu krótkiego). Gdy kursy krótkie dostaną własne dane,
// tytuł i lead przeniosą się do pliku z danymi, a strona dostanie `slug` jak CoursePage.
const TITLE = 'Blender 3D od podstaw'
const LEAD =
  'Kurs online dla początkujących. W trzy dni budujesz scenę 3D: model, tekstury, światło i render do portfolio.'

const BREADCRUMB = [
  { label: 'Strona główna', href: HOME_PATH },
  { label: 'Kursy krótkie', href: SHORT_COURSES_PATH },
  { label: TITLE, href: SHORT_COURSE_PATH },
]

// Figma: Section / Audience. Nagłówek w makiecie używa krótszej nazwy („kurs Blender 3D”), stąd osobny `title`.
const AUDIENCE = {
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
}

// Figma: Section / Media split (media=left, content=list), jak CourseLearn w kursie rocznym. W Figmie plakietka
// ma tekst zastępczy „Default”, więc jest nazwa linku z menu kotwic. Zdjęcie (unsplash:rdMVDnroASk, media/3d-car-render
// w Figmie) zmniejszone do 1600 px szerokości. Sekcja ma 48 px paddingu u góry, więc anchor-top zostawia po
// przewinięciu miejsce pod nagłówkiem i paskiem menu; padding dolny to 96 px od lg (padding/section/y).
const LEARN = {
  id: 'czego-sie-nauczysz',
  className: 'anchor-top-28 lg:pb-24',
  image: learnMedia,
  badge: 'Czego się nauczysz',
  title: 'Czego nauczysz się na kursie?',
  description:
    'Na zajęciach przejdziesz przez proces tworzenia obrazu 3D. Każdy etap programu wykorzystasz w praktyce.',
  items: [
    'Zbudujesz model low poly o niewielkiej liczbie wielokątów.',
    'Nadasz powierzchniom wygląd za pomocą materiałów i tekstur.',
    'Ustawisz światło i wybierzesz kadr.',
    'Przygotujesz render, czyli gotowy obraz sceny.',
  ],
}

/**
 * Wzór podstrony kursu krótkiego (Figma: Page / Kurs krótki — wzór): okruszki, Hero, menu kotwic, Dla kogo,
 * Czego się nauczysz i pusta sekcja na dalszą treść. Zwraca same sekcje (bez <main>); menu kotwic jest przypięte (sticky),
 * więc zostaje bezpośrednim dzieckiem <main>, jak w CoursePage. W makiecie między Hero a menu jest jeszcze
 * Social proof, którego tu na razie nie ma. Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function ShortCoursePage() {
  usePageTitle(`${TITLE} — kurs krótki | Publishing School`)

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} />
      <ShortCourseHero title={TITLE} lead={LEAD} />
      <ShortCourseAnchorNav />
      <CourseAudience {...AUDIENCE} />
      <MediaSplit {...LEARN} />
      <ShortCourseSection />

    </>
  )
}
