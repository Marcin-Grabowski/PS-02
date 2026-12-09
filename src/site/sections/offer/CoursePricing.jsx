import { Badge } from '@/components/ui/badge.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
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

// Zapis prowadzi do formularza z menu kotwic („Formularz”); strona dofinansowania jeszcze nie istnieje, więc
// przycisk dofinansowania nie ma `href` i jest wyłączony.
const ENROLL = {
  label: 'Zapisz się na kurs',
  href: '#formularz',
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
  note: (
    <>
      Zapytaj sekretariat: <ContactLink href={PHONES[0].href}>{PHONES[0].label}</ContactLink>
    </>
  ),
}

/**
 * Figma: Section / Pricing (course=roczne) z komponentem Pricing / Annual payment. Kurs krótki ma
 * w Figmie tylko płatność za całość i dojdzie z własną sekcją. id „cena” to cel linku „Cena”
 * w CourseAnchorNav. Padding 48 px u góry i na dole, a anchor-top ustawia treść ok. 160 px pod górą
 * okna (pod nagłówkiem i paskiem menu): 112 + 48 px paddingu.
 */
export default function CoursePricing() {
  return (
    <section
      id="cena"
      aria-labelledby="cena-title"
      className="section-gutter flex anchor-top-28 flex-col items-center bg-page py-12"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex max-w-210.5 flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" size="sm" color="important" className="font-normal">
            Cena i organizacja
          </Badge>
          <h2 id="cena-title" className="text-h2 text-balance">
            Cena i organizacja kursu
          </h2>
          <p className="max-w-156 text-body-md">
            Zajęcia w soboty i niedziele, dwa razy w miesiącu, od końca września 2026 do końca czerwca
            2027. Online na żywo z grupą albo w Krakowie, w tej samej cenie.
          </p>
        </div>
        <PricingAnnualPayment payments={PAYMENTS} includes={INCLUDES} enroll={ENROLL} funding={FUNDING} />
      </div>
    </section>
  )
}
