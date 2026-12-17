// Nabór na kursy roczne w jednym miejscu: plakietki, nagłówki i leady biorą sezon, lata i termin stąd, więc
// następny nabór to zmiana tych dwóch lat (i ewentualnie terminu).
// Uwaga z audytu UX (R05): termin bywa już przeszły, więc przed publikacją potwierdzić edycję, rok, status
// naboru i termin startu oraz przewidzieć wariant po zamknięciu zapisów.
export const ENROLLMENT_START_YEAR = 2027
export const ENROLLMENT_END_YEAR = 2028
export const ENROLLMENT_SEASON = `${ENROLLMENT_START_YEAR}/${ENROLLMENT_END_YEAR}`
// Spacja niełamliwa (U+00A0): „30 września” zostaje w jednym wierszu, jak w Figmie.
export const ENROLLMENT_DEADLINE = '30 września'
// Plakietka naboru z hero podstron i strony głównej.
export const ENROLLMENT_BADGE = `Nabór na kursy roczne ${ENROLLMENT_SEASON} · do ${ENROLLMENT_DEADLINE}`

// Ceny kursów (na razie wspólne dla wszystkich kursów danego rodzaju): sekcja „Cena” i pasek zapisu na mobile
// biorą je stąd. Spacje w kwotach są niełamliwe (U+00A0).
export const ANNUAL_PRICE = {
  monthly: '739 zł',
  monthlyUnit: '/ miesiąc',
  monthlyNote: '11 rat 0% · razem 8 129 zł',
  total: '8 129 zł',
}
export const SHORT_PRICE = {
  total: '880 zł',
  unit: 'brutto',
  barNote: '14 godz. · online',
}
