import { useId } from 'react'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'
import { TRAINING_TOPICS } from '@/lib/training-topics.js'
import { cn } from '@/lib/utils'
import { SHORT_COURSES_PATH } from '@/site/routes.js'

/**
 * Figma: Section / Training topics (8476:16325), karty jak kroki współpracy (CardInfo, tło white), z ikoną
 * 32 px w kolorze kategorii (wygląd ikony z Card / Course bez zmian), przycisk „Zobacz pełną listę kursów”. Padding góra i dół 48 px. Nagłówek ma styl text-4xl/semibold (36/40), jak w CourseAudience, bo tak
 * jest w Figmie; poniżej `sm` (mobilna
 * makieta) 30/36, wyrównany do lewej, a między kartami 16 px. W Figmie karty są oznaczone jako linki, ale nie mają jeszcze strony docelowej, a karta
 * bez celu nie jest linkiem (decyzje z 25.11 i 4.12), więc po najechaniu nie zmienia też cienia.
 */
export default function TrainingTopics() {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} className="section-gutter flex flex-col items-center gap-8 py-12">
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground max-sm:w-full max-sm:items-start max-sm:text-left">
          <Badge variant="ghost" color="neutral">
            Proponowane szkolenia
          </Badge>
          <h2
            id={titleId}
            className="max-w-210.5 text-4xl font-semibold text-balance wrap-break-word max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing) max-sm:text-wrap"
          >
            Czego ma się nauczyć Twój zespół?
          </h2>
          <p className="max-w-156 text-body-md">
            Wybierz obszar, w którym zespół potrzebuje wsparcia. Szczegółowy program ustalimy przy wycenie.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 max-sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TRAINING_TOPICS.map((topic) => (
            <li key={topic.title} className="flex">
              <CardInfo background="white" iconSize={32} {...topic} className="w-full" />
            </li>
          ))}
        </ul>
      </div>

      <a href={SHORT_COURSES_PATH} className={cn(buttonVariants({ variant: 'outline' }), 'max-sm:w-full')}>
        Zobacz pełną listę kursów
      </a>
    </section>
  )
}
