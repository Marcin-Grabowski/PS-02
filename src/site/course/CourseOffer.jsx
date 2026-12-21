import CoursePricing, { annualIncludes } from '@/site/sections/offer/CoursePricing.jsx'
import CourseFaq from '@/site/course/CourseFaq.jsx'
import CourseEnrollment from '@/site/course/CourseEnrollment.jsx'
import CourseContact from '@/site/course/CourseContact.jsx'

/**
 * Blok „Oferta i zapisy”: cena, FAQ, jak się zapisać i formularz. Zwraca fragment (bez własnego
 * elementu), a kolejność sekcji jest ta sama co linków w CourseAnchorNav.
 */
export default function CourseOffer({ title, category, includes, beginnerAnswer }) {
  return (
    <>
      <CoursePricing includes={includes && annualIncludes(includes)} />
      <CourseFaq beginnerAnswer={beginnerAnswer} />
      <CourseEnrollment category={category} />
      <CourseContact title={title} />
    </>
  )
}
