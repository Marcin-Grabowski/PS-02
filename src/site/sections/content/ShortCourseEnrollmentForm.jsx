/**
 * Pusta sekcja pod hero podstrony kursu krótkiego: miejsce na kolejny blok (np. program), na razie
 * z tymczasowym tłem (token kategorii „dtp”), żeby było widać jej granice. Przy wypełnianiu dodać
 * nagłówek h2 z aria-labelledby (WCAG 1.3.1 A), `id` pod kotwicę z hero, usunąć tło i min-h.
 */
export default function ShortCourseSection() {
  return <section className="section-gutter min-h-96 bg-cat-dtp" />
}
