import ShortCourseAudience from '@/site/short-course/ShortCourseAudience.jsx'
import ShortCourseOutcomes from '@/site/short-course/ShortCourseOutcomes.jsx'
import ShortCourseProgram from '@/site/short-course/ShortCourseProgram.jsx'
import ShortCourseInstructor from '@/site/short-course/ShortCourseInstructor.jsx'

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
