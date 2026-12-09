import { useId } from 'react'
import accountBalanceIcon from '@/assets/icons/account-balance.svg'
import businessCenterIcon from '@/assets/icons/business-center.svg'
import handshakeIcon from '@/assets/icons/handshake.svg'
import savingsIcon from '@/assets/icons/savings.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'

const SOURCES = [
  {
    icon: accountBalanceIcon,
    title: 'Urząd pracy',
    description:
      'Osoby bezrobotne i szukające pracy mogą dostać dofinansowanie albo bon szkoleniowy. O skierowanie zapytaj w swoim urzędzie pracy.',
  },
  {
    icon: businessCenterIcon,
    title: 'Krajowy Fundusz Szkoleniowy',
    description:
      'Dofinansowanie dla pracowników. Wniosek o środki z KFS składa pracodawca w urzędzie pracy.',
  },
  {
    icon: savingsIcon,
    title: 'Pożyczka na kształcenie',
    description:
      'Nieoprocentowana pożyczka na naukę, której część może zostać umorzona. Udzielają jej ARR Starachowice i Fundacja Fundusz Współpracy.',
  },
  {
    icon: handshakeIcon,
    title: 'Pracodawca',
    description:
      'Firma może pokryć cały koszt kursu albo jego część. Jeśli prowadzisz działalność, opłatę za kurs wliczysz w koszty firmy.',
  },
]

// Strona z dofinansowaniami jeszcze nie istnieje, więc przycisk nie ma `href` i jest wyłączony (linkProps).
const DEFAULT_CTA = { label: 'Sprawdź możliwe dofinansowania' }

/**
 * Figma: Section / Funding overview (ciemny gradient, nagłówek, cztery karty Card, przycisk
 * primary-inverse). Ten sam układ ma wariant Section / Funding overview — Dokumenty (strona O szkole:
 * inny tekst, bez przycisku), więc domyślna treść to strona główna, a podstrona podaje własną propsami:
 * `badge`, `title`, `description`, `items` (`icon`, `title`, `description` dla CardInfo) i `cta`
 * (`{ label, href }`; bez `href` przycisk jest wyłączony; `null` pomija przycisk).
 * Nazwę sekcji dla czytnika (`aria-labelledby`) daje `useId`, więc instancji może być dowolnie wiele.
 * `id` (opcjonalne) to kotwica, do której prowadzi link z zewnątrz (np. „Dofinansowanie” w stopce);
 * podaje je strona, która chce być celem linku; miejsce pod przypiętym nagłówkiem (80 px, WCAG 2.4.11)
 * zostawia scroll-padding z index.css.
 */
export default function FundingOptions({
  id,
  badge = 'Dofinansowanie',
  title = 'Nie zawsze płacisz z własnej kieszeni',
  description = 'Szkoła jest w Rejestrze Instytucji Szkoleniowych WUP w Krakowie, co ułatwia uzyskanie dofinansowania. Kurs roczny możesz też opłacić w 11 ratach 0%.',
  items = SOURCES,
  cta = DEFAULT_CTA,
}) {
  const titleId = useId()

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="section-gutter bg-brand-gradient relative flex flex-col items-center overflow-hidden py-12 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-64.87px] -left-11.75 size-55.5 rounded-full bg-decoration-primary opacity-20 blur-2xl"
      />
      <div className="section-container relative flex flex-col items-center gap-8">
        <div className="flex max-w-210.5 flex-col items-center gap-4 text-center text-white">
          <Badge variant="ghost" size="sm" color="white">
            {badge}
          </Badge>
          <h2 id={titleId} className="text-h2">
            {title}
          </h2>
          <p className="max-w-156 text-body-md">{description}</p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <li key={item.title} className="flex">
              <CardInfo {...item} className="w-full" />
            </li>
          ))}
        </ul>

        {cta && (
          <a {...linkProps(cta.href)} className={cn(buttonVariants({ variant: 'inverse' }))}>
            {cta.label}
          </a>
        )}
      </div>
    </section>
  )
}
