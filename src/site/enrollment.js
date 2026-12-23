// Annual course enrollment in one place: badges, headings and leads take the season, years and deadline from here, so
// the next enrollment is a change of these two years (and possibly the deadline).
// UX audit note (R05): the deadline may already have passed, so before publishing confirm the edition, year,
// enrollment status and start date, and plan a variant for after sign-up closes.
export const ENROLLMENT_START_YEAR = 2027
export const ENROLLMENT_END_YEAR = 2028
export const ENROLLMENT_SEASON = `${ENROLLMENT_START_YEAR}/${ENROLLMENT_END_YEAR}`
// Non-breaking space (U+00A0): "30 września" stays on one line, as in Figma.
export const ENROLLMENT_DEADLINE = '30 września'
// Enrollment badge from the page heroes and the home page.
export const ENROLLMENT_BADGE = `Nabór na kursy roczne ${ENROLLMENT_SEASON} · do ${ENROLLMENT_DEADLINE}`

// Course prices (for now the same for all courses of a kind): the "Cena" section and the sign-up bar on mobile take
// them from here. Spaces in amounts are non-breaking (U+00A0).
export const ANNUAL_PRICE = {
  monthly: '739 zł',
  monthlyUnit: '/ miesiąc',
  monthlyNote: '11 rat 0% · razem 8 129 zł',
  total: '8 129 zł',
}
