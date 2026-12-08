import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import starIcon from '@/assets/icons/star.svg'

/**
 * Rating z Figmy, size=sm: gwiazdki 16 px w odstępie 2 px, kolor component/rating/fill.
 * Na razie tylko pełne gwiazdki (`value` 1–5, liczba całkowita, jak w opiniach Google);
 * połówki, puste gwiazdki, size=md i label dojdą razem z sekcją, która ich użyje.
 * Całość to jeden obrazek z opisem „Ocena 5 na 5”.
 */
export function Rating({ value = 5, className, ...props }) {
  const stars = Math.min(5, Math.max(0, Math.round(value)))
  return (
    <span
      role="img"
      aria-label={`Ocena ${stars} na 5`}
      data-slot="rating"
      className={cn('flex items-start gap-0.5 text-rating-fill', className)}
      {...props}
    >
      {Array.from({ length: stars }, (_, i) => (
        <Icon key={i} src={starIcon} size={16} />
      ))}
    </span>
  )
}
