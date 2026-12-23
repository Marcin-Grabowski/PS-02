import { Badge } from '@/components/ui/badge.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import { ANNUAL_PRICE, ENROLLMENT_END_YEAR, ENROLLMENT_START_YEAR } from '@/site/enrollment.js'
import { FUNDING_PATH } from '@/site/routes.js'
import { PricingAnnualPayment } from '@/components/ui/pricing-annual-payment.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'

// The amounts are in enrollment.js. The content is shared by the annual courses; in the "Cena obejmuje" list, which
// defaults to the Web Designer UI/UX course, other courses swap two points (annualIncludes).
const PAYMENTS = [
  {
    value: 'raty',
    tab: 'Raty 0%',
    title: 'Płatność w ratach',
    price: ANNUAL_PRICE.monthly,
    unit: ANNUAL_PRICE.monthlyUnit,
    note: ANNUAL_PRICE.monthlyNote,
  },
  {
    value: 'calosc',
    tab: 'Płatność jednorazowa',
    title: 'Cena całego kursu',
    price: ANNUAL_PRICE.total,
    note: 'Płatność jednorazowa za cały kurs',
  },
]

/** The "Cena obejmuje" list; [learning, portfolio] are the two course-specific points. */
export const annualIncludes = ([learning, portfolio]) => ({
  title: 'Cena obejmuje:',
  items: [
    learning,
    '200 godzin praktycznych zajęć.',
    portfolio,
    'Konsultacje i prezentację projektu w module Portfolio.',
    'Dyplom PL/EN z suplementem i zaświadczenie MEN.',
  ],
})

const INCLUDES = annualIncludes([
  'Naukę projektowania i tworzenia stron od podstaw.',
  'Pracę nad portfolio web designera.',
])

// Sign-up leads to the form named in the anchor menu ("Formularz"), and the second button to the funding page.
const ENROLL = {
  label: 'Zapisz się na kurs',
  href: '#enrollment-form',
  note: 'Wystawiamy faktury dla osób prywatnych i firm.',
}

const FUNDING = {
  title: 'Możliwe dofinansowanie',
  description:
    'Osoby bezrobotne i pracujące mogą ubiegać się w WUP o zwrot kosztów nauki. Szkoła jest w Rejestrze Instytucji Szkoleniowych (nr 2.12/00188/2021).',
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

const HEADING = 'Cena i organizacja kursu'
const LEAD =
  `Zajęcia w soboty i niedziele, dwa razy w miesiącu, od końca września ${ENROLLMENT_START_YEAR} do końca czerwca ${ENROLLMENT_END_YEAR}. Online na żywo z grupą albo w Krakowie, w tej samej cenie.`

/**
 * Figma: Section / Pricing with the Pricing / Annual payment component. The default content is an annual course; a
 * short course passes its own props (a single payment, so no tabs):
 * - `id` (anchor menu target; "pricing" by default, as in CourseAnchorNav), `lead`;
 * - `payments`, `includes`, `enroll`, `funding`: data for PricingAnnualPayment.
 * 48 px padding top and bottom, and anchor-top puts the content about 160 px below the top of the window (below
 * the header and menu bar): 112 + 48 px padding.
 */
export default function CoursePricing({
  id = 'pricing',
  lead = LEAD,
  payments = PAYMENTS,
  includes = INCLUDES,
  enroll = ENROLL,
  funding = FUNDING,
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="section-gutter flex anchor-top-28 flex-col items-center bg-page py-12"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex w-full max-w-210.5 flex-col items-start gap-4 text-foreground sm:items-center sm:text-center">
          <Badge variant="ghost" color="neutral">
            Cena i organizacja
          </Badge>
          <h2 id={`${id}-title`} className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing) text-balance">
            {HEADING}
          </h2>
          <p className="max-w-156 text-body-md">{lead}</p>
        </div>
        <PricingAnnualPayment payments={payments} includes={includes} enroll={enroll} funding={funding} />
      </div>
    </section>
  )
}
