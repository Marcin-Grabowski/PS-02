import { useId } from 'react'
import checkIcon from '@/assets/icons/check.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { CardStat } from '@/components/ui/card/card-stat.jsx'
import { cn } from '@/lib/utils'

/**
 * Figma: Section / Media split (zastępuje Section / School intro, Section / Career paths i stary
 * Media split), media = left | right, content = list | cards. Zdjęcie ma 468 px wysokości na
 * desktopie, a na mobile proporcje 4:3 pod tekstem (Figma 7017:91955), z nagłówkiem 30/36 px. Kolumna z tekstem ma padding 24 px od strony
 * zdjęcia.
 * - `image` to adres pliku; `imageAlt` zostaje pusty, bo zdjęcie jest ozdobne. Bez `image` sekcja ma jedną kolumnę
 *   z tym samym tekstem, plakietką i listą (np. prowadzący bez zdjęcia);
 * - `mediaHref` (opcjonalny) robi z obrazka link otwierany w nowej karcie, np. mapę do Map Google;
 *   wtedy `imageAlt` jest nazwą linku i musi mówić, dokąd prowadzi (WCAG 2.4.4);
 * - `badge`, `description`, `items` (punkty z ptaszkiem), `cards` i `cta` ({ label, href }) są
 *   opcjonalne; punkt to tekst albo element JSX z `key` (np. z linkiem tel:);
 * - `ctaClassName` dokłada klasy przyciskowi;
 * - `itemsColumns` = 2 to wersja content = list-2col: punkty w dwóch kolumnach (odstęp 32 px, kolejność
 *   wierszami) od `sm`, na wąskim ekranie nadal w jednej;
 * - `cards` to lista { icon, iconSize, title, description } (Card / Highlight w kodzie CardStat,
 *   bez ramki, tła i cienia, w 2 kolumnach, na mobile w jednej); `cardsCategory` to
 *   kolor ikon (kategoria kursu), `cardsBackground` = plain (bez ramki, domyślnie) albo outline (z ramką);
 * - `id` i `className` pozwalają zrobić z sekcji cel kotwicy i nadpisać odstępy (Figma: padding
 *   sekcji zależy od sąsiada, domyślnie 48 px góra i dół);
 * - `mediaClassName`, `imageClassName` i `contentClassName` (opcjonalne) nadpisują ramkę zdjęcia, samo
 *   zdjęcie i kolumnę z tekstem, gdy instancja w Figmie odbiega od domyślnej (np. Awards: logo
 *   na ciemnym tle zamiast zdjęcia, tekst odsunięty o 32 px zamiast 24).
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
              // Ramka z overflow-hidden ucięłaby obrys linku, więc fokus (WCAG 2.4.7) rysuje ramka.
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
