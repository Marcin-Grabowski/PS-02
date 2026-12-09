import CourseAudience from '@/site/sections/content/CourseAudience.jsx'
import CourseLearn from '@/site/sections/content/CourseLearn.jsx'
import CourseProgram from '@/site/sections/content/CourseProgram.jsx'
import CourseCareerPaths from '@/site/sections/content/CourseCareerPaths.jsx'

/**
 * Blok „Treść kursu”: dla kogo, czego się nauczysz, program i ścieżki zawodowe. Zwraca fragment
 * (bez własnego elementu), a kolejność sekcji jest ta sama co linków w CourseAnchorNav.
 */
export default function CourseContent({ title }) {
  return (
    <>
      <CourseAudience title={title} />
      <CourseLearn />
      <CourseProgram title={title} />
      <CourseCareerPaths />
    </>
  )
}
