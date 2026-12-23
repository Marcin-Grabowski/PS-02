import { lazy, Suspense, useEffect, useRef, useState } from 'react'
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
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'
import { CTA_CLASS, FOCUS_CLASS } from '@/site/sections/layout/header-styles.js'
import { ENROLLMENT_DEADLINE } from '@/site/enrollment.js'
import { getHeaderCta } from '@/site/header-cta.js'
import {
  ABOUT_PATH,
  ADMISSIONS_PATH,
  FUNDING_PATH,
  FOR_COMPANIES_PATH,
  BLOG_PATH,
  CONTACT_PATH,
} from '@/site/routes.js'
import chevronLeftIcon from '@/assets/icons/chevron-left.svg'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import closeIcon from '@/assets/icons/close.svg'
import dehazeIcon from '@/assets/icons/dehaze.svg'

// On desktop, Kursy opens a mega menu (`mega`) and Rekrutacja a dropdown with links (`items`), like Header / Menu
// panel kind=megas and kind=kind4 in Figma. In the mobile menu these items are buttons with an arrow that open a
// submenu view (mobile menu=mega and menu=group).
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

// The content of the "Kursy" menu (course data, icons) is in a separate JS file so as not to grow the main one. It is
// fetched in the background when the browser is idle, and immediately on hover or focus of the "Kursy" button, so it
// is already there when the menu opens.
const loadCoursesMenu = () => import('@/site/sections/layout/CoursesMenu.jsx')
const CoursesMenu = lazy(() => loadCoursesMenu().then((module) => ({ default: module.CoursesMenu })))
const MobileCoursesNav = lazy(() => loadCoursesMenu().then((module) => ({ default: module.MobileCoursesNav })))

const MENU_ID = 'site-menu'



// Figma: Header / Navigation link (default → hover in color/text/link-hover, focus: 2 px color/ring outline).
const NAV_LINK_CLASS = cn(
  'flex items-center rounded-sm py-3 text-body-md transition-colors hover:text-link-hover aria-disabled:pointer-events-none aria-disabled:text-disabled',
  FOCUS_CLASS,
)

// Figma: the header CTA is Button primary with shadow/sm (the Button component itself has no shadow). Figma has
// "Zapytaj o kurs" everywhere. Deliberate departure: the text and target of the button in the bar and the mobile menu
// depend on the page (header-cta.js). The button in the "Kursy" mega menu banner (CoursesMenu.jsx) always leads to the
// Kontakt page.

// Panel position (Figma: both 8 px below the header): the mega menu from the container's left edge, the dropdown 10 px
// left of the Rekrutacja button.
const panelPosition = (containerRef) => (value) =>
  value === 'Kursy' ? { anchor: containerRef } : { alignOffset: -10 }

/**
 * Figma: Header (viewport=desktop 1480 and mobile 360, menu=closed and mobile menu=list).
 * From `lg` a bar with links and the "Zapytaj o kurs" button, below that the logo and a menu button that opens a
 * full-screen list of links. On desktop Kursy and Rekrutacja open panels (menu=megamenu and menu=dropdown,
 * NavigationMenu). In the mobile menu (menu=list) Kursy and Rekrutacja open submenu views (menu=mega and
 * menu=group) with a "Wstecz" button (back to the list) and a title in the bar; the invitation with the "Zapytaj o
 * kurs" button is pinned to the bottom of the screen, and only the list above it scrolls.
 * The header is pinned to the top (fixed), because sections already reserve 80 px below it (e.g. pt-20 in
 * PageBreadcrumb, pt-40 in Hero). Background as the page: color/bg/background.
 * An open menu covers the whole screen, so the rest of the page (the header's siblings: <main> and <footer>) is
 * then inactive (`inert`) and does not scroll, so focus cannot escape behind the menu (WCAG 2.4.3 A). Escape
 * closes the menu and returns focus to the button; the menu also closes when the window widens to `lg`, where the
 * link bar is.
 */
export default function Header() {
  const cta = getHeaderCta(window.location.pathname)
  const [open, setOpen] = useState(false)
  // The open submenu view in the mobile menu: the label of a NAV_LINKS item, or null (the list).
  const [submenu, setSubmenu] = useState(null)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)
  const backRef = useRef(null)
  const containerRef = useRef(null)
  const returnFocusTo = useRef(null)

  // The "Kursy" menu is fetched in the background when the browser is idle (Safari has no requestIdleCallback, hence
  // the timeout).
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(loadCoursesMenu)
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(loadCoursesMenu, 1500)
    return () => clearTimeout(id)
  }, [])

  const closeMenu = () => {
    setOpen(false)
    setSubmenu(null)
  }
  const openSubmenu = (label) => {
    returnFocusTo.current = label
    setSubmenu(label)
  }
  const submenuLink = NAV_LINKS.find(({ label }) => label === submenu)

  // Focus follows the view: to "Wstecz" on entering a submenu, back to the item that opened it on return.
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
          {/* Figma: mobile menu=mega and menu=group: in the bar, "Wstecz" (chevron_left) and the submenu title
              replace the logo. */}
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
            {/* From lg to xl a 16 px gap instead of 24, so the links and the longest button ("Zapisz się na kurs")
                fit on one line. */}
            <NavigationMenuList className="flex items-center gap-4 xl:gap-6">
              {NAV_LINKS.map(({ label, href, items, mega }) => (
                <NavigationMenuItem key={label} value={label}>
                  {mega ? (
                    <>
                      <NavigationMenuTrigger className={NAV_LINK_CLASS} onPointerEnter={loadCoursesMenu} onFocus={loadCoursesMenu}>
                        {label}
                      </NavigationMenuTrigger>
                      <Suspense fallback={null}>
                        <CoursesMenu />
                      </Suspense>
                    </>
                  ) : items ? (
                    <>
                      <NavigationMenuTrigger className={NAV_LINK_CLASS}>{label}</NavigationMenuTrigger>
                      {/* Figma: Header / Menu panel kind=group (9006:273938): padding 12 top and bottom, 24 left,
                          64 right. */}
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

          {/* Figma: Header / Menu toggle (48 px, dehaze icon, close when open). The name is constant,
              aria-expanded carries the state. */}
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
              // Figma: mobile menu=mega: annual course and short course groups, items as in the desktop mega menu.
              <>
                <Suspense fallback={null}>
                  <MobileCoursesNav label={submenu} onNavigate={closeMenu} />
                </Suspense>
                <Separator />
              </>
            ) : submenuLink ? (
              // Figma: mobile menu=group: submenu links (body/md/semibold, 48 px row).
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
                      {/* Figma: Header / Navigation link mobile (body/md/semibold, 48 px row). An item with a
                          submenu is a button with a chevron_right arrow that opens the submenu view. */}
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
          {/* Figma: Header / Menu item button=true, viewport=mobile, without an icon (invitation with a button),
              pinned to the bottom. Title subtitle/semibold and caption/medium caption, centered; the mockup texts
              are a template ("Title", "<termin>"), the date as in the header of the Rekrutacja page. */}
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
