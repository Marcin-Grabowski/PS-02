import CourseIntro from '@/site/course/CourseIntro.jsx'
import CourseAnchorNav from '@/site/sections/layout/CourseAnchorNav.jsx'
import CourseContent from '@/site/course/CourseContent.jsx'
import CourseOffer from '@/site/course/CourseOffer.jsx'
import EnrollmentBar from '@/site/sections/layout/EnrollmentBar.jsx'
import { ANNUAL_PRICE } from '@/site/enrollment.js'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { getLongCourse } from '@/site/long-courses.js'
import { getLongCourseContent } from '@/site/long-course-content.js'
import { longCoursePath } from '@/site/routes.js'

/**
 * Wzór podstrony kursu rocznego (Figma): jedna strona dla wszystkich czterech kursów, z osobnym tytułem i wprowadzeniem dla każdego kursu. Gdy któryś kurs dostanie własny układ lub treść,
 * dostaje własny plik w site/ i wpis w App.jsx. Wzór składa się z trzech bloków (folder course/) i menu
 * kotwic między pierwszym a drugim. Menu zostaje poza blokami, bo jako przypięte (sticky) musi być
 * bezpośrednim dzieckiem <main>; bloki są fragmentami, więc tego nie zmieniają. Wzór zwraca same
 * sekcje (bez <main>), a okruszki są pierwszym elementem strony, jak w Figmie.
 * Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function CoursePage({ slug }) {
  const { title, lead, category } = getLongCourse(slug)
  const { images, focus, includes, beginnerAnswer } = getLongCourseContent(slug)
  usePageTitle(`${title} — kurs roczny`)
  const breadcrumb = [
    // Strona „Kursy roczne” jeszcze nie istnieje: element jest nieaktywny (disabled) na pokaz.
    { label: 'Kursy roczne', disabled: true },
    { label: title, href: longCoursePath(slug) },
  ]

  return (
    <>
      <CourseIntro title={title} lead={lead} breadcrumb={breadcrumb} image={images?.hero} focus={focus} />
      <CourseAnchorNav />
      <CourseContent title={title} slug={slug} />
      <CourseOffer title={title} category={category} includes={includes} beginnerAnswer={beginnerAnswer} />
      <EnrollmentBar price={`${ANNUAL_PRICE.monthly} ${ANNUAL_PRICE.monthlyUnit}`} note={ANNUAL_PRICE.monthlyNote} />
    </>
  )
}
