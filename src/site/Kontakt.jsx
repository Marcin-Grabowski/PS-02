import { Fragment } from 'react'
import mapImage from '@/assets/kontakt/map-krakow-kosynierow.png'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import KontaktHero from '@/site/sections/hero/KontaktHero.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { ADDRESS, MAPS_URL, PHONES, SECRETARIAT_HOURS } from '@/lib/contact.js'
import { HOME_PATH, KONTAKT_PATH } from '@/site/routes.js'

const BREADCRUMB = [
  { label: 'Strona główna', href: HOME_PATH },
  { label: 'Kontakt', href: KONTAKT_PATH },
]

const PLACE_ITEMS = [
  ADDRESS,
  SECRETARIAT_HOURS,
  <Fragment key="phone">
    Telefon: <ContactLink href={PHONES[0].href}>{PHONES[0].label}</ContactLink>
  </Fragment>,
]

/**
 * Podstrona Kontakt (Figma: Page / Kontakt / Desktop 1440, 6023:35282), od góry:
 * - okruszki i hero z danymi kontaktowymi i formularzem;
 * - Section / Media split, „Miejsce nauki” (8460:70799): MediaSplit z mapą po prawej. Mapa to
 *   statyczny obraz z linkiem do Map Google, bez osadzonego iframe: nie ładuje skryptów ani
 *   ciasteczek Google i nie przechwytuje przewijania ani klawiatury.
 * Kolejne sekcje:
 * - Section / School details (8526:98): komponentu jeszcze nie ma;
 * - Section / CTA final (6026:26433): jest CtaFinal (przycisk może prowadzić do #kontakt).
 * Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function Kontakt() {
  usePageTitle('Kontakt | Publishing School')

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} />
      <KontaktHero />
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
    </>
  )
}
