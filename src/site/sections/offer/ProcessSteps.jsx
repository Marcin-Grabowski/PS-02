import { useId } from 'react'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'
import { cn } from '@/lib/utils'

// Liczba kroków → kolumny. Cztery są dopiero od `xl` (jak w FundingOptions), bo na 1024 px karty miałyby
// tylko 192 px.
const COLUMNS = {
  3: 'lg:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
}

/**
 * Figma: Section / Cards (basic) z krokami: nadtytuł, nagłówek h2 (40/48), lead, karty CardInfo z tłem
 * white i opcjonalny przycisk primary. Używają go kroki zapisu z dofinansowaniem (Section / Enrollment
 * steps, FundingSteps) i kroki współpracy dla firm (Section / Cooperation steps, 8476:17192).
 * - `steps` to propsy CardInfo (`number` albo `icon`, `title`, `description`), 3 lub 4 kroki;
 * - `cta` to opcjonalne `{ label, href }`;
 * - `mobileStart` (Figma 8269:21363, Dofinansowanie): poniżej `sm` nagłówek do lewej, mniejszy (30/36), plakietka bez
 *   wersalików w kolorze important, numery „01” i 16 px między kartami;
 * - padding bazowy to 48 px góra i dół; większy (zależy od sąsiada w Figmie) podaje `className`.
 * Nazwę sekcji dla czytnika (`aria-labelledby`) daje `useId`, więc instancji może być dowolnie wiele.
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
          <Badge
            variant="ghost"
            color="neutral"
            className={
              mobileStart &&
              'max-sm:font-normal max-sm:tracking-normal max-sm:text-badge-important-foreground max-sm:normal-case'
            }
          >
            {badge}
          </Badge>
          {/* hyphens-auto + wrap-break-word: przy 320 px długi wyraz (np. „dofinansowaniem”, 40 px) jest szerszy
              niż kolumna, więc się dzieli (WCAG 1.4.10). */}
          <h2
            id={titleId}
            className={cn('max-w-210.5 text-h2 text-balance hyphens-auto wrap-break-word', mobileStart && 'max-sm:hyphens-manual max-sm:text-wrap max-sm:text-[30px] max-sm:leading-9 max-sm:tracking-[-0.6px]')}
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
