// The school's Google rating: a single source for every place that shows it (heroes, Reviews, contact sections). The
// values are temporary until they are fetched from Google Maps.
export const GOOGLE_RATING = { rating: 5, reviewCount: 109 }

const OPINION_FORMS = { one: 'opinia', few: 'opinie', many: 'opinii', other: 'opinii' }

/** Rating in Polish format, e.g. "5,0". */
export const formatRating = (rating) =>
  rating.toLocaleString('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/** Review count declined in Polish, e.g. "109 opinii". */
export const formatReviewCount = (count) => `${count} ${OPINION_FORMS[new Intl.PluralRules('pl').select(count)]}`
