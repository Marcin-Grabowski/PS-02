import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { submitForm } from '@/lib/submit-form.js'
import PhoneButton from '@/site/sections/contact/PhoneButton.jsx'

/**
 * Figma: Section / Contact (nadtytuł, nagłówek, lead i karta Contact form type=general).
 * Karta nie ma własnego nagłówka ani notki o godzinach telefonu, bo podaje je lead sekcji.
 * `showCall` (w Figmie warstwy „Reviews / Google rating” i „submit” w nagłówku, domyślnie
 * wyłączone) dodaje pod leadem ocenę Google i przycisk z numerem telefonu, jak na stronie Rekrutacja.
 * id „kontakt” to cel przycisków „Zadaj pytanie”; miejsce pod nagłówkiem strony zostawia scroll-padding z index.css.
 */
export default function Contact({ showCall = false }) {
  return (
    <section
      id="kontakt"
      aria-labelledby="contact-title"
      className="section-gutter flex flex-col items-center gap-12 pt-12 pb-12 lg:pb-24"
    >
      <div className="flex w-full max-w-210.5 flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-4">
          <Badge variant="ghost" size="sm" color="important">
            Kontakt
          </Badge>
          <h2 id="contact-title" className="text-h2">
            Zapytaj o kurs
          </h2>
          <p className="text-body-md text-muted-foreground">
            Masz pytanie o termin, program, raty lub dofinansowanie? Napisz albo zadzwoń. Telefon odbieramy
            codziennie od 9:00 do 20:00.
          </p>
        </div>
        {showCall && (
          <>
            <GoogleRating />
            <PhoneButton />
          </>
        )}
      </div>
      <ContactForm showHeader={false} showNote={false} onSubmit={submitForm} className="max-w-210.5" />
    </section>
  )
}
