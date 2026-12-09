import AnchorNav from '@/site/sections/layout/AnchorNav.jsx'

// Menu podstrony kursu krótkiego z Figmy (Section / Anchor nav). Każdy link prowadzi do sekcji z takim samym id,
// w tej samej kolejności co w makiecie; na razie na stronie jest tylko „dla-kogo”, resztę dodadzą kolejne sekcje.
const ITEMS = [
  { id: 'dla-kogo', label: 'Dla kogo' },
  { id: 'czego-sie-nauczysz', label: 'Czego się nauczysz' },
  { id: 'program', label: 'Program' },
  { id: 'prowadzaca', label: 'Prowadząca' },
  { id: 'cena-i-organizacja', label: 'Cena i organizacja' },
  { id: 'faq', label: 'FAQ' },
  { id: 'formularz', label: 'Formularz' },
]

/** Figma: Section / Anchor nav na podstronie kursu krótkiego (pod Hero, nad sekcją Dla kogo). */
export default function ShortCourseAnchorNav() {
  return <AnchorNav items={ITEMS} />
}
