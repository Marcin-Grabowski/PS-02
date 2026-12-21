import directorPhoto from '@/assets/faculty/director.jpg'
import editDocumentIcon from '@/assets/icons/edit-document.svg'
import schoolIcon from '@/assets/icons/school.svg'
import { CardStat } from '@/components/ui/card/card-stat.jsx'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'
import FacultySection from '@/site/sections/content/FacultySection.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { FACULTY_PATH, CONTACT_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const BREADCRUMB = [
  { label: 'Kadra', href: FACULTY_PATH },
]

// Treść z Figmy (Page / Kadra, Section / Hero 8489:1634). W makiecie nagłówek to niewypełniony „mgr Imię
// nazwisko”, więc zostaje nazwisko dyrektorki. Zdjęcie jest z makiety (portret stockowy 1440 × 960): przed
// publikacją podmienić na prawdziwe zdjęcie dyrektorki.
const HERO = {
  id: 'faculty-hero-title',
  title: 'mgr Krystyna Nowak-Wawszczak',
  lead: 'Dyrektor Publishing School od początku istnienia szkoły. Poligraf i ekonomistka. Uczy redakcji technicznej, materiałoznawstwa poligraficznego, marketingu małej firmy oraz copywritingu i korekty publikacji.',
  image: { src: directorPhoto, width: '1440', height: '960' },
}

// Figma: Feature list, dwie Card / Highlight (bez tła, ramki i paddingu, ikona soft brand sm, tekst body/sm).
const HIGHLIGHTS = [
  { icon: schoolIcon, title: 'Dyrektor szkoły', description: 'Publishing School' },
  { icon: editDocumentIcon, title: 'Poligraf i ekonomistka', description: 'copywriting i redakcja' },
]

// Figma: Section / CTA final (6673:94153), treść z makiety. Ta strona nie ma sekcji Contact, więc
// „Zapytaj o kurs” prowadzi na podstronę Kontakt.
const CTA = {
  title: 'Chcesz uczyć się u tych osób?',
  description: 'Poznaj kursy krótkie i sprawdź, kto prowadzi wybraną edycję.',
  primary: { label: 'Zobacz kursy', href: SHORT_COURSES_PATH },
  secondary: { label: CTA_LABELS.askCourse, href: CONTACT_PATH },
}

/**
 * Podstrona Kadra: okruszki, hero w układzie hero kursu (bez plakietek, ceny i przycisków; prezentacja dyrektora) i osobna
 * sekcja z listą prowadzących, która ma własny nagłówek i opis (wyjątek od wzorca Hero + lista kart),
 * z kartami CardTeacher (FacultySection), oraz CtaFinal. Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function Faculty() {
  usePageTitle('Kadra dydaktyczna')

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} />
      {/* Figma: Section / Hero na Kadrze ma padding dół 48 px (spacing/12), nie 96 px jak hero kursu. */}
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
      {/* Figma: padding góra 48 px, dół 96 px (padding/section/y), CTA jest ostatnie przed stopką. */}
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
