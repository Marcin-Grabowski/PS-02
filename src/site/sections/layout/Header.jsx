import { useEffect, useRef, useState } from 'react'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Logo } from '@/components/ui/logo.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'
import { ABOUT_PATH, REKRUTACJA_PATH, DLA_FIRM_PATH, DOFINANSOWANIE_PATH } from '@/site/routes.js'
import closeIcon from '@/assets/icons/close.svg'
import arrowDownIcon from '@/assets/icons/keyboard-arrow-down.svg'
import arrowUpIcon from '@/assets/icons/keyboard-arrow-up.svg'
import dehazeIcon from '@/assets/icons/dehaze.svg'
import globeIcon from '@/assets/icons/globe.svg'

// Strony „Dla firm” i „Blog” jeszcze nie istnieją, więc nie mają `href`: link jest wyłączony (linkProps).
// Kursy i Rekrutacja są w Figmie linkami z rozwijanym menu (mega menu, dropdown). Dropdown ma na razie tylko
// Rekrutacja na desktopie; Kursy i menu mobilne to zwykłe linki bez strzałek.
const NAV_LINKS = [
  { label: 'Kursy', href: '/#kursy-roczne' },
  { label: 'Rekrutacja', href: REKRUTACJA_PATH },
  { label: 'Dla firm', href: DLA_FIRM_PATH },
  { label: 'O nas', href: ABOUT_PATH },
  { label: 'Blog' },
  { label: 'Kontakt', href: '/#kontakt' },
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
// Prowadzi do formularza na stronie głównej, jak link „Kontakt”.
const CTA_CLASS = cn(buttonVariants(), 'shadow-sm')
const CTA_HREF = '/#kontakt'

/**
 * Figma: Header (viewport=desktop 1480 i mobile 360, menu=closed oraz mobile menu=list).
 * Od `lg` pasek z linkami i przyciskiem „Zapytaj o kurs”, poniżej logo i przycisk menu, który otwiera listę linków
 * na całym ekranie. Widoków z rozwijanym menu (desktop menu=mega, mobile mega i group) nie ma.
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
        <div className="section-container flex items-center justify-between lg:gap-12">
          <Logo className="h-12 w-[160.8px]" />

          <nav aria-label="Nawigacja główna" className="hidden flex-1 items-center justify-between lg:flex">
            {/* react nav jest schowane poniewaz chce dodac html-css hero nav z dropdownem
            
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a {...linkProps(href)} className={NAV_LINK_CLASS}>
                    {label}
                  </a>
                </li>
              ))}
            </ul> */}
            <ul className="flex items-center gap-6">
              <li>
                <a href="/#kursy-roczne" className={NAV_LINK_CLASS}>Kursy</a>
              </li>
              {/* Zachowanie: src/lib/dropdown.js. aria-expanded i hidden są tu stałe, zmienia je skrypt. */}
              <li data-dropdown className="relative">
                <button
                  type="button"
                  aria-expanded="false"
                  aria-controls="menu-rekrutacja"
                  className={cn(NAV_LINK_CLASS, 'group cursor-pointer gap-1 aria-expanded:text-link-hover')}
                >
                  Rekrutacja
                  <Icon src={arrowDownIcon} className="group-aria-expanded:hidden" />
                  <Icon src={arrowUpIcon} className="hidden group-aria-expanded:inline-block" />
                </button>
                <ul
                  id="menu-rekrutacja"
                  hidden
                  className="absolute -left-4 top-full mt-6 w-max rounded-2xl bg-popover p-6 text-popover-foreground before:absolute before:inset-x-0 before:bottom-full before:h-6"
                >
                  <li>
                    <a href={REKRUTACJA_PATH} className={NAV_LINK_CLASS}>Rekrutacja</a>
                  </li>
                  <li>
                    <a href={DOFINANSOWANIE_PATH} className={NAV_LINK_CLASS}>Dofinansowanie</a>
                  </li>
                </ul>
              </li>
              <li>
                <a href={DLA_FIRM_PATH} className={NAV_LINK_CLASS}>Dla firm</a>
              </li>
              <li>
                <a href={ABOUT_PATH} className={NAV_LINK_CLASS}>O nas</a>
              </li>
              <li>
                <a {...linkProps()} className={NAV_LINK_CLASS}>Blog</a>
              </li>
              <li>
                <a href="/#kontakt" className={NAV_LINK_CLASS}>Kontakt</a>
              </li>
            </ul>
            <a href={CTA_HREF} className={CTA_CLASS}>
              Zapytaj o kurs
            </a>
          </nav>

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
      </div >

      {
        open && (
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
        )
      }
    </header >
  )
}
