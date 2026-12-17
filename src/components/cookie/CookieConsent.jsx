import { useEffect, useRef, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import CookiePreferences from '@/components/cookie/CookiePreferences.jsx'
import { cookieDialog } from '@/components/cookie/cookie-dialog.js'
import { Button } from '@/components/ui/button.jsx'
import { hasConsent, saveConsent } from '@/lib/consent.js'
import { linkProps } from '@/lib/link-props.js'
import { PRIVACY_PATH } from '@/site/routes.js'

// Węższe przyciski z zawijaniem, żeby „Akceptuj” i „Odrzuć” mieściły się obok siebie także przy 320 px.
const CHOICE_CLASS = 'h-auto min-h-12 px-3 py-2 text-center leading-5 whitespace-normal'

/**
 * Baner przy pierwszej wizycie. Nie blokuje strony. Rezerwuje pod sobą miejsce, żeby nie zasłaniał stopki ani
 * elementu z fokusem (WCAG 2.4.11); pasek zapisu chowa index.css.
 */
function CookieBanner({ onDecide }) {
  const ref = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    const observer = new ResizeObserver(() => {
      const space = `${ref.current.offsetHeight + 16}px`
      root.style.scrollPaddingBottom = space
      document.body.style.paddingBottom = space
    })
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      root.style.scrollPaddingBottom = ''
      document.body.style.paddingBottom = ''
    }
  }, [])

  return (
    <section
      ref={ref}
      data-slot="cookie-banner"
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-0 bottom-0 z-50 flex max-h-[80dvh] flex-col gap-4 overflow-y-auto rounded-t-2xl border border-border bg-card p-5 shadow-md sm:inset-x-auto sm:bottom-4 sm:left-4 sm:w-md sm:rounded-2xl"
    >
      <div className="flex flex-col gap-2">
        <h2 id="cookie-banner-title" className="text-body-md font-semibold">
          Pliki cookies
        </h2>
        <p className="text-body-sm">
          Nie śledzimy Cię: nie używamy analityki ani reklam. Zapamiętujemy tylko Twój wybór w tym oknie. Więcej w{' '}
          <a {...linkProps(PRIVACY_PATH)} className="underline">
            polityce prywatności
          </a>
          .
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Button className={CHOICE_CLASS} onClick={() => onDecide('accepted')}>
          Akceptuj wszystkie
        </Button>
        <Button className={CHOICE_CLASS} onClick={() => onDecide('rejected')}>
          Odrzuć wszystkie
        </Button>
        <Dialog.Trigger handle={cookieDialog} render={<Button variant="outline" />} className="col-span-2">
          Dostosuj ustawienia
        </Dialog.Trigger>
      </div>
    </section>
  )
}

/** Baner i okno ustawień, raz dla całej strony. */
export default function CookieConsent() {
  const [bannerOpen, setBannerOpen] = useState(() => !hasConsent())
  const decidedOnBanner = useRef(false)

  // Baner znika razem z przyciskiem, który miał fokus, więc fokus trafia na treść (bez przewijania).
  const focusMain = () => document.getElementById('main')

  function decide(decision) {
    saveConsent(decision)
    setBannerOpen(false)
  }

  return (
    <>
      {bannerOpen && (
        <CookieBanner
          onDecide={(decision) => {
            decide(decision)
            focusMain()?.focus({ preventScroll: true })
          }}
        />
      )}
      <CookiePreferences
        onSave={(decision) => {
          // Zapis z okna otwartego z banera: przycisk, który je otworzył, zniknie razem z banerem.
          decidedOnBanner.current = bannerOpen
          decide(decision)
        }}
        finalFocus={() => {
          if (!decidedOnBanner.current) return true
          decidedOnBanner.current = false
          // Zwrócony element Base UI zamieniłby na pierwszy link w środku, więc fokus ustawiamy sami.
          focusMain()?.focus({ preventScroll: true })
          return false
        }}
      />
    </>
  )
}
