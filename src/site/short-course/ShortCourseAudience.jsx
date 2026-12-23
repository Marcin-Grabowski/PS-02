import CourseAudience from '@/site/sections/content/CourseAudience.jsx'
import { SHORT_COURSES } from '@/site/short-courses.js'

// Figma: Section / Audience. The mockup heading uses a shorter name ("kurs Blender 3D"), hence the separate
// `audience.title`.

/** "Dla kogo" section of a short course: CourseAudience with the course content. The icon color is the course
   department, the same as on its card in the list. */
export default function ShortCourseAudience({ course }) {
  const { category } = SHORT_COURSES.find(({ slug }) => slug === course.slug)
  return <CourseAudience category={category} {...course.audience} />
}
