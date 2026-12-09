import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'

// Tymczasowo: adres wysyłki formularza nie jest znany, więc „wysyłka” tylko czeka sekundę (jak prototyp w Figmie).
const sendMessage = () => new Promise((resolve) => setTimeout(resolve, 1000))

/**
 * Figma: Section / Contact (nadtytuł, nagłówek, lead i karta Contact form type=general).
 * Karta nie ma własnego nagłówka ani notki o godzinach telefonu, bo podaje je lead sekcji.
 * `showCall` (w Figmie warstwy „Reviews / Google rating” i „submit” w nagłówku, domyślnie
 * wyłączone) dodaje pod leadem ocenę Google i przycisk z numerem telefonu, jak na stronie Rekrutacja.
 * id „kontakt” to cel przycisków „Zadaj pytanie”; scroll-mt zostawia miejsce pod nagłówkiem strony.
 */
export default function Contact({ showCall = false }) {
  return (
    <section
      id="kontakt"
      aria-labelledby="contact-title"
      className="section-gutter flex scroll-mt-20 flex-col items-center gap-12 pt-12 pb-12 lg:pb-24"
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
            <a href={PHONES[0].href} className={cn(buttonVariants({ variant: 'outline' }))}>
              Zadzwoń: {PHONES[0].label}
            </a>
          </>
        )}
      </div>
      <ContactForm showHeader={false} showNote={false} onSubmit={sendMessage} className="max-w-210.5" />
    </section>
  )
}
