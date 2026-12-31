import directorPhoto from '@/assets/faculty/director.jpg'
import editDocumentIcon from '@/assets/icons/edit-document.svg'
import schoolIcon from '@/assets/icons/school.svg'
import { CardStat } from '@/components/ui/card/card-stat.jsx'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'
import FacultySection from '@/site/sections/content/FacultySection.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { FACULTY_PATH, CONTACT_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const BREADCRUMB = [
  { label: 'Kadra', href: FACULTY_PATH },
]

// Copy from Figma (Page / Kadra, Section / Hero 8489:1634). The mockup heading is an unfilled "mgr Imię nazwisko"; for
// SEO the H1 names the page (same words as the tab title) and the director's name opens the lead. The image is from the mockup (a 1440 × 960 stock portrait): replace it with a real photo
// of the director before publishing.
const HERO = {
  id: 'faculty-hero-title',
  title: 'Kadra: praktycy grafiki i DTP',
  lead: 'mgr Krystyna Nowak-Wawszczak, dyrektor Publishing School od początku istnienia szkoły. Poligraf i ekonomistka. Uczy redakcji technicznej, materiałoznawstwa poligraficznego, marketingu małej firmy oraz copywritingu i korekty publikacji.',
  image: { src: directorPhoto, width: '1440', height: '960' },
}

// Figma: Feature list, two Card / Highlight (no background, border or padding, soft brand sm icon, body/sm text).
const HIGHLIGHTS = [
  { icon: schoolIcon, title: 'Dyrektor szkoły', description: 'Publishing School' },
  { icon: editDocumentIcon, title: 'Poligraf i ekonomistka', description: 'copywriting i redakcja' },
]

// Figma: Section / CTA final (6673:94153), copy from the mockup. This page has no Contact section, so "Zapytaj o kurs"
// leads to the Kontakt page.
const CTA = {
  title: 'Chcesz uczyć się u tych osób?',
  description: 'Poznaj kursy krótkie i sprawdź, kto prowadzi wybraną edycję.',
  primary: { label: 'Zobacz kursy', href: SHORT_COURSES_PATH },
  secondary: { label: CTA_LABELS.askCourse, href: CONTACT_PATH },
}

/**
 * The Kadra page: breadcrumbs, a hero in the course hero layout (no badges, price or buttons; introducing the
 * director) and a separate section listing the teachers, with its own heading and description (an exception to the
 * Hero + card list pattern), with CardTeacher cards (FacultySection), and CtaFinal. The tab title (WCAG 2.4.2 A)
 * is set by useSeo (copy in page-meta.js).
 */
export default function Faculty() {
  useSeo(FACULTY_PATH)

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} hero />
      {/* Figma: Section / Hero on Kadra has 48 px bottom padding (spacing/12), not 96 px like the course hero. */}
      <SplitHero {...HERO} className="lg:pb-12">
        <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          {HIGHLIGHTS.map((card) => (
            <li key={card.title} className="flex">
              <CardStat background="plain" className="w-full max-sm:bg-transparent max-sm:p-0" {...card} />
            </li>
          ))}
        </ul>
      </SplitHero>
      <FacultySection />
      {/* Figma: 48 px top and 96 px bottom padding (padding/section/y), the CTA is last before the footer. */}
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
