// Źródło: unsplash:Zcp8xN9DnjM (Figma: media/team-wireframes-sticky-notes).
import teamImage from '@/assets/for-companies/team-wireframes-sticky-notes.jpg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Treść z Figmy.
const LEAD =
  'Zespół nauczy się grafiki, DTP, projektowania stron, 3D lub animacji. Dopasujemy temat, poziom, formę i termin do zadań, które wykonuje w firmie.'

/**
 * Figma: Section / Hero na podstronie Dla firm (6903:39540): okruszki, badge, nagłówek, lead, przyciski
 * i zdjęcie. Hero wypełnia cały ekran (min-h, więc przy niskim oknie i powiększeniu rośnie, WCAG 1.4.10);
 * od `lg` nadwyżkę wysokości bierze zdjęcie, a tekst stoi w pionie na środku.
 * `quoteHref` to cel przycisku „Zamów wycenę” (ten sam co w sekcji kroków).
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
            {/* Figma: prawy padding 80 px z ramki 1440 px; od xl, bo przy 1024 px zostawiał kolumnie 296 px. */}
            <div className="flex w-full flex-col gap-6 xl:pr-20">
              <div className="flex flex-wrap items-start gap-2 max-sm:flex-col">
                {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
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
                {/* Mobile: h1 36/44, -0.8 px (jak na stronach kursów); przy 320 px wyrazy mieszczą się w całości. */}
                <h1 id="for-companies-hero-title" className="text-h1 wrap-break-word max-sm:text-(length:--text-h1-mobile) max-sm:leading-(--text-h1-mobile--line-height) max-sm:tracking-(--text-h1-mobile--letter-spacing)">
                  Szkolenia na miarę Twojego zespołu
                </h1>
                <p className="text-body-md">{LEAD}</p>
              </div>
            </div>

            {/* Figma (mobile): przyciski na całą szerokość, jeden pod drugim (odstęp 12 px). */}
            <div className="flex w-full flex-col items-start gap-2">
              <div className="flex flex-wrap items-center gap-2 max-sm:w-full max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
                {/* Figma: w tym hero przycisk primary ma cień shadow/sm, jak CTA w nagłówku. */}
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
