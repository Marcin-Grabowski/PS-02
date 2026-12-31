import { useId } from 'react'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'
import { cn } from '@/lib/utils'

// Number of steps → columns. Four only from `xl` (as in FundingOptions), because at 1024 px the cards would be only
// 192 px.
const COLUMNS = {
  3: 'lg:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
}

/**
 * Figma: Section / Cards (basic) with steps: eyebrow, h2 heading (40/48, 30/36 below `sm`), lead, CardInfo cards
 * with a white background and an optional primary button. Used by the funded sign-up steps (Section / Enrollment steps,
 * FundingSteps) and the company cooperation steps (Section / Cooperation steps, 8476:17192).
 * - `steps` are CardInfo props (`number` or `icon`, `title`, `description`), 3 or 4 steps;
 * - `cta` is an optional `{ label, href }`;
 * - `mobileStart` (Figma 8269:21363, Dofinansowanie): below `sm` the heading is left aligned, numbers
 *   "01" and 16 px between cards;
 * - the base padding is 48 px top and bottom; a larger one (depends on the neighbor in Figma) comes through
 *   `className`.
 * The section's accessible name (`aria-labelledby`) comes from `useId`, so there can be any number of instances.
 */
export default function ProcessSteps({ badge, title, description, steps, cta, mobileStart, className }) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={cn('section-gutter flex flex-col items-center gap-8 py-12', className)}
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div
          className={cn(
            'flex flex-col items-center gap-4 text-center text-foreground',
            mobileStart && 'max-sm:w-full max-sm:items-start max-sm:text-left',
          )}
        >
          <Badge variant="ghost" color="neutral">
            {badge}
          </Badge>
          {/* Below `sm` even "dofinansowaniem" fits a 320 px screen at 30 px, so words are not hyphenated;
              wrap-break-word still breaks a longer one (WCAG 1.4.10). */}
          <h2
            id={titleId}
            className={cn('max-w-210.5 text-h2 text-balance hyphens-auto wrap-break-word max-sm:hyphens-manual max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)', mobileStart && 'max-sm:text-wrap')}
          >
            {title}
          </h2>
          <p className="max-w-156 text-body-md">{description}</p>
        </div>

        <ol className={cn('grid w-full grid-cols-1 gap-8', mobileStart && 'max-sm:gap-4', COLUMNS[steps.length])}>
          {steps.map((step) => (
            <li key={step.title} className="flex">
              <CardInfo
                background="white"
                {...step}
                number={
                  mobileStart && step.number ? (
                    <>
                      <span className="sm:hidden">0</span>
                      {step.number}
                    </>
                  ) : (
                    step.number
                  )
                }
                className="w-full"
              />
            </li>
          ))}
        </ol>
      </div>

      {cta && (
        <a href={cta.href} className={cn(buttonVariants(), 'max-sm:w-full')}>
          {cta.label}
        </a>
      )}
    </section>
  )
}
