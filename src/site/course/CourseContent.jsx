import CourseAudience from '@/site/sections/content/CourseAudience.jsx'
import CourseLearn from '@/site/course/CourseLearn.jsx'
import CourseProgram from '@/site/sections/content/CourseProgram.jsx'
import CourseCareerPaths from '@/site/course/CourseCareerPaths.jsx'
import { getLongCourse } from '@/site/long-courses.js'
import { getLongCourseContent } from '@/site/long-course-content.js'

/**
 * The "course content" block: audience, what you will learn, program and career paths. Returns a fragment (no
 * element of its own), and the section order matches the links in CourseAnchorNav.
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
