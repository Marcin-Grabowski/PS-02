import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import { FUNDING_PATH } from '@/site/routes.js'
import CoursePricing from '@/site/sections/offer/CoursePricing.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Figma: Section / Pricing (7694:65645). A short course has a single payment for the whole, so no tabs. Amount, hours
// and class description come from short-course-content.js.
const ENROLL = {
  label: 'Zapisz się na kurs',
  href: '#enrollment-form',
  note: 'Wystawiamy faktury dla osób prywatnych i firm.',
}

const FUNDING = {
  title: 'Możliwe dofinansowanie',
  description:
    'Kurs możesz opłacić z bonu szkoleniowego z urzędu pracy, z KFS przez pracodawcę albo z nieoprocentowanej pożyczki na kształcenie.',
  listTitle: 'Przed złożeniem wniosku:',
  items: [
    'Sprawdź warunki programu w swoim urzędzie pracy.',
    'Potwierdź możliwość sfinansowania wybranego kursu.',
    'Zapytaj o wymagane dokumenty i terminy wniosku.',
    'Ustal zasady płatności przed rozpoczęciem zajęć.',
  ],
  label: 'Sprawdź możliwości dofinansowania',
  href: FUNDING_PATH,
  note: (
    <>
      {CTA_LABELS.askOffice}: <ContactLink href={PHONES[0].href}>{PHONES[0].label}</ContactLink>
    </>
  ),
}

/** Price and organization of a short course: CoursePricing with the Figma copy. The id "pricing" (CoursePricing's
   default) is the target of a link in ShortCourseAnchorNav. */
export default function ShortCoursePricing({ course }) {
  const payments = [
    {
      value: 'calosc',
      title: 'Cena całego kursu',
      price: course.price.total,
      unit: course.price.unit,
      note: 'Cała kwota przed rozpoczęciem kursu',
    },
  ]
  const includes = { title: 'W cenie otrzymujesz:', items: course.includes }

  return (
    <CoursePricing
      lead={course.scheduleLead}
      payments={payments}
      includes={includes}
      enroll={ENROLL}
      funding={FUNDING}
    />
  )
}
