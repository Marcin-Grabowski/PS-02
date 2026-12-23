import { Icon } from '@/components/ui/icon.jsx'
import { NavigationMenuContent, NavigationMenuLink } from '@/components/ui/navigation-menu.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'
import { cn } from '@/lib/utils'
import { ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { getLongCourse } from '@/site/long-courses.js'
import { CONTACT_PATH, SHORT_COURSES_PATH, longCoursePath, shortCoursePath } from '@/site/routes.js'
import { NEAREST_SHORT_COURSE, startLabel } from '@/site/short-course-pages.js'
import { SHORT_COURSES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'
import { CTA_CLASS, FOCUS_CLASS } from '@/site/sections/layout/header-styles.js'
import alarmIcon from '@/assets/icons/alarm-24.svg'
import menuBookIcon from '@/assets/icons/menu-book.svg'

// Content of the "Kursy" menu (desktop panel and mobile view). Header.jsx loads it lazily: course data and icons stay
// out of the main JS file, and the module is fetched in the background after start and on hover/focus of the "Kursy"
// button.
// CTA_HREF (the Kontakt page) is the target of the button in the mega menu banner.
const CTA_HREF = CONTACT_PATH

// Figma: Header / Menu panel kind=megas. Annual courses in mockup order (2 × 2 grid, by rows); title, category color,
// major icon and URL from long-courses.js (as on the course cards), short descriptions from the mockup.
const ANNUAL_MENU = [
  { slug: 'grafika-3d', description: 'Modelowanie, animacja, wizualizacje' },
  { slug: 'web-designer-ui-ux', description: 'Badania UX, Figma, strony www' },
  { slug: 'grafika-dtp', description: 'Skład i przygotowanie do druku' },
  { slug: 'graphic-designer', description: 'Identyfikacja i reklama' },
].map(({ slug, description }) => {
  const course = getLongCourse(slug)
  return { title: course.title, description, href: longCoursePath(slug), color: course.category, icon: course.icon }
})

// Catalog: brand color, menu_book icon. The nearest course takes the color and icon from its card on the course list.
const nearest = SHORT_COURSES.find(({ slug }) => slug === NEAREST_SHORT_COURSE.slug)
const SHORT_MENU = [
  {
    title: 'Katalog kursów',
    description: `${SHORT_COURSES.length} kursów`,
    href: SHORT_COURSES_PATH,
    color: 'brand',
    icon: menuBookIcon,
  },
  {
    title: NEAREST_SHORT_COURSE.title,
    description: `Najbliższy kurs, start ${startLabel(NEAREST_SHORT_COURSE)}`,
    href: shortCoursePath(NEAREST_SHORT_COURSE.slug),
    color: nearest.category,
    icon: nearest.icon,
  },
]

const COURSE_GROUPS = [
  { label: 'Kursy roczne', items: ANNUAL_MENU },
  { label: 'Kursy krótkie', items: SHORT_MENU },
]

/**
 * Figma: Header / Menu item (button=false): Art-icon md, title body/md/semibold, description body/sm; hover
 * color/bg/muted.
 * `as`: NavigationMenuLink in the desktop panel, a plain `a` in the mobile menu (there is no NavigationMenu
 * there).
 */
function MenuItem({ title, description, href, color, icon, iconSize, as: Link = NavigationMenuLink, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn('flex items-start gap-3 rounded-2xl px-3 py-4 transition-colors hover:bg-muted', FOCUS_CLASS)}
    >
      <Wrapper type="soft" color={color} size="md">
        <Icon src={icon} size={iconSize} />
      </Wrapper>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-body-md font-semibold">{title}</span>
        <span className="text-body-sm text-muted-foreground">{description}</span>
      </span>
    </Link>
  )
}

/** Figma: Header / Menu panel kind=megas: annual courses and short courses, with a CTA row below a separator (Menu
   item button=true). */
export function CoursesMenu() {
  return (
    <NavigationMenuContent className="w-(--anchor-width)">
      <div className="flex gap-4 p-6">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <p className="px-3 text-xs font-medium">Kursy roczne</p>
          <ul className="grid grid-cols-2 gap-4">
            {ANNUAL_MENU.map((item) => (
              <li key={item.title}>
                <MenuItem {...item} />
              </li>
            ))}
          </ul>
        </div>
        {/* Figma: 411 px, i.e. 1/3 of the 1280 px panel interior; on a narrower screen the column shrinks with the
            panel. */}
        <div className="flex w-1/3 min-w-0 flex-col gap-4">
          <p className="pl-3 text-xs font-medium">Kursy krótkie</p>
          <ul className="flex flex-col gap-4">
            {SHORT_MENU.map((item) => (
              <li key={item.title}>
                <MenuItem {...item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Separator />
      <div className="p-6">
        <div className="flex items-start gap-2 px-3 py-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Wrapper type="soft" color="brand" size="md">
              <Icon src={alarmIcon} />
            </Wrapper>
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-body-md font-semibold">
                Nabór na kursy roczne {ENROLLMENT_SEASON} trwa. Nie wiesz, który kierunek wybrać? Zapytaj sekretariat.
              </p>
              <p className="text-body-sm text-muted-foreground">Identyfikacja i reklama</p>
            </div>
          </div>
          <NavigationMenuLink href={CTA_HREF} className={cn(CTA_CLASS, 'shrink-0')}>
            {CTA_LABELS.askCourse}
          </NavigationMenuLink>
        </div>
      </div>
    </NavigationMenuContent>
  )
}

/** Figma: mobile menu=mega: annual course and short course groups, items as in the desktop mega menu. */
export function MobileCoursesNav({ label, onNavigate }) {
  return (
    <nav aria-label={label} className="flex flex-col gap-3 px-2 py-3">
      {COURSE_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-2">
          <p className="pl-3 text-xs font-medium">{group.label}</p>
          <ul>
            {group.items.map((item) => (
              <li key={item.title}>
                <MenuItem {...item} as="a" onClick={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
