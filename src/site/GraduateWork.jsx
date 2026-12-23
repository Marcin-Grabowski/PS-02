import AppLogoGrid from '@/site/sections/hero/AppLogoGrid.jsx'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'
import GraduateWorkSection from '@/site/sections/content/GraduateWorkSection.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { CONTACT_PATH, GRADUATE_WORK_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// The mockup breadcrumb says "Galeria"; here it is "Prace absolwentów", like the heading and the footer link.
const BREADCRUMB = [
  { label: 'Prace absolwentów', href: GRADUATE_WORK_PATH },
]

// Copy from Figma (Page / Galeria). Layout and programs block as in the course list hero (CourseListHero).
const HERO = {
  id: 'graduate-work-hero-title',
  title: 'Prace absolwentów',
  lead: 'Projekty dyplomowe i prace z portfolio absolwentów: grafika 3D, DTP, grafika reklamowa i web design.',
}

// Figma: Section / CTA final (6706:44972), copy from the mockup. This page has no Contact section, so "Zapytaj o kurs"
// leads to the Kontakt page and "Zobacz kursy krótkie" to the short course list.
const CTA = {
  title: 'Nie wiesz, który kurs wybrać?',
  description: 'Zadzwoń albo napisz. Pomożemy wybrać kurs roczny albo krótki.',
  primary: { label: CTA_LABELS.askCourse, href: CONTACT_PATH },
  secondary: { label: CTA_LABELS.viewShort, href: SHORT_COURSES_PATH },
}

/**
 * The Prace absolwentów page: hero (with breadcrumbs, as on the course list: without screen height or Google
 * rating, tabs at the bottom edge of the first screen), the gallery (GraduateWorkSection) and CtaFinal.
 * The tab title (WCAG 2.4.2 A) is set by useSeo (copy in page-meta.js).
 */
export default function GraduateWork() {
  useSeo(GRADUATE_WORK_PATH)

  return (
    <>
      <CenteredHero {...HERO} breadcrumb={BREADCRUMB} proof={<AppLogoGrid />} fitContent />
      <GraduateWorkSection />
      {/* Figma: 48 px top and 96 px bottom padding (padding/section/y), the CTA is last before the footer. */}
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
