import { cn } from '@/lib/utils'

/**
 * Figma: Section / Hero (układ dwukolumnowy): po lewej nagłówek i lead, po prawej zdjęcie. Wspólny dla hero
 * kursu rocznego (CourseHero), kursu krótkiego (ShortCourseHero) i podstrony Kadra. Okruszki ma osobna sekcja PageBreadcrumb (jej odstępy
 * zastępują górny padding), dlatego sekcja nie ma pt.
 *
 * `className` nadpisuje odstępy sekcji (Kadra: pod hero zaczyna się nagłówek listy, więc dół to 48 px).
 * `badges` to plakietki nad nagłówkiem, a `children` to, co stoi pod leadem (cena, przyciski); bez nich nie
 * zostają puste wiersze. `image` to { src, width, height }; zdjęcie jest ozdobne (alt pusty).
 */
export default function SplitHero({ id, title, lead, image, badges, children, className }) {
  return (
    <section aria-labelledby={id} className={cn('section-gutter flex flex-col items-center pb-12 lg:pb-24', className)}>
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Figma: kolumna ma 468 px wysokości; min-h zamiast stałej wysokości, żeby treść się nie ucinała. */}
        <div className="flex flex-col items-start justify-center gap-6 py-8 lg:min-h-117 lg:pr-8">
          <div className="flex w-full flex-col gap-6 lg:pr-20">
            {badges && <div className="flex flex-wrap items-start gap-2">{badges}</div>}

            <div className="flex flex-col gap-4 text-foreground">
              <h1 id={id} className="text-h1 wrap-break-word">
                {title}
              </h1>
              <p className="text-body-md">{lead}</p>
            </div>
          </div>

          {children}
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-md lg:aspect-auto">
          <img
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
