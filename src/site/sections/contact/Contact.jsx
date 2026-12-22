import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { submitForm } from '@/lib/submit-form.js'

const DESCRIPTION =
  'Masz pytanie o termin, program, raty lub dofinansowanie? Napisz albo zadzwoń. Telefon odbieramy codziennie od 9:00 do 20:00.'

/**
 * Figma: Section / Contact (nadtytuł, nagłówek, lead i karta Contact form type=general).
 * Karta nie ma własnego nagłówka ani notki o godzinach telefonu, bo podaje je lead sekcji.
 * `initialMessage` (opcjonalny) wstępnie wypełnia pole wiadomości, np. pytaniem o termin wybranego kursu.
 * `showRating` (domyślnie wyłączone) dodaje pod leadem ocenę Google („Reviews / Google rating”).
 * Figma ma tu też przycisk z numerem telefonu; na życzenie usunięty.
 * Domyślne teksty i typ formularza to zapytanie o kurs; „Dla firm” podaje własne (`badge`, `title`,
 * `description`, `formType="business"`) i włącza notkę pod przyciskiem (`showNote`).
 * Mobile (Figma 8084:12037): nagłówek do lewej, h2 30/36, odstęp od formularza 32 px.
 * id „contact” to cel przycisków „Zapytaj o kurs” i „Zapytaj o termin”; miejsce pod nagłówkiem strony zostawia scroll-padding z index.css.
 */
export default function Contact({
  badge = 'Kontakt',
  title = 'Zapytaj o kurs',
  description = DESCRIPTION,
  formType = 'general',
  showRating = false,
  showNote = false,
  initialMessage,
}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-gutter flex flex-col items-center gap-8 pt-12 pb-12 sm:gap-12 lg:pb-24"
    >
      <div className="flex w-full max-w-210.5 flex-col items-start gap-6 text-left sm:items-center sm:text-center">
        <div className="flex flex-col items-start gap-4 sm:items-center">
          <Badge variant="ghost" color="neutral">
            {badge}
          </Badge>
          <h2 id="contact-title" className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">
            {title}
          </h2>
          <p className="max-w-[60ch] text-body-md text-muted-foreground">{description}</p>
        </div>
        {showRating && <GoogleRating />}
      </div>
      <ContactForm
        type={formType}
        showHeader={false}
        showNote={showNote}
        initialMessage={initialMessage}
        onSubmit={submitForm}
        className="max-w-210.5"
      />
    </section>
  )
}
