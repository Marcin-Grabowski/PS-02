import googleRatingLogo from '@/assets/images/google-logo-rating.svg'
import { GOOGLE_RATING, formatRating, formatReviewCount } from '@/lib/google-rating.js'
import { cn } from '@/lib/utils'

/**
 * Figma: google (I8084:11226;9216:139144), new version: a pill with a border (neutral/300) and the page
 * background, holding the Google logo, average rating, stars and the number of reviews in brackets. `rating` and
 * `reviewCount` come from Google; the review count is declined in Polish ("109 opinii"). The pill has its own
 * background, so the text color does not depend on the parent. The star color (#ffb200) is typed by hand in Figma,
 * without a token. On a very narrow screen the rating wraps below the logo.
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
      {/* 90 × 24 box from Figma; the tail of the "g" in the file sticks out below it, as in the mockup. */}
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
