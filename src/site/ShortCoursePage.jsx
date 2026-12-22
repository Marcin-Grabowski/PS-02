import ShortCourseIntro from '@/site/short-course/ShortCourseIntro.jsx'
import ShortCourseAnchorNav from '@/site/short-course/ShortCourseAnchorNav.jsx'
import ShortCourseContent from '@/site/short-course/ShortCourseContent.jsx'
import ShortCourseOffer from '@/site/short-course/ShortCourseOffer.jsx'
import EnrollmentBar from '@/site/sections/layout/EnrollmentBar.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { SHORT_COURSES_PATH, shortCoursePath } from '@/site/routes.js'
import NotFound from '@/site/NotFound.jsx'
import { getShortCourse } from '@/site/short-course-content.js'
import { findShortCourse } from '@/site/short-course-pages.js'

/**
 * Wzór podstrony kursu krótkiego (Figma: Page / Kurs krótki — wzór), złożony z trzech bloków (folder short-course/)
 * i menu kotwic między pierwszym a drugim. Treść kursu o danym `slug` jest w short-course-content.js, jak
 * w CoursePage. Menu zostaje poza blokami, bo jako przypięte (sticky) musi być bezpośrednim dzieckiem <main>;
 * bloki są fragmentami, więc tego nie zmieniają. Zwraca same sekcje (bez <main>), a okruszki są pierwszym
 * elementem strony. Tytuł karty (WCAG 2.4.2 A) ustawia useSeo.
 */
function ShortCourseView({ slug }) {
  const course = getShortCourse(slug)
  useSeo(shortCoursePath(slug), { title: `${course.title} – kurs krótki`, description: `${course.title}: kurs krótki w Publishing School. Sprawdź program, termin i cenę.` })

  const breadcrumb = [
    { label: 'Kursy krótkie', href: SHORT_COURSES_PATH },
    { label: course.title, href: shortCoursePath(slug) },
  ]

  return (
    <>
      <ShortCourseIntro course={course} breadcrumb={breadcrumb} />
      <ShortCourseAnchorNav course={course} />
      <ShortCourseContent course={course} />
      <ShortCourseOffer course={course} />
      <EnrollmentBar
        price={`${course.price.total} ${course.price.unit}`}
        note={`${course.hours} godz. · ${course.place}`}
      />
    </>
  )
}

/** Strona kursu krótkiego dla adresu `pathname`; nieznany slug to 404. */
export default function ShortCoursePage({ pathname }) {
  const course = findShortCourse(pathname)
  return course ? <ShortCourseView slug={course.slug} /> : <NotFound />
}
