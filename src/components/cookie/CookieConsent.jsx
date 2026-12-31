import { useEffect, useRef, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import CookiePreferences from '@/components/cookie/CookiePreferences.jsx'
import { cookieDialog } from '@/components/cookie/cookie-dialog.js'
import { Button } from '@/components/ui/button.jsx'
import { hasConsent, saveConsent } from '@/lib/consent.js'
import { linkProps } from '@/lib/link-props.js'
import { PRIVACY_PATH } from '@/site/routes.js'

// Narrower buttons that wrap, so that "Akceptuj" and "Odrzuć" fit side by side even at 320 px.
const CHOICE_CLASS = 'h-auto min-h-12 px-3 py-2 text-center leading-5 whitespace-normal'

/**
 * First-visit banner. Does not block the page. Reserves space below itself so it does not cover the footer or the
 * focused element (WCAG 2.4.11); index.css hides the sign-up bar.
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

/** Banner and settings dialog, once for the whole site. */
export default function CookieConsent() {
  // The stored choice is in localStorage, which the server does not have: the banner appears only in the browser.
  const [bannerOpen, setBannerOpen] = useState(false)
  const decidedOnBanner = useRef(false)

  useEffect(() => setBannerOpen(!hasConsent()), [])

  // The banner disappears together with the button that had focus, so focus moves to the content (without scrolling).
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
          // Saving from a dialog opened from the banner: the button that opened it disappears with the banner.
          decidedOnBanner.current = bannerOpen
          decide(decision)
        }}
        finalFocus={() => {
          if (!decidedOnBanner.current) return true
          decidedOnBanner.current = false
          // Base UI would swap a returned element for the first link inside it, so we set focus ourselves.
          focusMain()?.focus({ preventScroll: true })
          return false
        }}
      />
    </>
  )
}
