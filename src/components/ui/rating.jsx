import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import starIcon from '@/assets/icons/star.svg'

/**
 * Rating from Figma, size=sm: 16 px stars with a 2 px gap, color component/rating/fill. Full stars only for now
 * (`value` 1–5, integer, as in Google reviews); halves, empty stars, size=md and a label will come with the
 * section that uses them. The whole thing is a single image described "Ocena 5 na 5".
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
