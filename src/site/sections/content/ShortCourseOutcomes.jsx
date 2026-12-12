import learnMedia from '@/assets/short-course/learn-media.jpg'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Figma: Section / Media split (media=left, content=list), jak CourseLearn w kursie rocznym. W Figmie plakietka
// ma tekst zastępczy „Default”, więc jest nazwa linku z menu kotwic. Zdjęcie (unsplash:rdMVDnroASk, media/3d-car-render
// w Figmie) zmniejszone do 1600 px szerokości. Sekcja ma 48 px paddingu u góry, więc anchor-top zostawia po
// przewinięciu miejsce pod nagłówkiem i paskiem menu; padding dolny to 96 px od lg (padding/section/y).
const OUTCOMES = {
  id: 'outcomes',
  className: 'anchor-top-28 lg:pb-24',
  image: learnMedia,
  badge: 'Czego się nauczysz',
  title: 'Czego nauczysz się na kursie?',
  description:
    'Na zajęciach przejdziesz przez proces tworzenia obrazu 3D. Każdy etap programu wykorzystasz w praktyce.',
  items: [
    'Zbudujesz model low poly o niewielkiej liczbie wielokątów.',
    'Nadasz powierzchniom wygląd za pomocą materiałów i tekstur.',
    'Ustawisz światło i wybierzesz kadr.',
    'Przygotujesz render, czyli gotowy obraz sceny.',
  ],
}

/** Sekcja „Czego się nauczysz” kursu krótkiego: MediaSplit z treścią z Figmy. */
export default function ShortCourseOutcomes() {
  return <MediaSplit {...OUTCOMES} />
}
