import { cn } from '@/lib/utils'

/**
 * Telefon (`tel:`), e-mail (`mailto:`) albo adres strony w ciągłym tekście. Ma kolor tekstu rodzica, więc działa
 * na jasnym i ciemnym tle, a od zwykłego tekstu odróżnia go podkreślenie (WCAG 1.4.1); na hover
 * zmienia kolor na link-hover, a linia pogrubia się do 2 px (jak w Link tertiary); na ciemnym tle kolor zostaje, pogrubia się tylko linia. Numer telefonu się nie łamie, a długi adres e-mail może się złamać na wąskim
 * ekranie (reflow 320 px). `inverse` zmienia kolor fokusa na ciemnym tle.
 * W stopce i na listach te same dane mają własny styl (Link tertiary).
 */
export function ContactLink({ href, inverse = false, className, children, ...props }) {
  return (
    <a
      href={href}
      className={cn(
        'rounded-xs underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2',
        href.startsWith('tel:') ? 'whitespace-nowrap' : 'wrap-break-word',
        // Hover jak w Link tertiary (stopka, lista kontaktów): kolor link-hover i linia 2 px; na ciemnym tle zmienia się tylko grubość linii.
        inverse
          ? 'hover:decoration-2 focus-visible:outline-ring-inverse'
          : 'hover:text-link-hover hover:decoration-2 focus-visible:outline-ring',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
