import accountBalanceIcon from '@/assets/icons/account-balance.svg'
import verifiedIcon from '@/assets/icons/verified.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import { cn } from '@/lib/utils'

// Plakietka jest taka sama we wszystkich hero. Termin potwierdzić przed publikacją (audyt UX, R05).
const ENROLLMENT_BADGE = 'Nabór na kursy roczne 2026/2027 · do 30 września'

/**
 * Figma: Section / Hero (Centered logos / Centered trust), jedna sekcja dla podstron Rekrutacja, Kursy
 * krótkie, Dofinansowanie i Galeria: okruszki, plakietka, nagłówek, lead, przyciski, blok dowodu,
 * rejestry i ocena Google. Jak ramka Viewport w makiecie, wypełnia cały ekran.
 *
 * `actions` (show-buttons) to przyciski, `proof` (show-proof) to blok nad rejestrami, np. kafelki programów.
 * `contentClassName` (plakietka z tekstem), `proofClassName` i `ratingClassName` nadpisują to, czym dana
 * strona różni się od pozostałych.
 */
export default function CenteredHero({
  id,
  breadcrumb,
  title,
  lead,
  actions,
  proof,
  certificateLabel = 'Dyplom z hologramem',
  contentClassName,
  proofClassName,
  ratingClassName,
}) {
  const trustItems = [
    { icon: accountBalanceIcon, label: 'Rejestr MEN nr 277460' },
    { icon: verifiedIcon, label: 'RIS WUP Kraków' },
    { icon: workspacePremiumIcon, label: certificateLabel },
  ]

  return (
    <div className="flex min-h-svh flex-col">
      {/* Figma: 96 px nad okruszkami. */}
      <PageBreadcrumb items={breadcrumb} className="lg:pt-24" />
      <section aria-labelledby={id} className="section-gutter flex flex-1 flex-col items-center pb-16 lg:pb-24">
        <div className="section-container flex flex-col items-center gap-8">
          {/* Figma: 24 px nad plakietką; na mobile zostaje sam odstęp pod okruszkami. */}
          <div
            className={cn('flex w-full max-w-210.5 flex-col items-center gap-6 text-center lg:pt-6', contentClassName)}
          >
            {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
            <Badge variant="secondary" color="important" className="font-normal whitespace-normal">
              {ENROLLMENT_BADGE}
            </Badge>
            <div className="flex w-full flex-col items-center gap-4">
              {/* hyphens-auto + wrap-break-word: przy 320 px długi wyraz się dzieli, a nie wypycha strony (WCAG 1.4.10). */}
              <h1 id={id} className="text-h1 text-foreground hyphens-auto wrap-break-word sm:text-balance">
                {title}
              </h1>
              <p className="max-w-131 text-body-md text-muted-foreground">{lead}</p>
            </div>
          </div>

          {actions && <div className="flex flex-wrap items-center justify-center gap-4">{actions}</div>}

          <div className={cn('flex w-full flex-col items-center gap-6 pt-8 lg:pt-16', proofClassName)}>
            {proof}
            {/* Figma ma stałą wysokość 24 px z overflow-clip; tu jej nie ma, żeby zawinięty wiersz się nie ucinał. */}
            <ul aria-label="Uprawnienia szkoły" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {trustItems.map(({ icon, label }) => (
                <li key={label} className="flex items-start gap-1 text-body-md text-foreground">
                  <Icon src={icon} className="text-icon-brand" />
                  {label}
                </li>
              ))}
            </ul>
            <GoogleRating className={cn('text-foreground', ratingClassName)} />
          </div>
        </div>
      </section>
    </div>
  )
}
