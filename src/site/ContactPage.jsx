import { Fragment } from 'react'
import mapImage from '@/assets/contact/map-krakow-kosynierow.png'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import ContactHero from '@/site/sections/hero/ContactHero.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { ADDRESS, MAPS_URL, PHONES, SECRETARIAT_HOURS } from '@/lib/contact.js'
import SchoolDetails from '@/site/sections/contact/SchoolDetails.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import { ENROLLMENT_DEADLINE, ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { CONTACT_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'

const BREADCRUMB = [
  { label: 'Kontakt', href: CONTACT_PATH },
]

// Section / CTA final (6026:26433) z tekstem dla Kontaktu; przyciski: kursy roczne (sekcja na stronie głównej)
// i kursy krótkie.
const CTA = {
  title: 'Nie wiesz, który kurs wybrać?',
  description: `Porównaj kursy roczne i krótkie. Nabór na kursy roczne ${ENROLLMENT_SEASON} trwa do ${ENROLLMENT_DEADLINE}.`,
  primary: { label: 'Zobacz kursy roczne', href: '/#long-courses' },
  secondary: { label: 'Zobacz kursy krótkie', href: SHORT_COURSES_PATH },
}

const PLACE_ITEMS = [
  ADDRESS,
  SECRETARIAT_HOURS,
  <Fragment key="phone">
    Telefon: <ContactLink href={PHONES[0].href} className="max-sm:-my-2.5 max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">{PHONES[0].label}</ContactLink>
  </Fragment>,
]

/**
 * Podstrona Kontakt (Figma: Page / Kontakt / Desktop 1440, 6023:35282), od góry:
 * - okruszki i hero z danymi kontaktowymi i formularzem;
 * - Section / Media split, „Miejsce nauki” (8460:70799): MediaSplit z mapą po prawej. Mapa to
 *   statyczny obraz z linkiem do Map Google, bez osadzonego iframe: nie ładuje skryptów ani
 *   ciasteczek Google i nie przechwytuje przewijania ani klawiatury.
 * - Section / School details (8526:98): SchoolDetails;
 * - Section / CTA final (6026:26433): CtaFinal z tekstem z makiety, `lg:pb-24` bo to ostatnia sekcja przed stopką.
 * Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function ContactPage() {
  usePageTitle('Kontakt')

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} />
      <ContactHero />
      <MediaSplit
        mediaSide="right"
        contentClassName="lg:pr-8"
        image={mapImage}
        imageAlt="Mapa dojazdu do ul. Kosynierów 15B w Krakowie. Otwórz w Mapach Google (nowa karta)"
        mediaHref={MAPS_URL}
        badge="Miejsce nauki"
        title="Gdzie odbywają się zajęcia"
        description="Zajęcia stacjonarne odbywają się w siedzibie szkoły przy ul. Kosynierów 15B, na II piętrze. W sali pracujesz na komputerach Mac, a online na własnym komputerze PC lub Mac."
        items={PLACE_ITEMS}
      />
      <SchoolDetails />
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
