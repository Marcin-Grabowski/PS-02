import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import CourseHero from '@/site/course/CourseHero.jsx'
import CourseSocialProof from '@/site/course/CourseSocialProof.jsx'

/**
 * The "intro" block of the course page: breadcrumbs, hero and social proof. Returns a fragment (no element of its
 * own), so the sections stay direct children of <main>. Breadcrumbs have their own spacing, so the hero has no top
 * padding.
 */
export default function CourseIntro({ title, lead, breadcrumb, image, imageAvif, focus }) {
  return (
    <>
      <PageBreadcrumb items={breadcrumb} hero />
      <CourseHero title={title} lead={lead} image={image} imageAvif={imageAvif} />
      <CourseSocialProof focus={focus} />
    </>
  )
}
