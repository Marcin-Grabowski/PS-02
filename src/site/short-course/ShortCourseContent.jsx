import ShortCourseAudience from '@/site/sections/content/ShortCourseAudience.jsx'
import ShortCourseOutcomes from '@/site/sections/content/ShortCourseOutcomes.jsx'
import ShortCourseProgram from '@/site/sections/content/ShortCourseProgram.jsx'
import ShortCourseInstructor from '@/site/sections/content/ShortCourseInstructor.jsx'

/**
 * Blok „Treść kursu”: dla kogo, czego się nauczysz, program i prowadzący. Zwraca fragment (bez własnego
 * elementu), a kolejność sekcji jest ta sama co linków w ShortCourseAnchorNav.
 */
export default function ShortCourseContent({ course }) {
  return (
    <>
      <ShortCourseAudience course={course} />
      <ShortCourseOutcomes course={course} />
      <ShortCourseProgram course={course} />
      <ShortCourseInstructor course={course} />
    </>
  )
}
