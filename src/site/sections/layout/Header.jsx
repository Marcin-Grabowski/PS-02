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
import { getLongCourse } from '@/site/long-courses.js'
import {
  ABOUT_PATH,
  REKRUTACJA_PATH,
  DOFINANSOWANIE_PATH,
  DLA_FIRM_PATH,
  KONTAKT_PATH,
  SHORT_COURSES_PATH,
  SHORT_COURSE_PATH,
  longCoursePath,
} from '@/site/routes.js'
import { SHORT_COURSES } from '@/site/short-courses.js'
import alarmIcon from '@/assets/icons/alarm-24.svg'
import closeIcon from '@/assets/icons/close.svg'
import dehazeIcon from '@/assets/icons/dehaze.svg'
import globeIcon from '@/assets/icons/globe.svg'

// Blog nie ma jeszcze adresu, więc linkProps wyłącza ten link.
// Na desktopie Kursy otwierają mega menu (`mega`), a Rekrutacja dropdown z linkami (`items`), jak Header / Menu panel
// kind=megas i kind=kind4 w Figmie. W menu mobilnym to na razie zwykłe linki bez strzałek.
const NAV_LINKS = [
  { label: 'Kursy', href: '/#kursy-roczne', mega: true },
  {
    label: 'Rekrutacja',
    href: REKRUTACJA_PATH,
    items: [
      { label: 'Rekrutacja', href: REKRUTACJA_PATH },
      { label: 'Dofinansowanie', href: DOFINANSOWANIE_PATH },
    ],
  },
  { label: 'Dla firm', href: DLA_FIRM_PATH },
  { label: 'O nas', href: ABOUT_PATH },
  { label: 'Blog' },
  { label: 'Kontakt', href: KONTAKT_PATH },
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
// Prowadzi do podstrony Kontakt (formularz), jak link „Kontakt”.
const CTA_CLASS = cn(buttonVariants(), 'shadow-sm')
const CTA_HREF = KONTAKT_PATH

// Figma: Header / Menu panel kind=megas. Kursy roczne w kolejności z makiety (siatka 2 × 2, wierszami); tytuł,
// kolor kategorii i adres z long-courses.js, krótkie opisy i ikona alarm z makiety.
const ANNUAL_MENU = [
  { slug: 'grafika-3d', description: 'Modelowanie, animacja, wizualizacje' },
  { slug: 'web-designer-ui-ux', description: 'Badania UX, Figma, strony www' },
  { slug: 'grafika-dtp', description: 'Skład i przygotowanie do druku' },
  { slug: 'graphic-designer', description: 'Identyfikacja i reklama' },
].map(({ slug, description }) => {
  const course = getLongCourse(slug)
  return { title: course.title, description, href: longCoursePath(slug), color: course.category, icon: alarmIcon }
})

const SHORT_MENU = [
  { title: 'Katalog kursów', description: `${SHORT_COURSES.length} kursów`, href: SHORT_COURSES_PATH },
  { title: 'Blender 3D od podstaw', description: 'Najbliższy kurs, start 18.07.2026', href: SHORT_COURSE_PATH },
].map((item) => ({ ...item, color: 'brand', icon: globeIcon, iconSize: 32 }))

// Położenie panelu (Figma: oba 8 px pod nagłówkiem): mega menu od lewej krawędzi kontenera, dropdown 10 px w lewo
// od przycisku Rekrutacja.
const panelPosition = (containerRef) => (value) =>
  value === 'Kursy' ? { anchor: containerRef } : { alignOffset: -10 }

/** Figma: Header / Menu item (button=false, desktop): Art-icon md, tytuł body/md/semibold, opis body/sm; hover color/bg/muted. */
function MenuItem({ title, description, href, color, icon, iconSize }) {
  return (
    <NavigationMenuLink
      href={href}
      className={cn('flex items-start gap-3 rounded-2xl px-3 py-4 transition-colors hover:bg-muted', FOCUS_CLASS)}
    >
      <Wrapper type="soft" color={color} size="md">
        <Icon src={icon} size={iconSize} />
      </Wrapper>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-body-md font-semibold">{title}</span>
        <span className="text-body-sm text-muted-foreground">{description}</span>
      </span>
    </NavigationMenuLink>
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
            <Wrapper type="soft" color="grafika-i-marketing" size="md">
              <Icon src={alarmIcon} />
            </Wrapper>
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-body-md font-semibold">
                Nabór na kursy roczne 2026/2027 trwa. Nie wiesz, który kierunek wybrać? Zapytaj sekretariat.
              </p>
              <p className="text-body-sm text-muted-foreground">Identyfikacja i reklama</p>
            </div>
          </div>
          <NavigationMenuLink href={CTA_HREF} className={cn(CTA_CLASS, 'shrink-0')}>
            Zapytaj o kurs
          </NavigationMenuLink>
        </div>
      </div>
    </NavigationMenuContent>
  )
}

/**
 * Figma: Header (viewport=desktop 1480 i mobile 360, menu=closed oraz mobile menu=list).
 * Od `lg` pasek z linkami i przyciskiem „Zapytaj o kurs”, poniżej logo i przycisk menu, który otwiera listę linków
 * na całym ekranie. Na desktopie Kursy i Rekrutacja otwierają panele (menu=megamenu i menu=dropdown, NavigationMenu);
 * widoków mobile mega i group jeszcze nie ma.
 * Nagłówek jest przypięty do góry (fixed), bo sekcje mają już zarezerwowane 80 px pod nim
 * (np. pt-20 w PageBreadcrumb, pt-40 w Hero). Tło jak strony: color/bg/background.
 * Otwarte menu zasłania cały ekran, więc reszta strony (rodzeństwo nagłówka: <main> i <footer>) jest wtedy
 * nieaktywna (`inert`) i się nie przewija, żeby fokus nie uciekał za menu (WCAG 2.4.3 A). Escape zamyka menu
 * i oddaje fokus przyciskowi; menu zamyka się też po poszerzeniu okna do `lg`, gdzie jest pasek linków.
 */
export default function Header() {
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const header = headerRef.current
    const rest = [...header.parentElement.children].filter((element) => element !== header)
    for (const element of rest) element.inert = true
    document.body.style.overflow = 'hidden'

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current.focus()
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeOnDesktop = (event) => {
      if (event.matches) setOpen(false)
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
      className={cn('fixed inset-x-0 top-0 z-50 bg-page', open && 'max-lg:flex max-lg:h-dvh max-lg:flex-col')}
    >
      <div className="section-gutter flex shrink-0 flex-col items-center py-4">
        <div ref={containerRef} className="section-container flex items-center justify-between lg:gap-12">
          <Logo className="h-12 w-[160.8px]" />

          <NavigationMenu
            aria-label="Nawigacja główna"
            positioner={panelPosition(containerRef)}
            className="hidden flex-1 items-center justify-between lg:flex"
          >
            <NavigationMenuList className="flex items-center gap-6">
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
                      {/* Figma: Header / Menu panel kind=kind4 (padding 24, z prawej 64). */}
                      <NavigationMenuContent className="py-6 pr-16 pl-6">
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
            <a href={CTA_HREF} className={CTA_CLASS}>
              Zapytaj o kurs
            </a>
          </NavigationMenu>

          {/* Figma: Header / Menu toggle (48 px, ikona dehaze, po otwarciu close). Nazwa jest stała, stan niesie aria-expanded. */}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label="Menu"
            onClick={() => setOpen((value) => !value)}
            className={cn('flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-sm lg:hidden', FOCUS_CLASS)}
          >
            <Icon src={open ? closeIcon : dehazeIcon} />
          </button>
        </div>
      </div>

      {open && (
        <div id={MENU_ID} className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain lg:hidden">
          <Separator />
          <nav aria-label="Nawigacja główna" className="px-5 py-3">
            <ul>
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  {/* Figma: Header / Submenu link mobile (body/md/semibold, wiersz 48 px). */}
                  <a {...linkProps(href)} onClick={() => setOpen(false)} className={cn(NAV_LINK_CLASS, 'font-semibold')}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Separator />
          {/* Figma: Header / Menu item (zaproszenie do rekrutacji z przyciskiem). */}
          <div className="px-1">
            <div className="flex flex-col gap-4 px-3 py-4">
              <div className="flex items-start gap-3">
                <Wrapper type="soft" color="brand" size="md">
                  <Icon src={globeIcon} size={32} />
                </Wrapper>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-body-md font-semibold">Rekrutacja trwa</p>
                  <p className="text-body-sm text-muted-foreground">
                    Nabór na kursy roczne 2026/2027 trwa. Nie wiesz, który kierunek wybrać? Zapytaj sekretariat.
                  </p>
                </div>
              </div>
              <a href={CTA_HREF} onClick={() => setOpen(false)} className={cn(CTA_CLASS, 'w-full')}>
                Zapytaj o kurs
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
