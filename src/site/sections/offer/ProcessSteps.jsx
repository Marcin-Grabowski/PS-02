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
 * steps, KrokiDofinansowanie) i kroki współpracy dla firm (Section / Cooperation steps, 8476:17192).
 * - `steps` to propsy CardInfo (`number` albo `icon`, `title`, `description`), 3 lub 4 kroki;
 * - `cta` to opcjonalne `{ label, href }`;
 * - padding bazowy to 48 px góra i dół; większy (zależy od sąsiada w Figmie) podaje `className`.
 * Nazwę sekcji dla czytnika (`aria-labelledby`) daje `useId`, więc instancji może być dowolnie wiele.
 */
export default function ProcessSteps({ badge, title, description, steps, cta, className }) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={cn('section-gutter flex flex-col items-center gap-8 py-12', className)}
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" size="sm" color="important">
            {badge}
          </Badge>
          {/* hyphens-auto + wrap-break-word: przy 320 px długi wyraz (np. „dofinansowaniem”, 40 px) jest szerszy
              niż kolumna, więc się dzieli (WCAG 1.4.10). */}
          <h2 id={titleId} className="max-w-210.5 text-h2 text-balance hyphens-auto wrap-break-word">
            {title}
          </h2>
          <p className="max-w-156 text-body-md">{description}</p>
        </div>

        <ol className={cn('grid w-full grid-cols-1 gap-8', COLUMNS[steps.length])}>
          {steps.map((step) => (
            <li key={step.title} className="flex">
              <CardInfo background="white" {...step} className="w-full" />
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
