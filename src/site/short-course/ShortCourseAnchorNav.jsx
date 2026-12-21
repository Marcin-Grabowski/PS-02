import AnchorNav from '@/site/sections/layout/AnchorNav.jsx'

// Menu podstrony kursu krótkiego z Figmy (Section / Anchor nav). Każdy link prowadzi do sekcji z takim samym id,
// w tej samej kolejności co w makiecie. Nazwa linku do prowadzącego („Prowadząca” / „Prowadzący”) pochodzi z danych kursu.
const items = (course) => [
  { id: 'audience', label: 'Dla kogo' },
  { id: 'outcomes', label: 'Czego się nauczysz' },
  { id: 'program', label: 'Program' },
  { id: 'instructor', label: course.instructor.label },
  { id: 'pricing', label: 'Cena i organizacja' },
  { id: 'faq', label: 'FAQ' },
  { id: 'enrollment-form', label: 'Formularz' },
]

/** Figma: Section / Anchor nav na podstronie kursu krótkiego (pod Hero, nad sekcją Dla kogo). */
export default function ShortCourseAnchorNav({ course }) {
  return <AnchorNav items={items(course)} />
}
