import mapImage from '@/assets/contact/map-krakow-kosynierow.png'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import ContactHero from '@/site/sections/hero/ContactHero.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { MAPS_URL } from '@/lib/contact.js'
import SchoolDetails from '@/site/sections/contact/SchoolDetails.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import { ENROLLMENT_DEADLINE, ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { CONTACT_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'

const BREADCRUMB = [
  { label: 'Kontakt', href: CONTACT_PATH },
]

// Section / CTA final (6026:26433) with copy for Kontakt; buttons: annual courses (a section on the home page) and
// short courses.
const CTA = {
  title: 'Nie wiesz, który kurs wybrać?',
  description: `Porównaj kursy roczne i krótkie. Nabór na kursy roczne ${ENROLLMENT_SEASON} trwa do ${ENROLLMENT_DEADLINE}.`,
  primary: { label: 'Zobacz kursy roczne', href: '/#long-courses' },
  secondary: { label: 'Zobacz kursy krótkie', href: SHORT_COURSES_PATH },
}

const PLACE_ITEMS = [
  'W obu formach uczysz się na żywo z prowadzącym',
  'Sekretariat na miejscu: pon–pt, 12:30–18:30',
  'Ta sama cena online i w Krakowie',
]

/**
 * The Kontakt page (Figma: Page / Kontakt / Desktop 1440, 6023:35282), top to bottom:
 * - breadcrumbs and a hero with contact details and a form;
 * - Section / Media split, "Miejsce nauki" (8460:70799): MediaSplit with a map on the right. The map is a static
 *   image linking to Google Maps, with no embedded iframe: it loads no Google scripts or cookies and does not
 *   capture scrolling or the keyboard.
 * - Section / School details (8526:98): SchoolDetails;
 * - Section / CTA final (6026:26433): CtaFinal with the mockup copy, `lg:pb-24` because it is the last section
 *   before the footer.
 * The tab title (WCAG 2.4.2 A) is set by useSeo (copy in page-meta.js).
 */
export default function ContactPage() {
  useSeo(CONTACT_PATH)

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} hero />
      <ContactHero />
      <MediaSplit
        mediaSide="right"
        contentClassName="lg:pr-8"
        image={mapImage}
        imageAlt="Mapa dojazdu do ul. Kosynierów 15B w Krakowie. Otwórz w Mapach Google (nowa karta)"
        mediaHref={MAPS_URL}
        badge="Miejsce nauki"
        title="Gdzie odbywają się zajęcia"
        description="Stacjonarnie uczysz się na komputerach Mac w siedzibie szkoły, na II piętrze. Online łączysz się przez Jitsi z własnego PC lub Maca, bez zakładania konta. Nie każdy kurs krótki ma obie formy."
        items={PLACE_ITEMS}
      />
      <SchoolDetails />
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
