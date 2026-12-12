import ShortCoursePricing from '@/site/sections/offer/ShortCoursePricing.jsx'
import ShortCourseFaq from '@/site/sections/offer/ShortCourseFaq.jsx'
import ShortCourseContact from '@/site/sections/contact/ShortCourseContact.jsx'

/**
 * Blok „Oferta i zapisy”: cena, FAQ i sekcja kontaktu z formularzem zapisu (`title` kursu i `terms` do wyboru). Zwraca fragment (bez własnego elementu),
 * a kolejność sekcji jest ta sama co linków w ShortCourseAnchorNav.
 */
export default function ShortCourseOffer({ title, terms }) {
  return (
    <>
      <ShortCoursePricing />
      <ShortCourseFaq />
      <ShortCourseContact title={title} terms={terms} />
    </>
  )
}
