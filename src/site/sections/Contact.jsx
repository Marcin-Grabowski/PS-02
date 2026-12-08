import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'

// Tymczasowo: adres wysyłki formularza nie jest znany, więc „wysyłka” tylko czeka sekundę (jak prototyp w Figmie).
const sendMessage = () => new Promise((resolve) => setTimeout(resolve, 1000))

/**
 * Figma: Section / Contact (nadtytuł, nagłówek, lead i karta Contact form type=general).
 * Karta nie ma własnego nagłówka ani notki o godzinach telefonu, bo podaje je lead sekcji.
 */
export default function Contact() {
  return (
    <section
      aria-labelledby="contact-title"
      className="section-gutter flex flex-col items-center gap-12 pt-12 pb-12 lg:pb-24"
    >
      <div className="flex w-full max-w-210.5 flex-col items-center gap-4 text-center">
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
      <ContactForm showHeader={false} showNote={false} onSubmit={sendMessage} className="max-w-210.5" />
    </section>
  )
}
