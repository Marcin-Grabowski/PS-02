import AnchorNav from '@/site/sections/layout/AnchorNav.jsx'

// Menu podstrony kursu krótkiego z Figmy (Section / Anchor nav). Każdy link prowadzi do sekcji z takim samym id,
// w tej samej kolejności co w makiecie; na razie na stronie jest tylko „dla-kogo”, resztę dodadzą kolejne sekcje.
const ITEMS = [
  { id: 'audience', label: 'Dla kogo' },
  { id: 'outcomes', label: 'Czego się nauczysz' },
  { id: 'program', label: 'Program' },
  { id: 'instructor', label: 'Prowadząca' },
  { id: 'pricing', label: 'Cena i organizacja' },
  { id: 'faq', label: 'FAQ' },
  { id: 'enrollment-form', label: 'Formularz' },
]

/** Figma: Section / Anchor nav na podstronie kursu krótkiego (pod Hero, nad sekcją Dla kogo). */
export default function ShortCourseAnchorNav() {
  return <AnchorNav items={ITEMS} />
}
