import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import CourseHero from '@/site/sections/hero/CourseHero.jsx'
import CourseSocialProof from '@/site/sections/proof/CourseSocialProof.jsx'

/**
 * Blok „Wprowadzenie” podstrony kursu: okruszki, hero i social proof. Zwraca fragment (bez własnego
 * elementu), więc sekcje zostają bezpośrednimi dziećmi <main>. Okruszki mają własne odstępy, dlatego
 * hero nie ma górnego paddingu.
 */
export default function CourseIntro({ title, lead, breadcrumb, image, focus }) {
  return (
    <>
      <PageBreadcrumb items={breadcrumb} />
      <CourseHero title={title} lead={lead} image={image} />
      <CourseSocialProof focus={focus} />
    </>
  )
}
