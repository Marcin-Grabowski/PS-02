import googleRatingLogo from '@/assets/images/google-logo-rating.svg'
import { GOOGLE_RATING, formatRating, formatReviewCount } from '@/lib/google-rating.js'
import { cn } from '@/lib/utils'

/**
 * Figma: Reviews / Google rating: logo Google, ocena średnia, gwiazdki i liczba opinii w jednym
 * wierszu (nagłówek sekcji Opinie i sekcji Kontakt). `rating` i `reviewCount` pochodzą z Google;
 * liczba opinii odmienia się po polsku („109 opinii”). Kolor tekstu dziedziczy po rodzicu.
 */
export function GoogleRating({ rating = GOOGLE_RATING.rating, reviewCount = GOOGLE_RATING.reviewCount, className }) {
  const ratingLabel = formatRating(rating)

  return (
    <div data-slot="google-rating" className={cn('flex items-center gap-2', className)}>
      <img src={googleRatingLogo} alt="Google" width="74" height="24" className="h-6 w-18.5 shrink-0" />
      <div className="flex items-center gap-2">
        <span className="text-body-md font-semibold">{ratingLabel}</span>
        <span role="img" aria-label={`Ocena ${ratingLabel} na 5`} className="text-xs font-normal text-rating">
          ★★★★★
        </span>
        <span className="text-xs">{formatReviewCount(reviewCount)}</span>
      </div>
    </div>
  )
}
