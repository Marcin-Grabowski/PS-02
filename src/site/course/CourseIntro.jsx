import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import CourseHero from '@/site/course/CourseHero.jsx'
import CourseSocialProof from '@/site/course/CourseSocialProof.jsx'

/**
 * Blok „Wprowadzenie” podstrony kursu: okruszki, hero i social proof. Zwraca fragment (bez własnego
 * elementu), więc sekcje zostają bezpośrednimi dziećmi <main>. Okruszki mają własne odstępy, dlatego
 * hero nie ma górnego paddingu.
 */
export default function CourseIntro({ title, lead, breadcrumb, image, imageAvif, focus }) {
  return (
    <>
      <PageBreadcrumb items={breadcrumb} />
      <CourseHero title={title} lead={lead} image={image} imageAvif={imageAvif} />
      <CourseSocialProof focus={focus} />
    </>
  )
}
