import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge.jsx'
import { Icon } from '@/components/ui/icon.jsx'

/**
 * Card / Teacher z Figmy (Card/Default w Section / Cards: cards=teacher): zdjęcie 222 px na całą
 * szerokość, imię (h3, subtitle/semibold), rola (body/md), przedmioty (body/sm) i plakietka kierunku.
 * Poza imieniem każdy element jest opcjonalny (show-photo, show-role, show-subjects, show-tag w Figmie).
 * - `photo` to adres pliku; ma `alt=""`, bo osobę nazywa tekst obok;
 * - `items` to [{ icon, label }]: wiersze z ikoną 20 px w ramce 24 px (Figma: List z markerami, body/sm),
 *   jak meta w CardCourse; ikona jest ozdobna (aria-hidden), treść niesie tekst;
 * - `tag` to plakietka kierunku (Badge ghost neutral).
 * Karta nie jest linkiem (Figma nie definiuje akcji), więc to `article`. Poziom h3 zakłada sekcję
 * z nagłówkiem h2. Szerokość i wysokość (równa w rzędzie) wyznacza rodzic.
 */
export function CardTeacher({ photo, name, role, subjects, items, tag, className, ...props }) {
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
      <div className={cn('flex flex-col p-6', items ? 'gap-4' : 'gap-3')}>
        <div className="flex flex-col gap-1">
          <h3 className="text-subtitle font-semibold wrap-break-word">{name}</h3>
          {role && <p className="text-body-md">{role}</p>}
        </div>
        {subjects && <p className="text-body-sm">{subjects}</p>}
        {items && (
          <ul className="flex flex-col gap-2 text-body-sm">
            {items.map(({ icon, label }) => (
              <li key={label} className="flex items-center gap-1">
                <span className="flex size-6 shrink-0 items-center justify-center text-icon-brand">
                  <Icon src={icon} size={20} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        )}
        {tag && (
          <Badge variant="ghost" size="sm" color="neutral" className="self-start">
            {tag}
          </Badge>
        )}
      </div>
    </article>
  )
}
