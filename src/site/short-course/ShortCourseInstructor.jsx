import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Figma: instructor (6961:36545), Media split with media on the right. The mockup image is an Unsplash+ stand-in, to
// be replaced with the teacher's photo. The first bullet is the default text of the List / Item component, to be
// confirmed.
// Padding: 96 px top from lg (padding/section/y), 48 px bottom, and anchor-top puts the content below the menu.

/** Teacher section of a short course: MediaSplit with the course content. */
export default function ShortCourseInstructor({ course }) {
  const { label, name, description, items } = course.instructor
  return (
    <MediaSplit
      id="instructor"
      className="anchor-top-28 lg:anchor-top-16 lg:pt-24"
      mediaSide="right"
      image={course.images.instructor}
      badge={label}
      title={name}
      description={description}
      items={items}
    />
  )
}
