import ShortCoursePricing from '@/site/sections/offer/ShortCoursePricing.jsx'
import ShortCourseFaq from '@/site/sections/offer/ShortCourseFaq.jsx'
import ShortCourseEnrollmentForm from '@/site/sections/content/ShortCourseEnrollmentForm.jsx'

/**
 * Blok „Oferta i zapisy”: cena, FAQ i formularz (na razie pusty). Zwraca fragment (bez własnego elementu),
 * a kolejność sekcji jest ta sama co linków w ShortCourseAnchorNav.
 */
export default function ShortCourseOffer() {
  return (
    <>
      <ShortCoursePricing />
      <ShortCourseFaq />
      <ShortCourseEnrollmentForm />
    </>
  )
}
