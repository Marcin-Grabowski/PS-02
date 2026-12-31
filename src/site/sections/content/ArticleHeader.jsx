import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { cn } from '@/lib/utils'
import { formatPostDate } from '@/site/blog-posts.js'
import { BLOG_PATH } from '@/site/routes.js'
import { SHORT_COURSE_CATEGORIES } from '@/site/short-courses.js'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'

/**
 * Article header (the page's only h1): back to the blog, department badge, title, author, date and reading time.
 * As wide as the text column in ArticleContent (up to 880 px, at the left edge of the container): the right padding
 * from `lg` equals the table of contents (13rem) plus the gap next to it (3rem, 12rem from `xl`).
 * The title has balanced lines like other headings (no single word left on the last line), and a dash stays with the
 * word before it instead of starting a line.
 */
export default function ArticleHeader({ title, category, author, date, readMinutes }) {
  return (
    <section aria-labelledby="article-title" className="section-gutter flex flex-col items-center pb-8 lg:pb-12">
      <div className="section-container flex flex-col gap-8 lg:pr-64 xl:pr-100">
        <div className="flex w-full max-w-220 flex-col items-start gap-6">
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
              className="text-h1 wrap-break-word max-sm:text-(length:--text-h1-mobile) max-sm:leading-(--text-h1-mobile--line-height) max-sm:tracking-(--text-h1-mobile--letter-spacing)"
            >
              {title.replaceAll(' – ', '\u00a0– ')}
            </h1>
            <p className="text-body-sm text-muted-foreground">
              {author} · <time dateTime={date}>{formatPostDate(date)}</time> · {readMinutes} min czytania
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
