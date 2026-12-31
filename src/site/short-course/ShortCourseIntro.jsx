import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import ShortCourseHero from '@/site/short-course/ShortCourseHero.jsx'
import ShortCourseSocialProof from '@/site/short-course/ShortCourseSocialProof.jsx'

/** The "intro" block: breadcrumbs, Hero and Social proof. Returns a fragment (no element of its own). */
export default function ShortCourseIntro({ course, breadcrumb }) {
  return (
    <>
      <PageBreadcrumb items={breadcrumb} hero />
      <ShortCourseHero course={course} />
      <ShortCourseSocialProof course={course} />
    </>
  )
}
