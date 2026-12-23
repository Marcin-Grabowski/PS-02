import campaignIcon from '@/assets/icons/campaign.svg'
import deployedCodeIcon from '@/assets/icons/deployed-code.svg'
import printAddIcon from '@/assets/icons/print-add.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import { longCoursePath, normalizePath } from '@/site/routes.js'

// Annual courses: a single source of titles, URLs and descriptions for cards (LongCourses, AnnualCourses), the footer,
// the menu and the course page, so that a link never points to a URL the page does not recognise.
// - `lead`: intro on the course page (CourseHero);
// - `cardDescription`, `category`, `icon`: course card (CardCourse).
export const LONG_COURSE_PAGES = [
  {
    slug: 'grafika-3d',
    title: 'Grafika 3D',
    lead: 'Zbudujesz trójwymiarową scenę i pokażesz ją w ruchu. Podczas pracy w Blenderze, Mayi i Cinema 4D poznasz techniki modelowania i animacji wykorzystywane w grach, filmie i wizualizacjach architektonicznych.',
    category: 'grafika-3d',
    icon: deployedCodeIcon,
    cardDescription:
      'Wizualizacje i animacje do gier, filmu i architektury. Pracujesz w programach Blender, Cinema 4D, Maya, ZBrush, Unity i After Effects.',
  },
  {
    slug: 'grafika-dtp',
    title: 'Grafika DTP',
    lead: 'Złożysz własny katalog w InDesignie i przygotujesz go do druku. Połączysz tekst, zdjęcia opracowane w Photoshopie i ilustracje z Illustratora w spójną publikację.',
    category: 'dtp-i-druk',
    icon: printAddIcon,
    cardDescription:
      'Przygotowujesz publikacje do druku w InDesignie, Photoshopie i Illustratorze. Poznajesz techniki drukowania i składasz własny katalog.',
  },
  {
    slug: 'web-designer-ui-ux',
    title: 'Web Designer UI/UX',
    lead: 'Zbadasz potrzeby użytkowników i na tej podstawie zaprojektujesz interfejs w Figmie. Nauczysz się budować strony w Webflow i WordPressie oraz pisać HTML i CSS. Gotowe projekty wykorzystasz w portfolio.',
    category: 'web-i-ux',
    icon: screenshotMonitorIcon,
    cardDescription:
      'Projektujesz interfejsy w Figmie, badasz potrzeby użytkowników i budujesz strony w WordPressie, Webflow oraz HTML i CSS.',
  },
  {
    slug: 'graphic-designer',
    title: 'Graphic Designer',
    lead: 'Zaprojektujesz serię reklam do internetu i druku. Przygotujesz grafiki w Photoshopie i Illustratorze, napiszesz do nich teksty i dodasz ruch w After Effects. Z tych materiałów złożysz zestaw do mediów społecznościowych.',
    category: 'grafika-i-marketing',
    icon: campaignIcon,
    cardDescription:
      'Reklama do internetu i druku w Photoshopie, Illustratorze i InDesignie. Do tego copywriting z AI, film w After Effects i pakiet do social mediów.',
  },
]

export const getLongCourse = (slug) => LONG_COURSE_PAGES.find((course) => course.slug === slug)

/** The course whose page is `pathname` (with or without a trailing slash), or undefined. */
export function findLongCourse(pathname) {
  const path = normalizePath(pathname)
  return LONG_COURSE_PAGES.find(({ slug }) => path === longCoursePath(slug))
}
