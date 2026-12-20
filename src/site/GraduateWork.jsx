import AppLogoGrid from '@/site/sections/hero/AppLogoGrid.jsx'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'
import GraduateWorkSection from '@/site/sections/content/GraduateWorkSection.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { CONTACT_PATH, GRADUATE_WORK_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Okruszek w makiecie to „Galeria”; tu jest „Prace absolwentów”, jak nagłówek i link w stopce.
const BREADCRUMB = [
  { label: 'Prace absolwentów', href: GRADUATE_WORK_PATH },
]

// Treść z Figmy (Page / Galeria). Układ i blok z programami jak w hero listy kursów (CourseListHero).
const HERO = {
  id: 'graduate-work-hero-title',
  title: 'Prace absolwentów',
  lead: 'Projekty dyplomowe i prace z portfolio absolwentów: grafika 3D, DTP, grafika reklamowa i web design.',
}

// Figma: Section / CTA final (6706:44972), treść z makiety. Ta strona nie ma sekcji Contact, więc
// „Zapytaj o kurs” prowadzi na podstronę Kontakt; „Zobacz kursy krótkie” na listę kursów krótkich.
const CTA = {
  title: 'Nie wiesz, który kurs wybrać?',
  description: 'Zadzwoń albo napisz. Pomożemy wybrać kurs roczny albo krótki.',
  primary: { label: CTA_LABELS.askCourse, href: CONTACT_PATH },
  secondary: { label: CTA_LABELS.viewShort, href: SHORT_COURSES_PATH },
}

/**
 * Podstrona Prace absolwentów: hero (z okruszkami, jak na liście kursów: bez wysokości ekranu i oceny Google, zakładki przy dolnej krawędzi pierwszego ekranu) galeria prac (GraduateWorkSection) i CtaFinal.
 * Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function GraduateWork() {
  usePageTitle('Prace absolwentów')

  return (
    <>
      <CenteredHero {...HERO} breadcrumb={BREADCRUMB} proof={<AppLogoGrid />} fitContent />
      <GraduateWorkSection />
      {/* Figma: padding góra 48 px, dół 96 px (padding/section/y), CTA jest ostatnie przed stopką. */}
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
