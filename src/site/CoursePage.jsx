import CourseIntro from '@/site/course/CourseIntro.jsx'
import CourseAnchorNav from '@/site/course/CourseAnchorNav.jsx'
import CourseContent from '@/site/course/CourseContent.jsx'
import CourseOffer from '@/site/course/CourseOffer.jsx'
import EnrollmentBar from '@/site/sections/layout/EnrollmentBar.jsx'
import { ANNUAL_PRICE } from '@/site/enrollment.js'
import { useSeo } from '@/hooks/useSeo.js'
import NotFound from '@/site/NotFound.jsx'
import { findLongCourse, getLongCourse } from '@/site/long-courses.js'
import { getLongCourseContent } from '@/site/long-course-content.js'
import { longCoursePath } from '@/site/routes.js'

/**
 * Annual course page template (Figma): one page for all four courses, with a separate title and lead for each.
 * When a course gets its own layout or content, it gets its own file in site/ and an entry in App.jsx. The
 * template is three blocks (course/ folder) and an anchor menu between the first and second. The menu stays
 * outside the blocks because, being sticky, it must be a direct child of <main>; the blocks are fragments, so they
 * do not change that. The template returns only sections (no <main>), and breadcrumbs are the first element of the
 * page, as in Figma. The tab title (WCAG 2.4.2 A) is set by useSeo.
 */
function CourseView({ slug }) {
  const { title, lead, category } = getLongCourse(slug)
  const { images, focus, includes, beginnerAnswer } = getLongCourseContent(slug)
  useSeo(longCoursePath(slug), { title: `${title} – kurs roczny`, description: lead })
  const breadcrumb = [
    // The "Kursy roczne" page does not exist yet: the item is disabled as a demonstration.
    { label: 'Kursy roczne', disabled: true },
    { label: title, href: longCoursePath(slug) },
  ]

  return (
    <>
      <CourseIntro title={title} lead={lead} breadcrumb={breadcrumb} image={images?.hero} imageAvif={images?.heroAvif} focus={focus} />
      <CourseAnchorNav />
      <CourseContent title={title} slug={slug} />
      <CourseOffer title={title} category={category} includes={includes} beginnerAnswer={beginnerAnswer} />
      <EnrollmentBar price={`${ANNUAL_PRICE.monthly} ${ANNUAL_PRICE.monthlyUnit}`} note={ANNUAL_PRICE.monthlyNote} />
    </>
  )
}

/** Annual course page for `pathname`; an unknown slug is a 404. The lookup is here, not in App.jsx, so that the
   course data stays in the page's chunk. */
export default function CoursePage({ pathname }) {
  const course = findLongCourse(pathname)
  return course ? <CourseView slug={course.slug} /> : <NotFound />
}
