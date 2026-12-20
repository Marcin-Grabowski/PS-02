import { useEffect, useRef, useState } from 'react'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Logo } from '@/components/ui/logo.jsx'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'
import { ENROLLMENT_DEADLINE, ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { getHeaderCta } from '@/site/header-cta.js'
import { getLongCourse } from '@/site/long-courses.js'
import { NEAREST_SHORT_COURSE, startLabel } from '@/site/short-course-content.js'
import {
  ABOUT_PATH,
  ADMISSIONS_PATH,
  FUNDING_PATH,
  FOR_COMPANIES_PATH,
  BLOG_PATH,
  CONTACT_PATH,
  SHORT_COURSES_PATH,
  longCoursePath,
  shortCoursePath,
} from '@/site/routes.js'
import { SHORT_COURSES } from '@/site/short-courses.js'
import alarmIcon from '@/assets/icons/alarm-24.svg'
import chevronLeftIcon from '@/assets/icons/chevron-left.svg'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import closeIcon from '@/assets/icons/close.svg'
import dehazeIcon from '@/assets/icons/dehaze.svg'
import menuBookIcon from '@/assets/icons/menu-book.svg'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Na desktopie Kursy otwierają mega menu (`mega`), a Rekrutacja dropdown z linkami (`items`), jak Header / Menu panel
// kind=megas i kind=kind4 w Figmie. W menu mobilnym te pozycje są przyciskami ze strzałką, które otwierają widok
// podmenu (mobile menu=mega i menu=group).
const NAV_LINKS = [
  { label: 'Kursy', href: '/#long-courses', mega: true },
  {
    label: 'Rekrutacja',
    href: ADMISSIONS_PATH,
    items: [
      { label: 'Rekrutacja', href: ADMISSIONS_PATH },
      { label: 'Dofinansowanie', href: FUNDING_PATH },
    ],
  },
  { label: 'Dla firm', href: FOR_COMPANIES_PATH },
  { label: 'O nas', href: ABOUT_PATH },
  { label: 'Blog', href: BLOG_PATH },
  { label: 'Kontakt', href: CONTACT_PATH },
]

const MENU_ID = 'site-menu'

const FOCUS_CLASS =
  'outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring'

// Figma: Header / Navigation link (default → hover w kolorze color/text/link-hover, focus: obwódka 2 px color/ring).
const NAV_LINK_CLASS = cn(
  'flex items-center rounded-sm py-3 text-body-md transition-colors hover:text-link-hover aria-disabled:pointer-events-none aria-disabled:text-disabled',
  FOCUS_CLASS,
)

// Figma: CTA w nagłówku to Button primary z cieniem shadow/sm (sam komponent Button jest bez cienia).
// Figma ma wszędzie „Zapytaj o kurs”. Celowe odstępstwo: tekst i cel przycisku w pasku i w menu mobilnym zależą od
// podstrony (header-cta.js). CTA_HREF (podstrona Kontakt) zostaje dla przycisku w banerze mega menu „Kursy”.
const CTA_CLASS = cn(buttonVariants(), 'shadow-sm')
const CTA_HREF = CONTACT_PATH

// Figma: Header / Menu panel kind=megas. Kursy roczne w kolejności z makiety (siatka 2 × 2, wierszami); tytuł,
// kolor kategorii, ikona kierunku i adres z long-courses.js (jak na kartach kursów), krótkie opisy z makiety.
const ANNUAL_MENU = [
  { slug: 'grafika-3d', description: 'Modelowanie, animacja, wizualizacje' },
  { slug: 'web-designer-ui-ux', description: 'Badania UX, Figma, strony www' },
  { slug: 'grafika-dtp', description: 'Skład i przygotowanie do druku' },
  { slug: 'graphic-designer', description: 'Identyfikacja i reklama' },
].map(({ slug, description }) => {
  const course = getLongCourse(slug)
  return { title: course.title, description, href: longCoursePath(slug), color: course.category, icon: course.icon }
})

// Katalog: kolor brand, ikona menu_book. Najbliższy kurs bierze kolor i ikonę ze swojej karty na liście kursów.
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

// Położenie panelu (Figma: oba 8 px pod nagłówkiem): mega menu od lewej krawędzi kontenera, dropdown 10 px w lewo
// od przycisku Rekrutacja.
const panelPosition = (containerRef) => (value) =>
  value === 'Kursy' ? { anchor: containerRef } : { alignOffset: -10 }

/**
 * Figma: Header / Menu item (button=false): Art-icon md, tytuł body/md/semibold, opis body/sm; hover color/bg/muted.
 * `as`: NavigationMenuLink w panelu desktop, zwykłe `a` w menu mobilnym (tam nie ma NavigationMenu).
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

/** Figma: Header / Menu panel kind=megas: Kursy roczne i Kursy krótkie, pod separatorem wiersz z CTA (Menu item button=true). */
function CoursesMenu() {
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
        {/* Figma: 411 px, czyli 1/3 wnętrza panelu 1280 px; na węższym ekranie kolumna zwęża się razem z panelem. */}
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

/**
 * Figma: Header (viewport=desktop 1480 i mobile 360, menu=closed oraz mobile menu=list).
 * Od `lg` pasek z linkami i przyciskiem „Zapytaj o kurs”, poniżej logo i przycisk menu, który otwiera listę linków
 * na całym ekranie. Na desktopie Kursy i Rekrutacja otwierają panele (menu=megamenu i menu=dropdown, NavigationMenu).
 * W menu mobilnym (menu=list) Kursy i Rekrutacja otwierają widoki podmenu (menu=mega i menu=group) z przyciskiem
 * „Wstecz” (wraca do listy) i tytułem w pasku; zaproszenie z przyciskiem „Zapytaj o kurs” jest przypięte do dołu
 * ekranu, a przewija się tylko lista nad nim.
 * Nagłówek jest przypięty do góry (fixed), bo sekcje mają już zarezerwowane 80 px pod nim
 * (np. pt-20 w PageBreadcrumb, pt-40 w Hero). Tło jak strony: color/bg/background.
 * Otwarte menu zasłania cały ekran, więc reszta strony (rodzeństwo nagłówka: <main> i <footer>) jest wtedy
 * nieaktywna (`inert`) i się nie przewija, żeby fokus nie uciekał za menu (WCAG 2.4.3 A). Escape zamyka menu
 * i oddaje fokus przyciskowi; menu zamyka się też po poszerzeniu okna do `lg`, gdzie jest pasek linków.
 */
export default function Header() {
  const cta = getHeaderCta(window.location.pathname)
  const [open, setOpen] = useState(false)
  // Otwarty widok podmenu w menu mobilnym: etykieta pozycji z NAV_LINKS albo null (lista).
  const [submenu, setSubmenu] = useState(null)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)
  const backRef = useRef(null)
  const containerRef = useRef(null)
  const returnFocusTo = useRef(null)

  const closeMenu = () => {
    setOpen(false)
    setSubmenu(null)
  }
  const openSubmenu = (label) => {
    returnFocusTo.current = label
    setSubmenu(label)
  }
  const submenuLink = NAV_LINKS.find(({ label }) => label === submenu)

  // Fokus idzie za widokiem: po wejściu w podmenu na „Wstecz”, po powrocie na pozycję, która je otworzyła.
  useEffect(() => {
    if (submenu) backRef.current?.focus()
    else if (returnFocusTo.current) {
      headerRef.current.querySelector(`[data-submenu="${returnFocusTo.current}"]`)?.focus()
      returnFocusTo.current = null
    }
  }, [submenu])

  useEffect(() => {
    if (!open) return undefined
    const header = headerRef.current
    const rest = [...header.parentElement.children].filter((element) => element !== header)
    for (const element of rest) element.inert = true
    document.body.style.overflow = 'hidden'

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      setSubmenu(null)
      returnFocusTo.current = null
      toggleRef.current.focus()
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeOnDesktop = (event) => {
      if (!event.matches) return
      setOpen(false)
      setSubmenu(null)
    }
    document.addEventListener('keydown', closeOnEscape)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      for (const element of rest) element.inert = false
      document.body.style.overflow = ''
      document.removeEventListener('keydown', closeOnEscape)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  return (
    <header
      ref={headerRef}
      className={cn('fixed inset-x-0 top-0 z-50 border-b border-border bg-page', open && 'max-lg:flex max-lg:h-dvh max-lg:flex-col')}
    >
      <div className="section-gutter flex shrink-0 flex-col items-center py-4">
        <div ref={containerRef} className="section-container flex items-center justify-between lg:gap-12">
          {/* Figma: mobile menu=mega i menu=group: w pasku zamiast logo „Wstecz” (chevron_left) i tytuł podmenu. */}
          {submenu && (
            <>
              <button
                ref={backRef}
                type="button"
                aria-label="Wstecz"
                onClick={() => setSubmenu(null)}
                className={cn('flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-sm lg:hidden', FOCUS_CLASS)}
              >
                <Icon src={chevronLeftIcon} />
              </button>
              <p className="text-body-md font-semibold lg:hidden">{submenu}</p>
            </>
          )}
          <Logo className={cn('h-12 w-[160.8px]', submenu && 'max-lg:hidden')} />

          <NavigationMenu
            aria-label="Nawigacja główna"
            positioner={panelPosition(containerRef)}
            className="hidden flex-1 items-center justify-between lg:flex"
          >
            {/* Od lg do xl odstęp 16 px zamiast 24, żeby linki i najdłuższy przycisk („Zapisz się na kurs”) mieściły się w wierszu. */}
            <NavigationMenuList className="flex items-center gap-4 xl:gap-6">
              {NAV_LINKS.map(({ label, href, items, mega }) => (
                <NavigationMenuItem key={label} value={label}>
                  {mega ? (
                    <>
                      <NavigationMenuTrigger className={NAV_LINK_CLASS}>{label}</NavigationMenuTrigger>
                      <CoursesMenu />
                    </>
                  ) : items ? (
                    <>
                      <NavigationMenuTrigger className={NAV_LINK_CLASS}>{label}</NavigationMenuTrigger>
                      {/* Figma: Header / Menu panel kind=group (9006:273938): padding 12 góra i dół, 24 z lewej, 64 z prawej. */}
                      <NavigationMenuContent className="py-3 pr-16 pl-6">
                        <ul>
                          {items.map((item) => (
                            <li key={item.label}>
                              <NavigationMenuLink href={item.href} className={NAV_LINK_CLASS}>
                                {item.label}
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <a {...linkProps(href)} className={NAV_LINK_CLASS}>
                      {label}
                    </a>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
            <a href={cta.href} className={CTA_CLASS}>
              {cta.label}
            </a>
          </NavigationMenu>

          {/* Figma: Header / Menu toggle (48 px, ikona dehaze, po otwarciu close). Nazwa jest stała, stan niesie aria-expanded. */}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={open ? MENU_ID : undefined}
            aria-label="Menu"
            onClick={() => (open ? closeMenu() : setOpen(true))}
            className={cn('flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-sm lg:hidden', FOCUS_CLASS)}
          >
            <Icon src={open ? closeIcon : dehazeIcon} />
          </button>
        </div>
      </div>

      {open && (
        <div id={MENU_ID} className="flex min-h-0 flex-1 flex-col lg:hidden">
          <Separator />
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {submenuLink?.mega ? (
              // Figma: mobile menu=mega: grupy Kursy roczne i Kursy krótkie, pozycje jak w mega menu desktop.
              <>
                <nav aria-label={submenu} className="flex flex-col gap-3 px-2 py-3">
                  {COURSE_GROUPS.map((group) => (
                    <div key={group.label} className="flex flex-col gap-2">
                      <p className="pl-3 text-xs font-medium">{group.label}</p>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item.title}>
                            <MenuItem {...item} as="a" onClick={closeMenu} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </nav>
                <Separator />
              </>
            ) : submenuLink ? (
              // Figma: mobile menu=group: linki podmenu (body/md/semibold, wiersz 48 px).
              <>
                <nav aria-label={submenu} className="px-5 py-4">
                  <ul>
                    {submenuLink.items.map((item) => (
                      <li key={item.label}>
                        <a href={item.href} onClick={closeMenu} className={cn(NAV_LINK_CLASS, 'font-semibold')}>
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <Separator />
              </>
            ) : (
              <nav aria-label="Nawigacja główna" className="px-5 py-3">
                <ul>
                  {NAV_LINKS.map(({ label, href, items, mega }) => (
                    <li key={label}>
                      {/* Figma: Header / Navigation link mobile (body/md/semibold, wiersz 48 px). Pozycja z podmenu
                          jest przyciskiem ze strzałką chevron_right, który otwiera widok podmenu. */}
                      {items || mega ? (
                        <button
                          type="button"
                          data-submenu={label}
                          onClick={() => openSubmenu(label)}
                          className={cn(NAV_LINK_CLASS, 'w-full cursor-pointer gap-1 font-semibold')}
                        >
                          {label}
                          <Icon src={chevronRightIcon} />
                        </button>
                      ) : (
                        <a {...linkProps(href)} onClick={closeMenu} className={cn(NAV_LINK_CLASS, 'font-semibold')}>
                          {label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
          {/* Figma: Header / Menu item button=true, viewport=mobile, bez ikony (zaproszenie z przyciskiem), przypięte
              do dołu. Tytuł subtitle/semibold i podpis caption/medium na środku; w makiecie teksty to szablon
              („Title”, „<termin>”), termin jak w nagłówku strony Rekrutacja. */}
          <div className="flex shrink-0 flex-col gap-4 px-5 py-4">
            {cta.recruitment && (
              <div className="flex flex-col items-center gap-1 text-center">
                <p className="text-subtitle font-semibold">Rekrutacja trwa</p>
                <p className="text-xs font-medium text-muted-foreground">Nabór na kursy trwa do {ENROLLMENT_DEADLINE}</p>
              </div>
            )}
            <a href={cta.href} onClick={closeMenu} className={cn(CTA_CLASS, 'w-full')}>
              {cta.label}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
