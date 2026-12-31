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
 * Figma: Section / Hero (Centered logos / Centered trust), one section for the Rekrutacja, Kursy krótkie,
 * Dofinansowanie, Galeria and Blog pages: breadcrumbs, badge, heading, lead, buttons, proof block, registers and
 * Google rating. Like the Viewport frame in the mockup, from `sm` it fills the screen.
 * From 1920 px (120rem) wide it does not: large monitors keep only the 4rem bottom padding below the content.
 *
 * `fitContent` (course list, Galeria, Blog) does not fill the screen and has no Google rating from `sm`. From `lg`
 * the hero is just tall enough for the list tabs (48 px + 2 × 32 px section padding = 112 px) to sit at the bottom
 * edge of the first screen, with the cards starting below it.
 *
 * Below `sm` (Figma 9193:34819) the content is left aligned, the registers are in a column with the Google rating
 * below, and the bottom padding is 48 px.
 *
 * `actions` (show-buttons) are the buttons, `proof` (show-proof) is the block above the registers, e.g. program
 * tiles. `badge` (above the heading) is the enrollment badge by default; a page can pass a shorter one when the
 * heading says the same.
 * `contentClassName` (badge with text), `proofClassName` and `ratingClassName` override what makes a given page
 * different from the others.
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
    <div className={cn('flex flex-col', fitContent ? 'lg:min-h-[calc(100svh-7rem)] min-[120rem]:min-h-0' : 'sm:min-h-svh min-[120rem]:min-h-0')}>
      {/* Top spacing as on the home page: with lg:pt-8 below, the badge starts 192 px from the top. */}
      <PageBreadcrumb items={breadcrumb} hero />
      <section
        aria-labelledby={id}
        className={cn('section-gutter flex flex-1 flex-col items-center pb-16 max-sm:pb-12 lg:pt-8', !fitContent && 'lg:pb-24 min-[120rem]:pb-16')}
      >
        <div className="section-container flex flex-col items-center gap-8">
          {/* No extra space above the badge: the top spacing is shared and comes from PageBreadcrumb. */}
          <div
            className={cn(
              'flex w-full max-w-210.5 flex-col items-center gap-6 text-center max-sm:items-start max-sm:text-left',
              contentClassName,
            )}
          >
            {/* whitespace-normal: at 320 px the long badge wraps its text instead of pushing the page (WCAG
                1.4.10). */}
            <Badge variant="ghost" color="neutral" className="whitespace-normal">
              {badge}
            </Badge>
            <div className="flex w-full flex-col items-center gap-4 max-sm:items-start">
              {/* hyphens-auto + wrap-break-word: at 320 px a long word is hyphenated instead of pushing the page
                  (WCAG 1.4.10). */}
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
            {/* Figma has a fixed 24 px height with overflow-clip; here there is none, so a wrapped line is not cut
                off. */}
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
