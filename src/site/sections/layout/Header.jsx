import { useEffect, useState } from 'react'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Logo } from '@/components/ui/logo.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'
import { cn } from '@/lib/utils'
import { ABOUT_PATH } from '@/site/About.jsx'
import { REKRUTACJA_PATH } from '@/site/Rekrutacja.jsx'
import closeIcon from '@/assets/icons/close.svg'
import dehazeIcon from '@/assets/icons/dehaze.svg'
import globeIcon from '@/assets/icons/globe.svg'

// Adresy pozostałych podstron nie są jeszcze znane, więc te linki wskazują na „#” (jak w stopce).
// Kursy i Rekrutacja są w Figmie linkami z rozwijanym menu (mega menu, dropdown); tu są zwykłymi linkami bez strzałek.
const NAV_LINKS = [
  { label: 'Kursy', href: '/#kursy-roczne' },
  { label: 'Rekrutacja', href: REKRUTACJA_PATH },
  { label: 'Dla firm', href: '#' },
  { label: 'O nas', href: ABOUT_PATH },
  { label: 'Blog', href: '#' },
  { label: 'Kontakt', href: '/#kontakt' },
]

const MENU_ID = 'site-menu'

const FOCUS_CLASS =
  'outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring'

// Figma: Header / Navigation link (default → hover w kolorze color/text/link-hover, focus: obwódka 2 px color/ring).
const NAV_LINK_CLASS = cn(
  'flex items-center rounded-sm py-3 text-body-md transition-colors hover:text-link-hover',
  FOCUS_CLASS,
)

// Figma: CTA w nagłówku to Button primary z cieniem shadow/sm (sam komponent Button jest bez cienia).
const CTA_CLASS = cn(buttonVariants(), 'shadow-sm')

/**
 * Figma: Header (viewport=desktop 1480 i mobile 360, menu=closed oraz mobile menu=list).
 * Od `lg` pasek z linkami i przyciskiem „Zapytaj o kurs”, poniżej logo i przycisk menu, który otwiera listę linków
 * na całym ekranie. Widoków z rozwijanym menu (desktop menu=mega, mobile mega i group) nie ma.
 * Nagłówek jest przypięty do góry (fixed), bo sekcje mają już zarezerwowane 80 px pod nim
 * (np. pt-20 w PageBreadcrumb, pt-40 w Hero). Tło jak strony: color/bg/background.
 */
export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 bg-page', open && 'max-lg:flex max-lg:h-dvh max-lg:flex-col')}>
      <div className="section-gutter flex shrink-0 flex-col items-center py-4">
        <div className="section-container flex items-center justify-between lg:gap-12">
          <Logo className="h-12 w-[160.8px]" />

          <nav aria-label="Nawigacja główna" className="hidden flex-1 items-center justify-between lg:flex">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={NAV_LINK_CLASS}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#" className={CTA_CLASS}>
              Zapytaj o kurs
            </a>
          </nav>

          {/* Figma: Header / Menu toggle (48 px, ikona dehaze, po otwarciu close). */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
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
                  <a href={href} onClick={() => setOpen(false)} className={cn(NAV_LINK_CLASS, 'font-semibold')}>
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
              <a href="#" onClick={() => setOpen(false)} className={cn(CTA_CLASS, 'w-full')}>
                Zapytaj o kurs
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
