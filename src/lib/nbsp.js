/**
 * Polish typography: a non-breaking space after one-letter conjunctions and short prepositions (a, i, o, u, w, z,
 * na, do…), between a number and a word ("200 godzin", "880 zł") and in "zł brutto/netto", so they are not left at
 * the end of a line.
 */
const NBSP = ' '
const SHORT_WORDS = 'a|i|o|u|w|z|na|do|we|ze|po|od|za|ku|że|by|oraz|lub|albo|czy|nad|pod|bez|dla|przy'
const AFTER_SHORT = new RegExp(`(^|[\\s(„"–—])(${SHORT_WORDS})[ \\t]+(?=\\S)`, 'giu')
// Only a whole number ("200 godzin"), not a time or date (13:15, 16.01.2027): otherwise sentences with dates merge
// into one unbreakable run and push the page off screen.
const AFTER_NUMBER = /(^|[\s(])(\d+)[ \t]+(?=[\p{L}%°])/gu
const CURRENCY_TAIL = /(zł)[ \t]+(?=brutto|netto)/giu

export function nbsp(text) {
  if (typeof text !== 'string' || text.length < 3) return text
  // Two passes, because "w i" (a conjunction after a preposition) overlaps on the shared space.
  let out = text
  for (let i = 0; i < 2; i++) out = out.replace(AFTER_SHORT, `$1$2${NBSP}`)
  return out.replace(AFTER_NUMBER, `$1$2${NBSP}`).replace(CURRENCY_TAIL, `$1${NBSP}`)
}
