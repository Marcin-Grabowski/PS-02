import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import careerMedia from '@/assets/long-course/career-media.jpg'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

// Default content (Web Designer UI/UX); the other annual courses pass their own from long-course-content.js. The icon
// color is the Web i UX category. In Figma all four cards have the same screenshot_monitor icon, so they do here too;
// own icons will come when the design provides them.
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

// Mobile (Figma 8532:4417): 72 px card (radius xl, padding 16, 40 px icon, both lines 14/20, no shadow).
const MOBILE_CARD =
  'w-full max-sm:h-auto max-sm:shadow-none max-sm:[&_p]:text-sm max-sm:[&_p]:leading-5'

/**
 * Props (`description`, `cards`, `category`) take the content of another annual course; the defaults are Web
 * Designer UI/UX.
 * Figma: "career-paths" (6655:56192), i.e. Section / Media split (media=left, content=cards), like CourseLearn,
 * but cards without a border. In Figma the badge has the placeholder text "Default", so the label is the anchor
 * menu link name. The id "career-paths" is the target of the fourth link in CourseAnchorNav. Padding: 96 px top
 * from lg (padding/section/y), 48 px bottom. Scroll-mt puts the content about 160 px below the top of the window
 * (below the header and menu bar): 112 + 48 px padding on mobile, 64 + 96 px from lg.
 * Audit R07 (P2): the section shows no specific projects or teachers; consider a captioned sample project or
 * staff. The disclaimer about portfolio and experience is already in the description.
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
