/**
 * Pusta sekcja pod hero podstrony Kadra: miejsce na listę prowadzących, na razie z tymczasowym tłem
 * (token kategorii „3d”), żeby było widać jej granice. Przy wypełnianiu dodać nagłówek h2 z
 * aria-labelledby (WCAG 1.3.1 A), usunąć tło i min-h.
 */
export default function KadraSection() {
  return <section className="section-gutter min-h-96 bg-cat-3d" />
}
