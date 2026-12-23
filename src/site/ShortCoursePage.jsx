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
 * Short course page template (Figma: Page / Kurs krótki — wzór), made of three blocks (short-course/ folder) and
 * an anchor menu between the first and second. The content of the course with the given `slug` is in
 * short-course-content.js, as in CoursePage. The menu stays outside the blocks because, being sticky, it must be a
 * direct child of <main>; the blocks are fragments, so they do not change that. Returns only sections (no <main>),
 * and breadcrumbs are the first element of the page. The tab title (WCAG 2.4.2 A) is set by useSeo.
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

/** Short course page for `pathname`; an unknown slug is a 404. */
export default function ShortCoursePage({ pathname }) {
  const course = findShortCourse(pathname)
  return course ? <ShortCourseView slug={course.slug} /> : <NotFound />
}
