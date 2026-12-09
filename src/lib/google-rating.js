// Ocena szkoły w Google: jedno źródło dla nagłówka strony głównej, sekcji Opinie i Kontakt.
// Wartości są tymczasowe, dopóki nie ma pobierania z Google Maps.
export const GOOGLE_RATING = { rating: 5, reviewCount: 109 }

const OPINION_FORMS = { one: 'opinia', few: 'opinie', many: 'opinii', other: 'opinii' }

/** Ocena po polsku, np. „5,0”. */
export const formatRating = (rating) =>
  rating.toLocaleString('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/** Liczba opinii odmieniona po polsku, np. „109 opinii”. */
export const formatReviewCount = (count) => `${count} ${OPINION_FORMS[new Intl.PluralRules('pl').select(count)]}`
