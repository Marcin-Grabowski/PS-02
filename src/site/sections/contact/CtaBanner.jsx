import { useId } from 'react'
import { CtaAction, CtaGlow } from '@/site/sections/contact/CtaParts.jsx'
import { cn } from '@/lib/utils'
import { FOR_COMPANIES_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// The default content is the company offer (Figma: Section / CTA final, type=Business banner); pages can pass their
// own.
const DEFAULT_TITLE = 'Szkolisz zespół?'
const DEFAULT_DESCRIPTION = 'Zobacz ofertę szkoleń dla firm'
const DEFAULT_ACTION = { label: CTA_LABELS.viewCompanies, href: FOR_COMPANIES_PATH }

/**
 * Figma: Section / CTA final, type=Business banner (the "07 Conversion" group in the section index): a full page
 * width bar on a dark gradient, with a short heading on the left and one button on the right. A smaller
 * counterpart of CtaFinal (same background and button), at the end of the page right above the footer. On mobile
 * the text and button stack, and the button is full width.
 * - `title`, `description`: two lines of one h2 heading (question and invitation);
 * - `action`: { label, href }; `href` is optional (without it the button is disabled);
 * - `className`: changes the section padding (Figma: 64 px top and bottom, padding/section/y-compact).
 */
export default function CtaBanner({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  action = DEFAULT_ACTION,
  className,
}) {
  // useId, not a fixed id: the same page also has CtaFinal with its own heading.
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'section-gutter relative flex flex-col items-center overflow-hidden bg-brand-gradient py-12 lg:py-16',
        className,
      )}
    >
      <CtaGlow />
      <div className="section-container relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
        <h2 id={titleId} className="text-h4 text-white">
          <span className="block">{title}</span>
          <span className="block">{description}</span>
        </h2>
        <CtaAction {...action} variant="inverse" />
      </div>
    </section>
  )
}
