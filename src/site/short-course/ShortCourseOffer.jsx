import ShortCoursePricing from '@/site/short-course/ShortCoursePricing.jsx'
import ShortCourseFaq from '@/site/short-course/ShortCourseFaq.jsx'
import ShortCourseContact from '@/site/short-course/ShortCourseContact.jsx'

/**
 * The "offer and sign-up" block: price, FAQ and the contact section with the sign-up form (course title and
 * dates). Returns a fragment (no element of its own), and the section order matches the links in
 * ShortCourseAnchorNav.
 */
export default function ShortCourseOffer({ course }) {
  return (
    <>
      <ShortCoursePricing course={course} />
      <ShortCourseFaq course={course} />
      <ShortCourseContact title={course.title} terms={course.terms} />
    </>
  )
}
