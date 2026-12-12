import heroMedia from '@/assets/long-course/hero-media.jpg'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'
import FacultySection from '@/site/sections/content/FacultySection.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { FACULTY_PATH, CONTACT_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'

const BREADCRUMB = [
  { label: 'Kadra', href: FACULTY_PATH },
]

// Treść z Figmy (Page / Kadra). Zdjęcie jest tymczasowe, to samo co w hero kursu: w makiecie stoi portret
// stockowy, który obok prawdziwego nazwiska udawałby tę osobę. Przed publikacją podmienić na prawdziwe zdjęcie.
const HERO = {
  id: 'faculty-hero-title',
  title: 'mgr Krystyna Nowak-Wawszczak',
  lead: 'Dyrektor Publishing School od początku istnienia szkoły. Poligraf i ekonomistka. Uczy redakcji technicznej, materiałoznawstwa poligraficznego, marketingu małej firmy oraz copywritingu i korekty publikacji.',
  image: { src: heroMedia, width: '2500', height: '1875' },
}

// Figma: Section / CTA final (6673:94153), treść z makiety. Ta strona nie ma sekcji Contact, więc
// „Zadaj pytanie” prowadzi na podstronę Kontakt.
const CTA = {
  title: 'Chcesz uczyć się u tych osób?',
  description: 'Poznaj kursy krótkie i sprawdź, kto prowadzi wybraną edycję.',
  primary: { label: 'Zobacz kursy', href: SHORT_COURSES_PATH },
  secondary: { label: 'Zadaj pytanie', href: CONTACT_PATH },
}

/**
 * Podstrona Kadra: okruszki, hero w układzie hero kursu (bez plakietek, ceny i przycisków) i lista prowadzących
 * z kartami CardTeacher (FacultySection) i CtaFinal. Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function Faculty() {
  usePageTitle('Kadra')

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} />
      <SplitHero {...HERO} />
      <FacultySection />
      {/* Figma: padding góra 48 px, dół 96 px (padding/section/y), CTA jest ostatnie przed stopką. */}
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
