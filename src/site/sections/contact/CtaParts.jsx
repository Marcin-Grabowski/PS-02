import { buttonVariants } from '@/components/ui/button.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'

/**
 * Wspólne części wariantów sekcji CTA final z Figmy (CtaFinal: Dark, CtaBanner: Business banner), żeby
 * przycisk i poświata miały jedno źródło.
 */

/**
 * Przycisk z linkiem; bez `href` jest wyłączony (strona docelowa jeszcze nie istnieje).
 * `cn` jest konieczne: scala sprzeczne klasy z buttonVariants (np. border-transparent i kolor ramki),
 * tak jak robi to komponent Button.
 */
export function CtaAction({ label, href, variant }) {
  return (
    <a {...linkProps(href)} className={cn(buttonVariants({ variant }))}>
      {label}
    </a>
  )
}

/**
 * Figma: decoration-top, rozmyta magentowa poświata w lewym górnym rogu ciemnego tła. Rodzic musi mieć
 * `relative` i `overflow-hidden`, a treść obok `relative`, żeby leżała nad poświatą.
 */
export function CtaGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[-65.2px] -left-11.75 size-55.5 rounded-full bg-decoration-primary opacity-20 blur-2xl"
    />
  )
}
