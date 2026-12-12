/**
 * Miejsce na formularz zapisu na kurs krótki (cel linku „Formularz” w menu kotwic i przycisków „Zapisz się”).
 * Na razie pusta sekcja z tymczasowym tłem (token kategorii „dtp”), żeby było widać jej granice. Przy wdrożeniu
 * formularza dodać `id="enrollment-form"`, nagłówek h2 z aria-labelledby (WCAG 1.3.1 A), usunąć tło i min-h.
 */
export default function ShortCourseEnrollmentForm() {
  return <section className="section-gutter min-h-96 bg-cat-dtp" />
}
