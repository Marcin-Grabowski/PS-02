import descriptionIcon from '@/assets/icons/description.svg'
import codeXmlIcon from '@/assets/icons/code-xml.svg'
import editLineIcon from '@/assets/icons/edit-line.svg'
import globeIcon from '@/assets/icons/globe.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import videocamIcon from '@/assets/icons/videocam.svg'
import learnMedia from '@/assets/long-course/learn-media.jpg'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Treść jest na razie wspólna dla wszystkich czterech kursów rocznych (jak reszta CourseHero);
// kolor ikon to kategoria Web i UX, bo to treść kursu Web Designer UI/UX. Globe jest narysowany na 32 px.
const CARDS = [
  { icon: screenshotMonitorIcon, title: 'Figma', description: 'interfejsy i prototypy' },
  { icon: descriptionIcon, title: 'WordPress', description: 'strony CMS i SEO' },
  { icon: globeIcon, iconSize: 32, title: 'Webflow', description: 'strony bez kodowania' },
  { icon: codeXmlIcon, title: 'HTML i CSS', description: 'struktura i styl strony' },
  {
    icon: editLineIcon,
    title: 'Photoshop i Illustrator',
    description: 'materiały graficzne www',
  },
  { icon: videocamIcon, title: 'After Effects', description: 'animacje do internetu' },
]

const DESCRIPTION =
  'Program łączy projektowanie interfejsów z tworzeniem stron. Przy UX, w Figmie i w Webflow korzystasz też z narzędzi AI. Z projektów z zajęć budujesz portfolio.'

/**
 * Props (`title`, `description`, `cards`, `category`) pozwalają podać treść innego kursu rocznego; domyślne to Web Designer UI/UX.
 * Figma: Section / Media split (media=left, content=cards). W Figmie plakietka ma tekst zastępczy
 * „Default”, więc jako etykieta jest nazwa linku z menu kotwic (jak „Dla kogo” w CourseAudience).
 * id „czego-sie-nauczysz” to cel drugiego linku w CourseAnchorNav. Sekcja ma tylko 48 px paddingu
 * u góry, więc anchor-top zostawia po przewinięciu miejsce pod nagłówkiem i paskiem menu (80 + 72 px
 * + 8 px oddechu). Padding dolny to 96 px od lg (padding/section/y).
 */
export default function CourseLearn({
  category = 'web-i-ux',
  title = 'Czego nauczysz się na kursie?',
  description = DESCRIPTION,
  cards = CARDS,
  image = learnMedia,
}) {
  return (
    <MediaSplit
      id="outcomes"
      className="anchor-top-28 lg:pb-24"
      image={image}
      badge="Czego się nauczysz"
      title={title}
      description={description}
      cards={cards}
      cardsCategory={category}
    />
  )
}
