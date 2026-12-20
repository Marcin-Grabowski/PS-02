import ShortCoursePricing from '@/site/sections/offer/ShortCoursePricing.jsx'
import ShortCourseFaq from '@/site/sections/offer/ShortCourseFaq.jsx'
import ShortCourseContact from '@/site/sections/contact/ShortCourseContact.jsx'

/**
 * Blok „Oferta i zapisy”: cena, FAQ i sekcja kontaktu z formularzem zapisu (tytuł i terminy kursu). Zwraca fragment (bez własnego elementu),
 * a kolejność sekcji jest ta sama co linków w ShortCourseAnchorNav.
 */
export default function ShortCourseOffer({ course }) {
  return (
    <>
      <ShortCoursePricing course={course} />
      <ShortCourseFaq course={course} />
      <ShortCourseContact title={course.title} terms={course.terms} />
    </>
  )
}
