/**
 * Pusta sekcja pod hero podstrony Prace absolwentów: miejsce na galerię prac, na razie z tymczasowym tłem
 * (token kategorii „marketing”), żeby było widać jej granice. Przy wypełnianiu dodać nagłówek h2 z
 * aria-labelledby (WCAG 1.3.1 A), usunąć tło i min-h.
 */
export default function PraceAbsolwentowSection() {
  return <section className="section-gutter min-h-96 bg-cat-marketing" />
}
