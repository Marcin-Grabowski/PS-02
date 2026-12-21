import AnchorNav from '@/site/sections/layout/AnchorNav.jsx'

// Menu podstrony kursu rocznego z Figmy. Każdy link prowadzi do sekcji z takim samym id (CourseContent i CourseOffer),
// w tej samej kolejności.
const ITEMS = [
  { id: 'audience', label: 'Dla kogo' },
  { id: 'outcomes', label: 'Czego się nauczysz' },
  { id: 'program', label: 'Program' },
  { id: 'career-paths', label: 'Ścieżki zawodowe' },
  { id: 'pricing', label: 'Cena' },
  { id: 'faq', label: 'FAQ' },
  { id: 'enrollment', label: 'Jak się zapisać' },
  { id: 'enrollment-form', label: 'Formularz' },
]

/** Figma: Section / Anchor nav na podstronie kursu rocznego (pod sekcją Social proof). */
export default function CourseAnchorNav() {
  return <AnchorNav items={ITEMS} />
}
