import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { submitForm } from '@/lib/submit-form.js'
import PhoneButton from '@/site/sections/contact/PhoneButton.jsx'

const DESCRIPTION =
  'Masz pytanie o termin, program, raty lub dofinansowanie? Napisz albo zadzwoń. Telefon odbieramy codziennie od 9:00 do 20:00.'

/**
 * Figma: Section / Contact (nadtytuł, nagłówek, lead i karta Contact form type=general).
 * Karta nie ma własnego nagłówka ani notki o godzinach telefonu, bo podaje je lead sekcji.
 * Warstwy nagłówka w Figmie (domyślnie wyłączone) włącza się osobno: `showRating` dodaje pod leadem
 * ocenę Google („Reviews / Google rating”, np. lista kursów), `showCall` ocenę razem z przyciskiem
 * z numerem telefonu („submit”, jak na stronie Rekrutacja).
 * Domyślne teksty i typ formularza to zapytanie o kurs; „Dla firm” podaje własne (`badge`, `title`,
 * `description`, `formType="business"`) i włącza notkę pod przyciskiem (`showNote`).
 * Mobile (Figma 8084:12037): nagłówek do lewej, h2 30/36, odstęp od formularza 32 px.
 * id „contact” to cel przycisków „Zadaj pytanie”; miejsce pod nagłówkiem strony zostawia scroll-padding z index.css.
 */
export default function Contact({
  badge = 'Kontakt',
  title = 'Zapytaj o kurs',
  description = DESCRIPTION,
  formType = 'general',
  showRating = false,
  showCall = false,
  showNote = false,
}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-gutter flex flex-col items-center gap-8 pt-12 pb-12 sm:gap-12 lg:pb-24"
    >
      <div className="flex w-full max-w-210.5 flex-col items-start gap-6 text-left sm:items-center sm:text-center">
        <div className="flex flex-col items-start gap-4 sm:items-center">
          <Badge variant="ghost" size="sm" color="important">
            {badge}
          </Badge>
          <h2 id="contact-title" className="text-[30px] leading-9 font-semibold tracking-[-0.6px] sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">
            {title}
          </h2>
          <p className="text-body-md text-muted-foreground">{description}</p>
        </div>
        {(showRating || showCall) && <GoogleRating />}
        {showCall && <PhoneButton />}
      </div>
      <ContactForm
        type={formType}
        showHeader={false}
        showNote={showNote}
        onSubmit={submitForm}
        className="max-w-210.5"
      />
    </section>
  )
}
