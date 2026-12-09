import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'

// Tymczasowo: adres wysyłki formularza nie jest znany, więc „wysyłka” tylko czeka sekundę (jak prototyp w Figmie).
const sendApplication = () => new Promise((resolve) => setTimeout(resolve, 1000))

/**
 * Figma: Section / Contact, type=course (nadtytuł, nagłówek z nazwą kursu, lead, Reviews / Google
 * rating, przycisk z telefonem i karta Contact form type=course-annual bez własnego nagłówka).
 * Padding góra 48 px, dół 96 px od lg (jak Contact na stronie głównej). id „formularz” to cel
 * ostatniego linku w CourseAnchorNav; scroll-mt zostawia po przewinięciu miejsce pod nagłówkiem
 * strony i paskiem menu (112 + 48 px paddingu).
 */
export default function CourseContact({ title }) {
  return (
    <section
      id="formularz"
      aria-labelledby="course-contact-title"
      className="section-gutter flex flex-col items-center gap-12 pt-12 pb-12 scroll-mt-28 lg:pb-24"
    >
      <div className="flex w-full max-w-210.5 flex-col items-center gap-4 text-center">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-4">
            <Badge variant="ghost" size="sm" color="important">
              Kontakt
            </Badge>
            <h2 id="course-contact-title" className="text-h2">
              Zapisz się na {title}
            </h2>
            <p className="text-body-md text-muted-foreground">
              To pierwszy krok zapisu. Potem sekretariat umówi z Tobą rozmowę wstępną online.
            </p>
          </div>
          <GoogleRating />
        </div>
        <a href={PHONES[0].href} className={cn(buttonVariants({ variant: 'outline' }))}>
          Zadzwoń: {PHONES[0].label}
        </a>
      </div>
      <ContactForm
        type="course-annual"
        course={title}
        showHeader={false}
        onSubmit={sendApplication}
        className="max-w-210.5"
      />
    </section>
  )
}
