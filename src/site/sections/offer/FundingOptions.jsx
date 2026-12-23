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
import { FUNDING_PATH } from '@/site/routes.js'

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

const DEFAULT_CTA = { label: 'Sprawdź możliwe dofinansowania', href: FUNDING_PATH }

/**
 * Figma: Section / Funding overview (dark gradient, heading, four Card cards, primary-inverse button). The Section
 * / Funding overview — Dokumenty variant (O szkole page: different text, no button) has the same layout, so the
 * default content is the home page and a page passes its own through props: `badge`, `title`, `description`,
 * `items` (`icon`, `title`, `description` for CardInfo) and `cta` (`{ label, href }`; without `href` the button is
 * disabled; `null` omits it).
 * Mobile (Figma 8522:85992): text left aligned, h2 30/36, cards 16 px apart, full-width button; from `sm` as
 * desktop.
 * The section's accessible name (`aria-labelledby`) comes from `useId`, so there can be any number of instances.
 * `id` (optional) is an anchor for links from outside (e.g. "Dofinansowanie" in the footer); the page that wants
 * to be a link target passes it; scroll-padding from index.css leaves room below the pinned header (80 px, WCAG
 * 2.4.11).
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
      <div className="section-container relative flex flex-col items-stretch gap-8 sm:items-center">
        <div className="flex max-w-210.5 flex-col items-start gap-4 text-left text-white sm:items-center sm:text-center">
          <Badge variant="ghost" color="white">
            {badge}
          </Badge>
          {/* Mobile: 30/36, -0.6 px (Figma Semantic=Mobile); from sm the DS h2 token. */}
          <h2
            id={titleId}
            className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)"
          >
            {title}
          </h2>
          <p className="max-w-156 text-body-md">{description}</p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 xl:grid-cols-4">
          {items.map((item) => (
            <li key={item.title} className="flex">
              <CardInfo {...item} className="w-full" />
            </li>
          ))}
        </ul>

        {cta && (
          <a {...linkProps(cta.href)} className={cn(buttonVariants({ variant: 'inverse' }), 'max-sm:w-full')}>
            {cta.label}
          </a>
        )}
      </div>
    </section>
  )
}
