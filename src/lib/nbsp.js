/**
 * Polska typografia: twarda spacja po jednoliterowych spójnikach i krótkich przyimkach (a, i, o, u, w, z, na, do…),
 * między liczbą a słowem ("200 godzin", "880 zł") oraz w "zł brutto/netto", żeby nie zostawały na końcu wiersza.
 */
const NBSP = ' '
const SHORT_WORDS = 'a|i|o|u|w|z|na|do|we|ze|po|od|za|ku|że|by|oraz|lub|albo|czy|nad|pod|bez|dla|przy'
const AFTER_SHORT = new RegExp(`(^|[\\s(„"–—])(${SHORT_WORDS})[ \\t]+(?=\\S)`, 'giu')
// Tylko liczba całkowita („200 godzin”), nie godzina ani data (13:15, 16.01.2027): inaczej zdania z terminami
// zlewają się w jeden niełamliwy ciąg i wypychają stronę poza ekran.
const AFTER_NUMBER = /(^|[\s(])(\d+)[ \t]+(?=[\p{L}%°])/gu
const CURRENCY_TAIL = /(zł)[ \t]+(?=brutto|netto)/giu

export function nbsp(text) {
  if (typeof text !== 'string' || text.length < 3) return text
  // Dwa przebiegi, bo „w i” (spójnik po przyimku) nakłada się na wspólną spację.
  let out = text
  for (let i = 0; i < 2; i++) out = out.replace(AFTER_SHORT, `$1$2${NBSP}`)
  return out.replace(AFTER_NUMBER, `$1$2${NBSP}`).replace(CURRENCY_TAIL, `$1${NBSP}`)
}
