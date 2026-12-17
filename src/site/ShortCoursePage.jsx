import ShortCourseIntro from '@/site/short-course/ShortCourseIntro.jsx'
import ShortCourseAnchorNav from '@/site/sections/layout/ShortCourseAnchorNav.jsx'
import ShortCourseContent from '@/site/short-course/ShortCourseContent.jsx'
import ShortCourseOffer from '@/site/short-course/ShortCourseOffer.jsx'
import EnrollmentBar from '@/site/sections/layout/EnrollmentBar.jsx'
import { SHORT_PRICE } from '@/site/enrollment.js'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { SHORT_COURSE_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'

// Treść z Figmy (Section / Hero, wariant kursu krótkiego). Gdy kursy krótkie dostaną własne dane,
// tytuł i lead przeniosą się do pliku z danymi, a strona dostanie `slug` jak CoursePage.
const TITLE = 'Blender 3D od podstaw'
const LEAD =
  'Kurs online dla początkujących. W trzy dni budujesz scenę 3D: model, tekstury, światło i render do portfolio.'

// Terminy do wyboru w formularzu (Figma: Contact form, course-short); do czasu danych kursów krótkich.
const TERMS = ['18, 19 i 25.07.2026 · online']

const BREADCRUMB = [
  { label: 'Kursy krótkie', href: SHORT_COURSES_PATH },
  { label: TITLE, href: SHORT_COURSE_PATH },
]

/**
 * Wzór podstrony kursu krótkiego (Figma: Page / Kurs krótki — wzór), złożony z trzech bloków (folder short-course/)
 * i menu kotwic między pierwszym a drugim. Menu zostaje poza blokami, bo jako przypięte (sticky) musi być
 * bezpośrednim dzieckiem <main>; bloki są fragmentami, więc tego nie zmieniają. Zwraca same sekcje (bez <main>),
 * a okruszki są pierwszym elementem strony. Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function ShortCoursePage() {
  usePageTitle(`${TITLE} — kurs krótki`)

  return (
    <>
      <ShortCourseIntro title={TITLE} lead={LEAD} breadcrumb={BREADCRUMB} />
      <ShortCourseAnchorNav />
      <ShortCourseContent />
      <ShortCourseOffer title={TITLE} terms={TERMS} />
      <EnrollmentBar price={`${SHORT_PRICE.total} ${SHORT_PRICE.unit}`} note={SHORT_PRICE.barNote} />
    </>
  )
}
