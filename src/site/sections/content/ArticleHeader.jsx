import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { cn } from '@/lib/utils'
import { formatPostDate } from '@/site/blog-posts.js'
import { BLOG_PATH } from '@/site/routes.js'
import { SHORT_COURSE_CATEGORIES } from '@/site/short-courses.js'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'

/**
 * Nagłówek artykułu (jedyny h1 strony): powrót do bloga, plakietka działu, tytuł, autor, data i czas czytania,
 * akapity wstępu (`intro`) i okładka. Tytuł i wstęp stoją w kolumnie jak treść (ArticleBody), okładka ma
 * szerokość kontenera. Okładka jest ozdobna, gdy `imageAlt` jest pusty.
 */
export default function ArticleHeader({ title, category, author, date, readMinutes, intro, image, imageAlt }) {
  return (
    <section aria-labelledby="article-title" className="section-gutter flex flex-col items-center pb-8 lg:pb-12">
      <div className="section-container flex flex-col gap-8">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6">
          <a href={BLOG_PATH} className={cn(buttonVariants({ variant: 'link', size: 'link' }), 'max-lg:min-h-11')}>
            <Icon src={chevronRightIcon} className="rotate-180" />
            Wszystkie artykuły
          </a>
          <div className="flex flex-col gap-4">
            <Badge variant="default" size="sm" color={category} className="self-start">
              {SHORT_COURSE_CATEGORIES[category]}
            </Badge>
            <h1
              id="article-title"
              className="text-h1 wrap-break-word text-balance max-sm:text-[36px] max-sm:leading-11 max-sm:tracking-[-0.8px]"
            >
              {title}
            </h1>
            <p className="text-body-sm text-muted-foreground">
              {author} · <time dateTime={date}>{formatPostDate(date)}</time> · {readMinutes} min czytania
            </p>
          </div>
          <div className="flex flex-col gap-4 text-body-md">
            {intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <img
          src={image}
          alt={imageAlt}
          width="1600"
          height="900"
          fetchPriority="high"
          className="aspect-video w-full rounded-3xl object-cover lg:aspect-21/9"
        />
      </div>
    </section>
  )
}
