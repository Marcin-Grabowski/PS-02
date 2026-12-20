import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Figma: Section / Media split (media=left, content=list), jak CourseLearn w kursie rocznym. W Figmie plakietka
// ma tekst zastępczy „Default”, więc jest nazwa linku z menu kotwic. Zdjęcie (unsplash:rdMVDnroASk, media/3d-car-render
// w Figmie) zmniejszone do 1600 px szerokości. Sekcja ma 48 px paddingu u góry, więc anchor-top zostawia po
// przewinięciu miejsce pod nagłówkiem i paskiem menu; padding dolny to 96 px od lg (padding/section/y).

/** Sekcja „Czego się nauczysz” kursu krótkiego: MediaSplit z treścią kursu. */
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
