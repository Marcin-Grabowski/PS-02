import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import careerMedia from '@/assets/long-course/career-media.jpg'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Treść jest na razie wspólna dla wszystkich czterech kursów rocznych (jak reszta CourseHero);
// kolor ikon to kategoria Web i UX, bo to treść kursu Web Designer UI/UX. W Figmie wszystkie cztery
// karty mają tę samą ikonę screenshot_monitor, więc tu też; własne ikony dojdą, gdy projekt je poda.
const CARDS = [
  { icon: screenshotMonitorIcon, title: 'Web designer', description: 'Strony i wdrożenia CMS' },
  { icon: screenshotMonitorIcon, title: 'Projektant UI', description: 'Interfejsy i prototypy' },
  {
    icon: screenshotMonitorIcon,
    title: 'Grafik do internetu',
    description: 'Grafika i krótkie animacje',
  },
  {
    icon: screenshotMonitorIcon,
    title: 'Freelancer',
    description: 'Projekty stron dla klientów',
  },
]

const DESCRIPTION =
  'Umiejętności z programu odpowiadają zadaniom web designera, projektanta UI i grafika tworzącego materiały do internetu. Zatrudnienie zależy także od portfolio i doświadczenia.'

// Mobile (Figma 8532:4417): karta 72 px (radius xl, padding 16, ikona 40 px, oba wiersze 14/20, bez cienia).
const MOBILE_CARD =
  'w-full max-sm:h-auto max-sm:shadow-none max-sm:[&_p]:text-sm max-sm:[&_p]:leading-5'

/**
 * Props (`description`, `cards`, `category`) pozwalają podać treść innego kursu rocznego; domyślne to Web Designer UI/UX.
 * Figma: „career-paths” (6655:56192), czyli Section / Media split (media=left, content=cards), jak CourseLearn, ale karty bez ramki.
 * W Figmie plakietka ma tekst zastępczy „Default”, więc jako etykieta jest nazwa linku z menu kotwic.
 * id „sciezki-zawodowe” to cel czwartego linku w CourseAnchorNav. Padding: 96 px u góry od lg
 * (padding/section/y), 48 px na dole. Scroll-mt ustawia treść ok. 160 px pod górą okna (pod
 * nagłówkiem i paskiem menu): 112 + 48 px paddingu na mobile, 64 + 96 px od lg.
 * Audyt R07 (P2): sekcja nie pokazuje konkretnych projektów ani prowadzących; rozważyć podpisany
 * przykład projektu lub kadrę. Zastrzeżenie o portfolio i doświadczeniu jest już w opisie.
 */
export default function CourseCareerPaths({ category = 'web-i-ux', description = DESCRIPTION, cards = CARDS, image = careerMedia }) {
  return (
    <MediaSplit
      id="career-paths"
      className="anchor-top-28 lg:anchor-top-16 lg:pt-24"
      image={image}
      badge="Ścieżki zawodowe"
      title="Gdzie możesz pracować po kursie?"
      description={description}
      cards={cards.map((card) => ({ ...card, compactOnMobile: true, className: MOBILE_CARD }))}
      cardsCategory={category}
      cta={{ label: 'Zapisz się na kurs', href: '#enrollment-form' }}
    />
  )
}
