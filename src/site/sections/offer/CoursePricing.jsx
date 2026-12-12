import { Badge } from '@/components/ui/badge.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import { ENROLLMENT_END_YEAR, ENROLLMENT_START_YEAR } from '@/site/enrollment.js'
import { FUNDING_PATH } from '@/site/routes.js'
import { PricingAnnualPayment } from '@/components/ui/pricing-annual-payment.jsx'

// Spacje w kwotach są niełamliwe (U+00A0), żeby „739 zł” i „8 129 zł” nie rozchodziły się na dwie linie.
// Treść jest na razie wspólna dla wszystkich czterech kursów rocznych (jak reszta CourseHero), a lista
// „Cena obejmuje” pochodzi z kursu Web Designer UI/UX.
const PAYMENTS = [
  {
    value: 'raty',
    tab: 'Raty 0%',
    title: 'Płatność w ratach',
    price: '739 zł',
    unit: '/ miesiąc',
    note: '11 rat 0% · razem 8 129 zł',
  },
  {
    value: 'calosc',
    tab: 'Płatność jednorazowa',
    title: 'Cena całego kursu',
    price: '8 129 zł',
    note: 'Płatność jednorazowa za cały kurs',
  },
]

const INCLUDES = {
  title: 'Cena obejmuje:',
  items: [
    'Naukę projektowania i tworzenia stron od podstaw.',
    '200 godzin praktycznych zajęć.',
    'Pracę nad portfolio web designera.',
    'Konsultacje i prezentację projektu w module Portfolio.',
    'Dyplom PL/EN z suplementem i zaświadczenie MEN.',
  ],
}

// Zapis prowadzi do formularza z menu kotwic („Formularz”), a drugi przycisk do strony dofinansowania.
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
      Zapytaj sekretariat: <ContactLink href={PHONES[0].href}>{PHONES[0].label}</ContactLink>
    </>
  ),
}

const HEADING = 'Cena i organizacja kursu'
const LEAD =
  `Zajęcia w soboty i niedziele, dwa razy w miesiącu, od końca września ${ENROLLMENT_START_YEAR} do końca czerwca ${ENROLLMENT_END_YEAR}. Online na żywo z grupą albo w Krakowie, w tej samej cenie.`

/**
 * Figma: Section / Pricing z komponentem Pricing / Annual payment. Domyślna treść to kurs roczny;
 * kurs krótki podaje własne propsy (jedna płatność, więc bez zakładek):
 * - `id` (cel linku w menu kotwic; domyślnie „cena” z CourseAnchorNav), `lead`;
 * - `payments`, `includes`, `enroll`, `funding`: dane dla PricingAnnualPayment.
 * Padding 48 px u góry i na dole, a anchor-top ustawia treść ok. 160 px pod górą okna (pod nagłówkiem
 * i paskiem menu): 112 + 48 px paddingu.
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
        <div className="flex max-w-210.5 flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" size="sm" color="important" className="font-normal">
            Cena i organizacja
          </Badge>
          <h2 id={`${id}-title`} className="text-h2 text-balance">
            {HEADING}
          </h2>
          <p className="max-w-156 text-body-md">{lead}</p>
        </div>
        <PricingAnnualPayment payments={payments} includes={includes} enroll={enroll} funding={funding} />
      </div>
    </section>
  )
}
