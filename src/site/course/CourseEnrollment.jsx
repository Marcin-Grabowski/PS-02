import { Badge } from '@/components/ui/badge.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { SEKRETARIAT_EMAIL } from '@/lib/contact.js'

// The steps are shared by all four annual courses. The e-mail address is a link (rule from lib/contact.js), although
// in Figma it is plain text; it may break in the middle, because in the narrow card (from lg, 4 columns) it does not
// fit on one line.
const STEPS = [
  { number: 1, title: 'Formularz', description: 'Wypełniasz formularz zgłoszeniowy poniżej.' },
  {
    number: 2,
    title: 'Zdjęcia',
    description: (
      <>
        Wysyłasz mailem 2 zdjęcia legitymacyjne na{' '}
        <ContactLink href={`mailto:${SEKRETARIAT_EMAIL}`} className="whitespace-normal [overflow-wrap:anywhere]">
          {SEKRETARIAT_EMAIL}
        </ContactLink>
        .
      </>
    ),
  },
  {
    number: 3,
    title: 'Rozmowa wstępna',
    description: 'Umawiasz krótką rozmowę online przez Jitsi, mailowo lub telefonicznie.',
  },
  {
    number: 4,
    title: 'Pierwsze zajęcia',
    description: 'Podpisujesz umowę o naukę i wnosisz opłatę startową.',
  },
]

/**
 * Figma: Section / Enrollment steps (the Section / Cards: basic variant, 4 columns, like CourseAudience; Card in
 * code is CardInfo with a number instead of an icon). 48 px top and bottom padding. Mobile (Figma 8511:3609): text
 * left aligned, h2 30/36, 1 column with a 16 px gap (2 columns from sm). The id "enrollment" is the target of the
 * seventh link in CourseAnchorNav; anchor-top leaves room below the page header and menu bar after scrolling (112
 * + 48 px padding).
 */
export default function CourseEnrollment({ category }) {
  return (
    <section
      id="enrollment"
      aria-labelledby="course-enrollment-title"
      className="section-gutter flex flex-col items-center py-12 anchor-top-28"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex w-full flex-col items-start gap-4 text-foreground sm:items-center sm:text-center">
          <Badge variant="ghost" color="neutral">
            Zapisy
          </Badge>
          <h2 id="course-enrollment-title" className="max-w-210.5 text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">
            Jak zapisać się na kurs roczny?
          </h2>
          <p className="max-w-156 text-body-md">
            Cztery kroki od formularza do pierwszych zajęć. Opłatę wnosisz dopiero po przyjęciu, na
            pierwszych zajęciach.
          </p>
        </div>

        <ol className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number} className="flex">
              <CardInfo background="white" category={category} {...step} className="w-full" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
