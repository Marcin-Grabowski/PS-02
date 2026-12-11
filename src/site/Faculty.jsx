import heroMedia from '@/assets/kursroczny/hero-media.jpg'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'
import KadraSection from '@/site/sections/content/KadraSection.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { HOME_PATH, KADRA_PATH } from '@/site/routes.js'

const BREADCRUMB = [
  { label: 'Strona główna', href: HOME_PATH },
  { label: 'Kadra', href: KADRA_PATH },
]

// Treść z Figmy (Page / Kadra). Zdjęcie jest tymczasowe, to samo co w hero kursu: w makiecie stoi portret
// stockowy, który obok prawdziwego nazwiska udawałby tę osobę. Przed publikacją podmienić na prawdziwe zdjęcie.
const HERO = {
  id: 'kadra-hero-title',
  title: 'mgr Krystyna Nowak-Wawszczak',
  lead: 'Dyrektor Publishing School od początku istnienia szkoły. Poligraf i ekonomistka. Uczy redakcji technicznej, materiałoznawstwa poligraficznego, marketingu małej firmy oraz copywritingu i korekty publikacji.',
  image: { src: heroMedia, width: '2500', height: '1875' },
}

/**
 * Podstrona Kadra: okruszki, hero w układzie hero kursu (bez plakietek, ceny i przycisków) i sekcja
 * na listę prowadzących (na razie kopia listy kursów krótkich). Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function Kadra() {
  usePageTitle('Kadra | Publishing School')

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} />
      <SplitHero {...HERO} />
      <KadraSection />
    </>
  )
}
