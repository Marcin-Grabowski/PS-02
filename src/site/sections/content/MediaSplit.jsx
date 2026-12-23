import { useId } from 'react'
import checkIcon from '@/assets/icons/check.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { CardStat } from '@/components/ui/card/card-stat.jsx'
import { cn } from '@/lib/utils'

/**
 * Figma: Section / Media split (replaces Section / School intro, Section / Career paths and the old Media split),
 * media = left | right, content = list | cards. The photo is at least 468 px high on desktop and stretches with
 * the text column; on mobile it is 4:3 below the text (Figma 7017:91955), with a 30/36 px heading. The text column
 * has 24 px padding on the photo side.
 * - `image` is the file URL; `imageAlt` stays empty, because the photo is decorative. Without `image` the section
 *   has one column with the same text, badge and list (e.g. a teacher without a photo);
 * - `mediaHref` (optional) makes the image a link opening in a new tab, e.g. a map to Google Maps; `imageAlt` is
 *   then the link name and must say where it leads (WCAG 2.4.4);
 * - `badge`, `description`, `items` (bullets with a tick), `cards` and `cta` ({ label, href }) are optional; a
 *   bullet is a string or a JSX element with a `key` (e.g. with a tel: link);
 * - `ctaClassName` adds classes to the button;
 * - `itemsColumns` = 2 is the content = list-2col version: bullets in two columns (32 px gap, row order) from
 *   `sm`, still one on a narrow screen;
 * - `cards` is a list of { icon, iconSize, title, description } (Card / Highlight, in code CardStat, no border,
 *   background or shadow, in 2 columns, one on mobile); `cardsCategory` is the icon color (course category),
 *   `cardsBackground` = plain (no border, default) or outline (with a border);
 * - `id` and `className` turn the section into an anchor target and override the spacing (Figma: section padding
 *   depends on the neighbor, 48 px top and bottom by default);
 * - `mediaClassName`, `imageClassName` and `contentClassName` (optional) override the photo box, the photo itself
 *   and the text column when an instance in Figma differs from the default (e.g. Awards: a logo on a dark
 *   background instead of a photo, text offset 32 px instead of 24).
 */
export default function MediaSplit({
  id,
  className,
  mediaClassName,
  imageClassName,
  contentClassName,
  mediaSide = 'left',
  image,
  imageAlt = '',
  mediaHref,
  badge,
  title,
  description,
  items = [],
  itemsColumns = 1,
  cards = [],
  cardsCategory,
  cardsBackground = 'plain',
  cta,
  ctaClassName,
}) {
  const titleId = useId()
  const mediaLeft = mediaSide === 'left'
  const hasImage = Boolean(image)
  const img = hasImage && (
    <img
      src={image}
      alt={imageAlt}
      loading="lazy"
      decoding="async"
      className={cn('absolute inset-0 size-full object-cover', imageClassName)}
    />
  )

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn('section-gutter flex flex-col items-center bg-page py-12', className)}
    >
      <div className={cn('section-container grid grid-cols-1 gap-8', hasImage && 'lg:grid-cols-2')}>
        {hasImage && (
          <div
            className={cn(
              'relative aspect-4/3 overflow-hidden rounded-3xl lg:aspect-auto lg:min-h-117 lg:self-stretch',
              // A box with overflow-hidden would clip the link outline, so the box draws the focus ring (WCAG 2.4.7).
              mediaHref &&
                'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-focus-visible:outline-solid',
              !mediaLeft && 'lg:order-last',
              mediaClassName,
            )}
          >
            {mediaHref ? (
              <a href={mediaHref} target="_blank" rel="noopener noreferrer" className="absolute inset-0 outline-none">
                {img}
              </a>
            ) : (
              img
            )}
          </div>
        )}

        <div
          className={cn(
            'flex flex-col justify-center gap-6',
            hasImage && (mediaLeft ? 'lg:pl-6' : 'lg:pr-6'),
            contentClassName,
          )}
        >
          <div className="flex flex-col gap-4 text-foreground">
            {badge && (
              <Badge variant="ghost" color="neutral" className="self-start">
                {badge}
              </Badge>
            )}
            <h2 id={titleId} className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing) text-balance">
              {title}
            </h2>
            {description && <p className="max-w-[60ch] text-body-md">{description}</p>}
          </div>

          {items.length > 0 && (
            <ul
              className={cn(
                'text-body-md text-foreground',
                itemsColumns === 2 ? 'grid grid-cols-1 gap-x-8 sm:grid-cols-2' : 'flex flex-col',
              )}
            >
              {items.map((item) => (
                <li key={item.key ?? item} className="flex items-start gap-1 py-1">
                  <span className="flex size-6 shrink-0 items-center justify-center text-icon-brand">
                    <Icon src={checkIcon} />
                  </span>
                  <span className="min-w-0 flex-1">{item}</span>
                </li>
              ))}
            </ul>
          )}

          {cards.length > 0 && (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {cards.map((card) => (
                <li key={card.title} className="flex">
                  <CardStat background={cardsBackground} category={cardsCategory} className="w-full" {...card} />
                </li>
              ))}
            </ul>
          )}

          {cta && (
            <a href={cta.href} className={cn(buttonVariants({ variant: 'outline' }), 'self-start', ctaClassName)}>
              {cta.label}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
