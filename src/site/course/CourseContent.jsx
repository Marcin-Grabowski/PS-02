import CourseAudience from '@/site/sections/content/CourseAudience.jsx'
import CourseLearn from '@/site/sections/content/CourseLearn.jsx'
import CourseProgram from '@/site/sections/content/CourseProgram.jsx'
import CourseCareerPaths from '@/site/sections/content/CourseCareerPaths.jsx'
import { getLongCourse } from '@/site/long-courses.js'
import { getLongCourseContent } from '@/site/long-course-content.js'

/**
 * Blok „Treść kursu”: dla kogo, czego się nauczysz, program i ścieżki zawodowe. Zwraca fragment
 * (bez własnego elementu), a kolejność sekcji jest ta sama co linków w CourseAnchorNav.
 */
export default function CourseContent({ title, slug }) {
  const { audience, learn, program, careerPaths, images } = getLongCourseContent(slug)
  const { category } = getLongCourse(slug)
  return (
    <>
      <CourseAudience title={title} category={category} {...audience} />
      <CourseLearn category={category} image={images?.learn} {...learn} />
      <CourseProgram badge={title} {...program} />
      <CourseCareerPaths category={category} image={images?.career} {...careerPaths} />
    </>
  )
}
