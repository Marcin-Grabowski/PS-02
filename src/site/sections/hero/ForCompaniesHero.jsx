// Source: unsplash:Zcp8xN9DnjM (Figma: media/team-wireframes-sticky-notes).
import teamImage from '@/assets/for-companies/team-wireframes-sticky-notes.jpg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'

// Copy from Figma.
const LEAD =
  'Zespół nauczy się grafiki, DTP, projektowania stron, 3D lub animacji. Dopasujemy temat, poziom, formę i termin do zadań, które wykonuje w firmie.'

const IMAGE = { src: teamImage, width: '1437', height: '958', className: 'max-sm:rounded-none' }

/**
 * Figma: Section / Hero on the Dla firm page (6903:39540): breadcrumbs, badges, heading, lead, buttons and image.
 * The layout is in SplitHero.
 * `quoteHref` is the target of the "Zamów wycenę" button (the same as in the steps section).
 */
export default function ForCompaniesHero({ breadcrumb, quoteHref }) {
  return (
    <>
      <PageBreadcrumb items={breadcrumb} hero />
      <SplitHero
        id="for-companies-hero-title"
        className="pb-12"
        title="Szkolenia na miarę Twojego zespołu"
        lead={LEAD}
        image={IMAGE}
        badges={
          <>
            {/* whitespace-normal: at 320 px the long badge wraps its text instead of pushing the page (WCAG
                1.4.10). */}
            <Badge variant="ghost" color="neutral" className="whitespace-normal">
              Szkolenia zamknięte dla firm
            </Badge>
            <Badge variant="ghost" color="neutral">
              Online lub w Krakowie
            </Badge>
          </>
        }
      >
        {/* Figma (mobile): full-width buttons, stacked (12 px gap). */}
        <div className="flex w-full flex-col items-start gap-2">
          <div className="flex flex-wrap items-center gap-2 max-sm:w-full max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
            {/* Figma: in this hero the primary button has shadow/sm, like the header CTA. */}
            <a href={quoteHref} className={cn(buttonVariants(), 'shadow-sm')}>
              {CTA_LABELS.quote}
            </a>
            <a href={PHONES[0].href} className={cn(buttonVariants({ variant: 'outline' }))}>
              {CTA_LABELS.call}
            </a>
          </div>
          <p className="text-body-md text-foreground max-sm:text-xs">Wycena jest bezpłatna i niezobowiązująca.</p>
        </div>
      </SplitHero>
    </>
  )
}
