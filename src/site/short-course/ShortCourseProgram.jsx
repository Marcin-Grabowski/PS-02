import CourseProgram from '@/site/sections/content/CourseProgram.jsx'

// Figma: Section / Text + accordion (6961:35151). Moduły i terminy kursu są w short-course-content.js.
// Godziny mają zwykły półpauzowy łącznik (w Figmie jest jeszcze niewidoczny znak sklejający).

/** Program kursu krótkiego: CourseProgram z treścią kursu. id „program” to cel linku w ShortCourseAnchorNav. */
export default function ShortCourseProgram({ course }) {
  const { heading, lead, modules } = course.program
  return <CourseProgram badge="Program" heading={heading} lead={lead} modules={modules} />
}
