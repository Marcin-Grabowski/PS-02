import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Figma: instructor (6961:36545), Media split z mediami po prawej. Zdjęcie z makiety to zastępnik z Unsplash+,
// do podmiany na zdjęcie prowadzącej. Pierwszy punkt to tekst domyślny komponentu List / Item, do potwierdzenia.
// Padding: 96 px u góry od lg (padding/section/y), 48 px na dole, a anchor-top ustawia treść pod menu.

/** Sekcja z prowadzącym kursu krótkiego: MediaSplit z treścią kursu. */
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
