import { HERO_SIZES } from '@/lib/avif.js'
import { cn } from '@/lib/utils'

/**
 * Figma: Section / Hero (układ dwukolumnowy): po lewej nagłówek i lead, po prawej zdjęcie. Mobile (Figma 7051:21765): plakietki jedna pod drugą, h1 36/44, zdjęcie 4:3 pod treścią. Wspólny dla hero
 * kursu rocznego (CourseHero), kursu krótkiego (ShortCourseHero) i podstrony Kadra. Okruszki ma osobna sekcja PageBreadcrumb (jej odstępy
 * zastępują górny padding), dlatego sekcja nie ma pt.
 *
 * `contentClassName` dokłada klasy kolumnie z tekstem (np. wspólna minimalna wysokość hero kursów).
 * `className` nadpisuje odstępy sekcji (Kadra: pod hero zaczyna się nagłówek listy, więc dół to 48 px).
 * `badges` to plakietki nad nagłówkiem, a `children` to, co stoi pod leadem (cena, przyciski); bez nich nie
 * zostają puste wiersze. `image` to { src, width, height, avif }; `avif` to opcjonalny gotowy
 * `srcSet` wariantów AVIF, a `src` jest wtedy zapasem. Zdjęcie jest ozdobne (alt pusty).
 */
export default function SplitHero({ id, title, lead, image, badges, children, className, contentClassName }) {
  return (
    <section aria-labelledby={id} className={cn('section-gutter flex flex-col items-center pb-8 sm:pb-12 lg:pb-24', className)}>
      <div className="section-container grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
        {/* Figma: kolumna ma 468 px wysokości; min-h zamiast stałej wysokości, żeby treść się nie ucinała. */}
        <div className={cn('flex flex-col items-start justify-center gap-8 sm:gap-6 max-sm:py-0 py-8 lg:min-h-117 lg:pr-8', contentClassName)}>
          <div className="flex w-full flex-col gap-6 lg:pr-20">
            {badges && <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap">{badges}</div>}

            <div className="flex flex-col gap-4 text-foreground">
              {/* Mobile (Figma 7051:21765): h1 36/44, -0.8 px; od sm token h1 z DS. */}
              <h1
                id={id}
                className="text-(length:--text-h1-mobile) leading-(--text-h1-mobile--line-height) font-semibold tracking-(--text-h1-mobile--letter-spacing) wrap-break-word sm:text-h1 sm:leading-(--text-h1--line-height) sm:tracking-(--text-h1--letter-spacing)"
              >
                {title}
              </h1>
              <p className="text-body-md">{lead}</p>
            </div>
          </div>

          {children}
        </div>

        <div className="relative aspect-4/3 self-center overflow-hidden lg:aspect-auto lg:min-h-117 lg:self-stretch rounded-3xl shadow-md">
          <picture className="contents">
            {image.avif && <source type="image/avif" srcSet={image.avif} sizes={HERO_SIZES} />}
            <img
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
