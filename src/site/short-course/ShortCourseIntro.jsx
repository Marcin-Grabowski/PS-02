import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import ShortCourseHero from '@/site/short-course/ShortCourseHero.jsx'
import ShortCourseSocialProof from '@/site/short-course/ShortCourseSocialProof.jsx'

/** Blok „Wprowadzenie”: okruszki, Hero i Social proof. Zwraca fragment (bez własnego elementu). */
export default function ShortCourseIntro({ course, breadcrumb }) {
  return (
    <>
      <PageBreadcrumb items={breadcrumb} />
      <ShortCourseHero course={course} />
      <ShortCourseSocialProof course={course} />
    </>
  )
}
