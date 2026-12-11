import AppLogoGrid from '@/site/sections/hero/AppLogoGrid.jsx'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'
import PraceAbsolwentowSection from '@/site/sections/content/PraceAbsolwentowSection.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { HOME_PATH, PRACE_ABSOLWENTOW_PATH } from '@/site/routes.js'

// Okruszek w makiecie to „Galeria”; tu jest „Prace absolwentów”, jak nagłówek i link w stopce.
const BREADCRUMB = [
  { label: 'Strona główna', href: HOME_PATH },
  { label: 'Prace absolwentów', href: PRACE_ABSOLWENTOW_PATH },
]

// Treść z Figmy (Page / Galeria). Układ i blok z programami jak w hero listy kursów (CourseListHero).
const HERO = {
  id: 'prace-absolwentow-title',
  title: 'Prace absolwentów',
  lead: 'Projekty dyplomowe i prace z portfolio absolwentów: grafika 3D, DTP, grafika reklamowa i web design.',
}

/**
 * Podstrona Prace absolwentów: hero (z okruszkami) i sekcja na galerię prac (na razie kopia listy kursów krótkich).
 * Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function PraceAbsolwentow() {
  usePageTitle('Prace absolwentów | Publishing School')

  return (
    <>
      <CenteredHero {...HERO} breadcrumb={BREADCRUMB} proof={<AppLogoGrid />} />
      <PraceAbsolwentowSection />
    </>
  )
}
