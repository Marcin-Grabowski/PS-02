import ShortCourseAudience from '@/site/short-course/ShortCourseAudience.jsx'
import ShortCourseOutcomes from '@/site/short-course/ShortCourseOutcomes.jsx'
import ShortCourseProgram from '@/site/short-course/ShortCourseProgram.jsx'
import ShortCourseInstructor from '@/site/short-course/ShortCourseInstructor.jsx'

/**
 * The "course content" block: audience, what you will learn, program and teacher. Returns a fragment (no element
 * of its own), and the section order matches the links in ShortCourseAnchorNav.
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
