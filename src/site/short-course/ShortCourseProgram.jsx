import CourseProgram from '@/site/sections/content/CourseProgram.jsx'

// Figma: Section / Text + accordion (6961:35151). The course modules and dates are in short-course-content.js. Hours
// use a plain en dash (Figma also has an invisible word joiner).

/** Short course program: CourseProgram with the course content. The id "program" is the target of a link in
   ShortCourseAnchorNav. */
export default function ShortCourseProgram({ course }) {
  const { heading, lead, modules } = course.program
  return <CourseProgram badge="Program" heading={heading} lead={lead} modules={modules} />
}
