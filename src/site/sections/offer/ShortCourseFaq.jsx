import Faq from '@/site/sections/content/Faq.jsx'
import { FOR_COMPANIES_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Figma: Section / Text + accordion (6961:34991). Pytania i odpowiedzi kursu są w short-course-content.js.
const FAQ = {
  title: 'Przed pierwszymi zajęciami',
  description: 'Sprawdź, jak przygotować się do udziału w kursie.',
  cta: { label: CTA_LABELS.askOffice, href: '#enrollment-form' },
}

/** Odpowiedź z dopisanym `note` i linkiem do oferty dla firm (kursy, które go mają). */
const withNote = ({ answer, note, ...item }) => ({
  ...item,
  answer: note ? (
    <>
      {answer} {note}{' '}
      <a href={FOR_COMPANIES_PATH} className="underline decoration-from-font [text-underline-position:from-font]">
        Zobacz ofertę dla firm
      </a>
      .
    </>
  ) : (
    answer
  ),
})

/** Sekcja FAQ kursu krótkiego: globalny wzór Faq z pytaniami kursu. id „faq” to cel linku w ShortCourseAnchorNav. */
export default function ShortCourseFaq({ course }) {
  return <Faq id="faq" className="anchor-top-28" {...FAQ} items={course.faq.map(withNote)} />
}
