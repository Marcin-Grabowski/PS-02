import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import { SHORT_PRICE } from '@/site/enrollment.js'
import { FUNDING_PATH } from '@/site/routes.js'
import CoursePricing from '@/site/sections/offer/CoursePricing.jsx'

// Figma: Section / Pricing (7694:65645). Kurs krótki ma jedną płatność za całość, więc bez zakładek.
// Kwota jest w enrollment.js.
const PAYMENTS = [
  {
    value: 'calosc',
    title: 'Cena całego kursu',
    price: SHORT_PRICE.total,
    unit: SHORT_PRICE.unit,
    note: 'Cała kwota przed rozpoczęciem kursu',
  },
]

const INCLUDES = {
  title: 'W cenie otrzymujesz:',
  items: [
    '14 godzin dydaktycznych zajęć.',
    'Ćwiczenia z modelowania, teksturowania i renderowania.',
    'Certyfikat z hologramem Publishing School, wysyłany pocztą.',
  ],
}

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
      Zapytaj sekretariat: <ContactLink href={PHONES[0].href}>{PHONES[0].label}</ContactLink>
    </>
  ),
}

/** Cena i organizacja kursu krótkiego: CoursePricing z treścią z Figmy. id „pricing” (domyślny w CoursePricing) to cel linku w ShortCourseAnchorNav. */
export default function ShortCoursePricing() {
  return (
    <CoursePricing
      lead="Trzy spotkania online na żywo: soboty 9 i 16.01.2027 od 9:00 do 13:15 oraz niedziela 10.01 od 9:00 do 12:00. Zgłoszenia i wpłaty do 29.12.2026."
      payments={PAYMENTS}
      includes={INCLUDES}
      enroll={ENROLL}
      funding={FUNDING}
    />
  )
}
