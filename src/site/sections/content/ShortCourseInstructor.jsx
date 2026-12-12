import instructorMedia from '@/assets/short-course/instructor-media.jpg'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Figma: instructor (6961:36545), Media split z mediami po prawej. Zdjęcie z makiety to zastępnik z Unsplash+,
// do podmiany na zdjęcie prowadzącej. Pierwszy punkt to tekst domyślny komponentu List / Item, do potwierdzenia.
// Padding: 96 px u góry od lg (padding/section/y), 48 px na dole, a anchor-top ustawia treść pod menu.
const INSTRUCTOR = {
  id: 'instructor',
  className: 'anchor-top-28 lg:anchor-top-16 lg:pt-24',
  mediaSide: 'right',
  image: instructorMedia,
  badge: 'Prowadząca',
  title: 'mgr Karolina Gorączko',
  description:
    'Graficzka 3D, specjalizuje się w Blenderze oraz After Effects. Prowadzi zajęcia online i przed kursem przesyła uczestnikom link do spotkania na Jitsi.',
  items: [
    'Uczysz się w małych grupach, z projektantami, którzy pracują w zawodzie.',
    'Pracujesz w Blenderze razem z prowadzącą, na żywo przez Jitsi. Nie musisz zakładać konta.',
  ],
}

/** Sekcja „Prowadząca” kursu krótkiego: MediaSplit z treścią z Figmy. */
export default function ShortCourseInstructor() {
  return <MediaSplit {...INSTRUCTOR} />
}
