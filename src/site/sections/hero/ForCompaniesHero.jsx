// Source: unsplash:Zcp8xN9DnjM (Figma: media/team-wireframes-sticky-notes).
import teamImage from '@/assets/for-companies/team-wireframes-sticky-notes.jpg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Copy from Figma.
const LEAD =
  'Zespół nauczy się grafiki, DTP, projektowania stron, 3D lub animacji. Dopasujemy temat, poziom, formę i termin do zadań, które wykonuje w firmie.'

/**
 * Figma: Section / Hero on the Dla firm page (6903:39540): breadcrumbs, badge, heading, lead, buttons and image.
 * The hero fills the whole screen (min-h, so it grows with a short window and zoom, WCAG 1.4.10); from `lg` the
 * image takes the extra height and the text is vertically centered.
 * `quoteHref` is the target of the "Zamów wycenę" button (the same as in the steps section).
 */
export default function ForCompaniesHero({ breadcrumb, quoteHref }) {
  return (
    <>
      <PageBreadcrumb items={breadcrumb} />
      <section
        aria-labelledby="for-companies-hero-title"
        className="section-gutter flex flex-col items-center pb-12"
      >
        <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex flex-col items-start justify-center gap-6 py-8 max-sm:pt-0 lg:min-h-117 lg:pr-8">
            {/* Figma: 80 px right padding from the 1440 px frame; from xl, because at 1024 px it left the column
                296 px. */}
            <div className="flex w-full flex-col gap-6 xl:pr-20">
              <div className="flex flex-wrap items-start gap-2 max-sm:flex-col">
                {/* whitespace-normal: at 320 px the long badge wraps its text instead of pushing the page (WCAG
                    1.4.10). */}
                <Badge variant="ghost"
                  color="neutral"
                 
                  className="whitespace-normal"
                >
                  Szkolenia zamknięte dla firm
                </Badge>
                <Badge variant="ghost" color="neutral">
                  Online lub w Krakowie
                </Badge>
              </div>

              <div className="flex flex-col gap-4 text-foreground">
                {/* Mobile: h1 36/44, -0.8 px (as on course pages); at 320 px words fit whole. */}
                <h1 id="for-companies-hero-title" className="text-h1 wrap-break-word max-sm:text-(length:--text-h1-mobile) max-sm:leading-(--text-h1-mobile--line-height) max-sm:tracking-(--text-h1-mobile--letter-spacing)">
                  Szkolenia na miarę Twojego zespołu
                </h1>
                <p className="text-body-md">{LEAD}</p>
              </div>
            </div>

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
          </div>

          <div className="relative aspect-4/3 self-center overflow-hidden lg:aspect-auto lg:min-h-117 lg:self-stretch rounded-3xl shadow-md max-sm:rounded-none max-sm:shadow-none">
            <img
              src={teamImage}
              alt=""
              width="1437"
              height="958"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  )
}
