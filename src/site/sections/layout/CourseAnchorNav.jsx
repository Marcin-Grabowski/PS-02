import AnchorNav from '@/site/sections/layout/AnchorNav.jsx'

// Menu podstrony kursu rocznego z Figmy. Na razie jest tylko sekcja „Dla kogo” (id ustawia CourseAudience);
// pozostałe linki zaczną działać, gdy dojdą sekcje z takimi id.
const ITEMS = [
  { id: 'dla-kogo', label: 'Dla kogo' },
  { id: 'czego-sie-nauczysz', label: 'Czego się nauczysz' },
  { id: 'program', label: 'Program' },
  { id: 'sciezki-zawodowe', label: 'Ścieżki zawodowe' },
  { id: 'cena', label: 'Cena' },
  { id: 'faq', label: 'FAQ' },
  { id: 'jak-sie-zapisac', label: 'Jak się zapisać' },
  { id: 'formularz', label: 'Formularz' },
]

/** Figma: Section / Anchor nav na podstronie kursu rocznego (pod sekcją Social proof). */
export default function CourseAnchorNav() {
  return <AnchorNav items={ITEMS} />
}
