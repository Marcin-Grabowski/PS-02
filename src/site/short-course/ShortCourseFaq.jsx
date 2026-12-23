import Faq from '@/site/sections/content/Faq.jsx'
import { FOR_COMPANIES_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Figma: Section / Text + accordion (6961:34991). The course questions and answers are in short-course-content.js.
const FAQ = {
  title: 'Przed pierwszymi zajęciami',
  description: 'Sprawdź, jak przygotować się do udziału w kursie.',
  cta: { label: CTA_LABELS.askOffice, href: '#enrollment-form' },
}

/** Answer with `note` and a link to the company offer appended (courses that have it). */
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

/** FAQ section of a short course: the global Faq pattern with the course questions. The id "faq" is the target of a
   link in ShortCourseAnchorNav. */
export default function ShortCourseFaq({ course }) {
  return <Faq id="faq" className="anchor-top-28" {...FAQ} items={course.faq.map(withNote)} />
}
