import ShortCoursePricing from '@/site/short-course/ShortCoursePricing.jsx'
import ShortCourseFaq from '@/site/short-course/ShortCourseFaq.jsx'
import ShortCourseContact from '@/site/short-course/ShortCourseContact.jsx'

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
