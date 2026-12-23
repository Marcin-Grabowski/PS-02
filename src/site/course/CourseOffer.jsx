import CoursePricing, { annualIncludes } from '@/site/sections/offer/CoursePricing.jsx'
import CourseFaq from '@/site/course/CourseFaq.jsx'
import CourseEnrollment from '@/site/course/CourseEnrollment.jsx'
import CourseContact from '@/site/course/CourseContact.jsx'

/**
 * The "offer and sign-up" block: price, FAQ, how to sign up and the form. Returns a fragment (no element of its
 * own), and the section order matches the links in CourseAnchorNav.
 */
export default function CourseOffer({ title, category, includes, beginnerAnswer }) {
  return (
    <>
      <CoursePricing includes={includes && annualIncludes(includes)} />
      <CourseFaq beginnerAnswer={beginnerAnswer} />
      <CourseEnrollment category={category} />
      <CourseContact title={title} />
    </>
  )
}
