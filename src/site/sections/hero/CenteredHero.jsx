import accountBalanceIcon from '@/assets/icons/account-balance.svg'
import verifiedIcon from '@/assets/icons/verified.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import { cn } from '@/lib/utils'
import { ENROLLMENT_BADGE } from '@/site/enrollment.js'

/**
 * Figma: Section / Hero (Centered logos / Centered trust), jedna sekcja dla podstron Rekrutacja, Kursy
 * krótkie, Dofinansowanie i Galeria: okruszki, plakietka, nagłówek, lead, przyciski, blok dowodu,
 * rejestry i ocena Google. Jak ramka Viewport w makiecie, wypełnia cały ekran.
 *
 * `fitContent` (Lista kursów) nie wypełnia całego ekranu i nie ma oceny Google (nie ma jej w makiecie). Od `lg`
 * hero ma tyle wysokości, żeby zakładki listy (48 px + padding sekcji 2 × 32 px = 112 px) stały przy dolnej
 * krawędzi pierwszego ekranu, a karty zaczynały się pod nim.
 *
 * `mobileStart` (Lista kursów, Figma 9193:34819): poniżej `sm` treść jest wyrównana do lewej, rejestry stoją
 * w kolumnie, pod nimi ocena Google (tylko na mobile), a padding dolny to 48 px.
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
  fitContent = false,
  mobileStart = false,
}) {
  const trustItems = [
    { icon: accountBalanceIcon, label: 'Rejestr MEN nr 277460' },
    { icon: verifiedIcon, label: 'RIS WUP Kraków' },
    { icon: workspacePremiumIcon, label: certificateLabel },
  ]

  return (
    <div className={cn('flex flex-col', fitContent ? 'lg:min-h-[calc(100svh-7rem)]' : 'min-h-svh')}>
      {/* Figma: 96 px nad okruszkami. */}
      <PageBreadcrumb items={breadcrumb} className={fitContent ? 'lg:pt-24 lg:pb-3' : 'lg:pt-24'} />
      <section
        aria-labelledby={id}
        className={cn(
          'section-gutter flex flex-1 flex-col items-center pb-16',
          !fitContent && 'lg:pb-24',
          mobileStart && 'max-sm:pb-12',
        )}
      >
        <div className="section-container flex flex-col items-center gap-8">
          {/* Figma: 24 px nad plakietką; na mobile zostaje sam odstęp pod okruszkami. */}
          <div
            className={cn(
              'flex w-full max-w-210.5 flex-col items-center gap-6 text-center lg:pt-6',
              mobileStart && 'max-sm:items-start max-sm:text-left',
              contentClassName,
            )}
          >
            {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
            <Badge variant="ghost" color="neutral" className="whitespace-normal">
              {ENROLLMENT_BADGE}
            </Badge>
            <div className={cn('flex w-full flex-col items-center gap-4', mobileStart && 'max-sm:items-start')}>
              {/* hyphens-auto + wrap-break-word: przy 320 px długi wyraz się dzieli, a nie wypycha strony (WCAG 1.4.10). */}
              <h1 id={id} className="text-h1 text-foreground hyphens-auto wrap-break-word max-sm:hyphens-manual sm:text-balance max-sm:text-[36px] max-sm:leading-11 max-sm:tracking-[-0.8px]">
                {title}
              </h1>
              <p className="max-w-131 text-body-md text-muted-foreground">{lead}</p>
            </div>
          </div>

          {actions && <div className="flex flex-wrap items-center justify-center gap-4">{actions}</div>}

          <div
            className={cn(
              'flex w-full flex-col items-center gap-6 pt-8',
              !fitContent && 'lg:pt-16',
              mobileStart && 'max-sm:items-start max-sm:pt-0',
              proofClassName,
            )}
          >
            {proof}
            {/* Figma ma stałą wysokość 24 px z overflow-clip; tu jej nie ma, żeby zawinięty wiersz się nie ucinał. */}
            <ul
              aria-label="Uprawnienia szkoły"
              className={cn(
                'flex flex-wrap items-center justify-center gap-x-6 gap-y-3',
                mobileStart && 'max-sm:flex-col max-sm:items-start max-sm:gap-y-2',
              )}
            >
              {trustItems.map(({ icon, label }) => (
                <li key={label} className="flex items-start gap-1 text-body-md text-foreground">
                  <Icon src={icon} className="text-icon-brand" />
                  {label}
                </li>
              ))}
            </ul>
            {(!fitContent || mobileStart) && (
              <GoogleRating className={cn('text-foreground', fitContent && 'sm:hidden', ratingClassName)} />
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
