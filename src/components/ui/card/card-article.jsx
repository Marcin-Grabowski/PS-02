import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { cn } from '@/lib/utils'
import arrowRightAltIcon from '@/assets/icons/arrow-right-alt.svg'

/**
 * Card artykułu na liście bloga (w makiecie bloga jest tylko wiersz Blog list / Article row, więc karta
 * składa się z elementów DS: zdjęcie 16:9 z rogami 24 px, Badge działu, data i czas czytania, tytuł h3,
 * zajawka i link, w stylu CardGallery i CardCourse: cień shadow/sm, a gdy karta jest linkiem, na hover 4 px wyżej i shadow/lg).
 * - `image` to adres zdjęcia; jest ozdobą (alt pusty), bo treść niesie tytuł;
 * - `categoryLabel` i `category` (kolor Badge, jak przy kursach krótkich);
 * - `date` (napis do wyświetlenia), `dateTime` (RRRR-MM-DD dla <time>) i `readTime`;
 * - gdy podano `href`, cała karta jest linkiem z napisem „Czytaj artykuł”; bez niego to zwykły `article`
 *   (wpis bez strony), który po najechaniu nie zmienia cienia.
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
      aria-label={href ? `${linkLabel}: ${title}` : undefined}
      data-slot="card-article"
      className={cn(
        'group flex flex-col overflow-clip rounded-3xl bg-card text-foreground shadow-sm',
        // Jak Card / Course w Figmie: na hover karta-link unosi się o 4 px i dostaje cień shadow/lg.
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
          <Badge variant="default" size="sm" color={category} className="font-normal">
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
