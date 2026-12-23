import AnchorNav from '@/site/sections/layout/AnchorNav.jsx'

// Annual course page menu from Figma. Each link leads to the section with the same id (CourseContent and CourseOffer),
// in the same order.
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

/** Figma: Section / Anchor nav on the annual course page (below the Social proof section). */
export default function CourseAnchorNav() {
  return <AnchorNav items={ITEMS} />
}
