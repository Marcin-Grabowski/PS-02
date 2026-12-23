import AnchorNav from '@/site/sections/layout/AnchorNav.jsx'

// Short course page menu from Figma (Section / Anchor nav). Each link leads to the section with the same id, in the
// same order as in the mockup. The teacher link label ("Prowadząca" / "Prowadzący") comes from the course data.
const items = (course) => [
  { id: 'audience', label: 'Dla kogo' },
  { id: 'outcomes', label: 'Czego się nauczysz' },
  { id: 'program', label: 'Program' },
  { id: 'instructor', label: course.instructor.label },
  { id: 'pricing', label: 'Cena i organizacja' },
  { id: 'faq', label: 'FAQ' },
  { id: 'enrollment-form', label: 'Formularz' },
]

/** Figma: Section / Anchor nav on the short course page (below the Hero, above the Dla kogo section). */
export default function ShortCourseAnchorNav({ course }) {
  return <AnchorNav items={items(course)} />
}
