import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import KontaktHero from '@/site/sections/hero/KontaktHero.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { HOME_PATH, KONTAKT_PATH } from '@/site/routes.js'

const BREADCRUMB = [
  { label: 'Strona główna', href: HOME_PATH },
  { label: 'Kontakt', href: KONTAKT_PATH },
]

/**
 * Podstrona Kontakt (Figma: Page / Kontakt / Desktop 1440, 6023:35282): okruszki i hero z danymi kontaktowymi
 * i formularzem. Kolejne sekcje dochodzą pod KontaktHero, w tej kolejności:
 * - Section / Media split, „Miejsce nauki” (8460:70799): jest MediaSplit;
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
    </>
  )
}
