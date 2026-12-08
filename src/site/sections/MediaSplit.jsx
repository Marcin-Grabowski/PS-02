import { useId } from 'react'
import checkIcon from '@/assets/icons/check.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { cn } from '@/lib/utils'

/**
 * Figma: Section / Media split (zastępuje Section / School intro, Section / Career paths i stary
 * Media split), media = left | right, content = list. Zdjęcie ma 468 px wysokości na desktopie, a
 * na mobile proporcje 3:2 pod tekstem. Wersje content = list-2col i cards dojdą razem z sekcją,
 * która ich użyje.
 * - `image` to adres pliku; `imageAlt` zostaje pusty, bo zdjęcie jest ozdobne;
 * - `badge`, `description`, `items` (punkty z ptaszkiem) i `cta` ({ label, href }) są opcjonalne.
 */
export default function MediaSplit({
  mediaSide = 'left',
  image,
  imageAlt = '',
  badge,
  title,
  description,
  items = [],
  cta,
}) {
  const titleId = useId()
  const mediaLeft = mediaSide === 'left'

  return (
    <section
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center bg-page py-12"
    >
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div
          className={cn(
            'relative aspect-3/2 overflow-hidden rounded-3xl lg:aspect-auto lg:h-117',
            !mediaLeft && 'lg:order-last',
          )}
        >
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        </div>

        <div className={cn('flex flex-col justify-center gap-6', mediaLeft ? 'lg:pl-8' : 'lg:pr-8')}>
          <div className="flex flex-col gap-4 text-foreground">
            {badge && (
              <Badge variant="ghost" size="sm" color="important" className="self-start font-normal">
                {badge}
              </Badge>
            )}
            <h2 id={titleId} className="text-h2 text-balance">
              {title}
            </h2>
            {description && <p className="text-body-md">{description}</p>}
          </div>

          {items.length > 0 && (
            <ul className="flex flex-col text-body-md text-foreground">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-1 py-1">
                  <span className="flex size-6 shrink-0 items-center justify-center text-icon-brand">
                    <Icon src={checkIcon} />
                  </span>
                  <span className="min-w-0 flex-1">{item}</span>
                </li>
              ))}
            </ul>
          )}

          {cta && (
            <a href={cta.href} className={cn(buttonVariants({ variant: 'outline' }), 'self-start')}>
              {cta.label}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
