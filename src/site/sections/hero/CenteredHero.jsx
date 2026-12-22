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
 * krótkie, Dofinansowanie, Galeria i Blog: okruszki, plakietka, nagłówek, lead, przyciski, blok dowodu,
 * rejestry i ocena Google. Jak ramka Viewport w makiecie, od `sm` wypełnia cały ekran.
 *
 * `fitContent` (Lista kursów, Galeria, Blog) nie wypełnia całego ekranu i od `sm` nie ma oceny Google. Od `lg`
 * hero ma tyle wysokości, żeby zakładki listy (48 px + padding sekcji 2 × 32 px = 112 px) stały przy dolnej
 * krawędzi pierwszego ekranu, a karty zaczynały się pod nim.
 *
 * Poniżej `sm` (Figma 9193:34819) treść jest wyrównana do lewej, rejestry stoją w kolumnie, pod nimi ocena Google,
 * a padding dolny to 48 px.
 *
 * `actions` (show-buttons) to przyciski, `proof` (show-proof) to blok nad rejestrami, np. kafelki programów.
 * `badge` (plakietka nad nagłówkiem) domyślnie to plakietka naboru; podstrona może podać krótszą, gdy nagłówek mówi to samo.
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
  badge = ENROLLMENT_BADGE,
  contentClassName,
  proofClassName,
  ratingClassName,
  fitContent = false,
}) {
  const trustItems = [
    { icon: accountBalanceIcon, label: 'Rejestr MEN nr 277460' },
    { icon: verifiedIcon, label: 'RIS WUP Kraków' },
    { icon: workspacePremiumIcon, label: certificateLabel },
  ]

  return (
    <div className={cn('flex flex-col', fitContent ? 'lg:min-h-[calc(100svh-7rem)]' : 'sm:min-h-svh')}>
      {/* Figma: 96 px nad okruszkami, 56 px pod nimi (domyślny odstęp PageBreadcrumb): plakietka zaczyna się 152 px od góry na każdej stronie z tym hero. */}
      <PageBreadcrumb items={breadcrumb} className="lg:pt-24" />
      <section
        aria-labelledby={id}
        className={cn('section-gutter flex flex-1 flex-col items-center pb-16 max-sm:pb-12', !fitContent && 'lg:pb-24')}
      >
        <div className="section-container flex flex-col items-center gap-8">
          {/* Bez dodatkowego odstępu nad plakietką: górny odstęp jest wspólny i pochodzi z PageBreadcrumb. */}
          <div
            className={cn(
              'flex w-full max-w-210.5 flex-col items-center gap-6 text-center max-sm:items-start max-sm:text-left',
              contentClassName,
            )}
          >
            {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
            <Badge variant="ghost" color="neutral" className="whitespace-normal">
              {badge}
            </Badge>
            <div className="flex w-full flex-col items-center gap-4 max-sm:items-start">
              {/* hyphens-auto + wrap-break-word: przy 320 px długi wyraz się dzieli, a nie wypycha strony (WCAG 1.4.10). */}
              <h1 id={id} className="text-h1 text-foreground hyphens-auto wrap-break-word max-sm:hyphens-manual sm:text-balance max-sm:text-(length:--text-h1-mobile) max-sm:leading-(--text-h1-mobile--line-height) max-sm:tracking-(--text-h1-mobile--letter-spacing)">
                {title}
              </h1>
              <p className="max-w-131 text-body-md text-muted-foreground">{lead}</p>
            </div>
          </div>

          {actions && (
            <div className="flex flex-wrap items-center justify-center gap-4 max-sm:w-full max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
              {actions}
            </div>
          )}

          <div
            className={cn(
              'flex w-full flex-col items-center gap-6 pt-8 max-sm:items-start max-sm:pt-0',
              !fitContent && 'lg:pt-16',
              proofClassName,
            )}
          >
            {proof}
            {/* Figma ma stałą wysokość 24 px z overflow-clip; tu jej nie ma, żeby zawinięty wiersz się nie ucinał. */}
            <ul
              aria-label="Uprawnienia szkoły"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 max-sm:flex-col max-sm:items-start max-sm:gap-y-2"
            >
              {trustItems.map(({ icon, label }) => (
                <li key={label} className="flex items-start gap-1 text-body-md text-foreground">
                  <Icon src={icon} className="text-icon-brand" />
                  {label}
                </li>
              ))}
            </ul>
            <GoogleRating className={cn('text-foreground', fitContent && 'sm:hidden', ratingClassName)} />
          </div>
        </div>
      </section>
    </div>
  )
}
