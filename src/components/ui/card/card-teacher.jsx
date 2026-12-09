import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge.jsx'

/** Kolor tekstu plakietki kierunku (Figma: Badge ghost w kolorze kategorii, tokeny cat-*-foreground). */
const TAG_COLOR = {
  'grafika-3d': 'text-cat-3d-foreground',
  'dtp-i-druk': 'text-cat-dtp-foreground',
  'web-i-ux': 'text-cat-web-foreground',
  'grafika-i-marketing': 'text-cat-marketing-foreground',
}

/**
 * Card / Teacher z Figmy (Card/Default w Section / Cards: cards=teacher): zdjęcie 222 px na całą
 * szerokość, imię (h3, subtitle/semibold), rola (body/md), przedmioty (body/sm) i plakietka kierunku.
 * Poza imieniem każdy element jest opcjonalny (show-photo, show-role, show-subjects, show-tag w Figmie).
 * - `photo` to adres pliku; ma `alt=""`, bo osobę nazywa tekst obok;
 * - `category` (grafika-3d, dtp-i-druk, web-i-ux, grafika-i-marketing) wybiera kolor plakietki `tag`.
 * Karta nie jest linkiem (Figma nie definiuje akcji), więc to `article`. Poziom h3 zakłada sekcję
 * z nagłówkiem h2. Szerokość i wysokość (równa w rzędzie) wyznacza rodzic.
 */
export function CardTeacher({ photo, name, role, subjects, category, tag, className, ...props }) {
  return (
    <article
      data-slot="card-teacher"
      className={cn(
        'flex flex-col overflow-clip rounded-2xl bg-card text-foreground shadow-sm',
        className,
      )}
      {...props}
    >
      {photo && (
        <img
          src={photo}
          alt=""
          width="960"
          height="640"
          loading="lazy"
          decoding="async"
          className="h-55.5 w-full shrink-0 object-cover"
        />
      )}
      <div className="flex flex-col gap-3 p-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-subtitle font-semibold wrap-break-word">{name}</h3>
          {role && <p className="text-body-md">{role}</p>}
        </div>
        {subjects && <p className="text-body-sm">{subjects}</p>}
        {tag && (
          <Badge variant="ghost" size="sm" className={cn('self-start font-normal', TAG_COLOR[category])}>
            {tag}
          </Badge>
        )}
      </div>
    </article>
  )
}
