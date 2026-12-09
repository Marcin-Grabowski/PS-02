/**
 * Pusta sekcja pod hero podstrony Kursy krótkie: miejsce na listę kursów, na razie z tymczasowym tłem
 * (token kategorii „web”), żeby było widać jej granice. Przy wypełnianiu dodać nagłówek h2 z
 * aria-labelledby (WCAG 1.3.1 A), usunąć tło i min-h. `id` pozwala linkować do listy.
 */
export default function CourseListSection() {
  return <section id="lista-kursow" className="section-gutter min-h-96 bg-cat-web" />
}
