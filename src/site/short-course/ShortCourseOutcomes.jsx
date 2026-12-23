import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Figma: Section / Media split (media=left, content=list), like CourseLearn in the annual course. In Figma the badge
// has the placeholder text "Default", so it is the anchor menu link name. The image (unsplash:rdMVDnroASk,
// media/3d-car-render in Figma) is scaled down to 1600 px width. The section has 48 px top padding, so anchor-top
// leaves room below the header and menu bar after scrolling; bottom padding is 96 px from lg (padding/section/y).

/** "Czego się nauczysz" section of a short course: MediaSplit with the course content. */
export default function ShortCourseOutcomes({ course }) {
  return (
    <MediaSplit
      id="outcomes"
      className="anchor-top-28 lg:pb-24"
      image={course.images.outcomes}
      badge="Czego się nauczysz"
      title="Czego nauczysz się na kursie?"
      description={course.outcomes.description}
      items={course.outcomes.items}
    />
  )
}
