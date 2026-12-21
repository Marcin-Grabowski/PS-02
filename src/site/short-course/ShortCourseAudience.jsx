import CourseAudience from '@/site/sections/content/CourseAudience.jsx'
import { SHORT_COURSES } from '@/site/short-courses.js'

// Figma: Section / Audience. Nagłówek w makiecie używa krótszej nazwy („kurs Blender 3D”), stąd osobny `audience.title`.

/** Sekcja „Dla kogo” kursu krótkiego: CourseAudience z treścią kursu. Kolor ikon to dział kursu, ten sam co na jego karcie na liście. */
export default function ShortCourseAudience({ course }) {
  const { category } = SHORT_COURSES.find(({ slug }) => slug === course.slug)
  return <CourseAudience category={category} {...course.audience} />
}
