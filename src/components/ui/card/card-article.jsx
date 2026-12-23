import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { cn } from '@/lib/utils'
import arrowRightAltIcon from '@/assets/icons/arrow-right-alt.svg'

/**
 * Article card for the blog list (the blog mockup only has the Blog list / Article row, so the card is composed
 * from DS elements: 16:9 photo with 24 px corners, department Badge, date and reading time, h3 title, excerpt and
 * link, in the style of CardGallery and CardCourse: shadow/sm, and when the card is a link, 4 px lift and
 * shadow/lg on hover).
 * - `image` is the photo URL; it is decorative (empty alt), because the title carries the content;
 * - `categoryLabel` and `category` (Badge color, as for short courses);
 * - `date` (display string), `dateTime` (YYYY-MM-DD for <time>) and `readTime`;
 * - when `href` is given, the whole card is a link labelled "Czytaj artykuł"; without it, a plain `article` (an
 *   entry with no page) whose shadow does not change on hover.
 */
export function CardArticle({
  image,
  category,
  categoryLabel,
  date,
  dateTime,
  readTime,
  title,
  excerpt,
  href,
  linkLabel = 'Czytaj artykuł',
  className,
  ...props
}) {
  const Card = href ? 'a' : 'article'

  return (
    <Card
      href={href || undefined}
      data-slot="card-article"
      className={cn(
        'group flex flex-col overflow-clip rounded-3xl bg-card text-foreground shadow-sm',
        // Like Card / Course in Figma: on hover a link card lifts 4 px and gets shadow/lg.
        href &&
          'transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring',
        className,
      )}
      {...props}
    >
      <img
        src={image}
        alt=""
        width="640"
        height="360"
        loading="lazy"
        decoding="async"
        className="aspect-video w-full shrink-0 object-cover"
      />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Badge variant="default" size="sm" color={category}>
            {categoryLabel}
          </Badge>
          <p className="text-xs text-muted-foreground">
            <time dateTime={dateTime}>{date}</time> · {readTime}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-subtitle font-semibold text-balance">{title}</h3>
          <p className="text-body-md text-muted-foreground">{excerpt}</p>
        </div>
        {href && (
          <span
            aria-hidden="true"
            className={cn(
              buttonVariants({ variant: 'link', size: 'link' }),
              'mt-auto w-fit group-hover:underline',
            )}
          >
            {linkLabel}
            <Icon src={arrowRightAltIcon} />
          </span>
        )}
      </div>
    </Card>
  )
}
