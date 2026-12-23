import descriptionIcon from '@/assets/icons/description.svg'
import codeXmlIcon from '@/assets/icons/code-xml.svg'
import editLineIcon from '@/assets/icons/edit-line.svg'
import globeIcon from '@/assets/icons/globe.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import videocamIcon from '@/assets/icons/videocam.svg'
import learnMedia from '@/assets/long-course/learn-media.jpg'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Default content (Web Designer UI/UX); the other annual courses pass their own from long-course-content.js. The icon
// color is the Web i UX category. Globe is drawn at 32 px.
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
 * Props (`title`, `description`, `cards`, `category`) take the content of another annual course; the defaults are
 * Web Designer UI/UX. Figma: Section / Media split (media=left, content=cards). In Figma the badge has the
 * placeholder text "Default", so the label is the anchor menu link name (like "Dla kogo" in CourseAudience). The
 * id "outcomes" is the target of the second link in CourseAnchorNav. The section has only 48 px top padding, so
 * anchor-top leaves room below the header and menu bar after scrolling (80 + 72 px + 8 px of breathing room).
 * Bottom padding is 96 px from lg (padding/section/y).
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
