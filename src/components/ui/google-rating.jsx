import googleRatingLogo from '@/assets/images/google-logo-rating.svg'
import { GOOGLE_RATING, formatRating, formatReviewCount } from '@/lib/google-rating.js'
import { cn } from '@/lib/utils'

/**
 * Figma: google (I8084:11226;9216:139144), nowa wersja: pigułka z obramowaniem (neutral/300) i tłem
 * strony, w niej logo Google, ocena średnia, gwiazdki i liczba opinii w nawiasie. `rating` i
 * `reviewCount` pochodzą z Google; liczba opinii odmienia się po polsku („109 opinii”). Pigułka ma
 * własne tło, więc kolor tekstu nie zależy od rodzica. Kolor gwiazdek (#ffb200) jest w Figmie
 * wpisany ręcznie, bez tokena. Na bardzo wąskim ekranie ocena schodzi pod logo.
 */
export function GoogleRating({ rating = GOOGLE_RATING.rating, reviewCount = GOOGLE_RATING.reviewCount, className }) {
  const ratingLabel = formatRating(rating)

  return (
    <div
      data-slot="google-rating"
      className={cn(
        'flex w-fit max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-neutral-300 bg-page px-5 py-3 text-foreground',
        className,
      )}
    >
      {/* Ramka 90 × 24 z Figmy; ogonek „g” w pliku wystaje pod nią, jak w makiecie. */}
      <span className="relative h-6 w-22.5 shrink-0">
        <img
          src={googleRatingLogo}
          alt="Google"
          width="90"
          height="28"
          className="absolute -top-px left-0 h-7 w-22.5 max-w-none"
        />
      </span>
      <span className="flex items-center gap-1 whitespace-nowrap">
        <span className="text-body-md font-medium">{ratingLabel}</span>
        <span role="img" aria-label={`Ocena ${ratingLabel} na 5`} className="text-base leading-6 text-[#ffb200]">
          ★★★★★
        </span>
        <span className="text-xs font-medium">({formatReviewCount(reviewCount)})</span>
      </span>
    </div>
  )
}
