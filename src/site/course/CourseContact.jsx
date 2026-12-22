import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { submitForm } from '@/lib/submit-form.js'

/**
 * Figma: Section / Contact, type=course (nadtytuł, nagłówek z nazwą kursu, lead, Reviews / Google
 * rating i karta Contact form type=course-annual bez własnego nagłówka).
 * Padding góra 48 px, dół 96 px od lg (jak Contact na stronie głównej). id „formularz” to cel
 * ostatniego linku w CourseAnchorNav; anchor-top zostawia po przewinięciu miejsce pod nagłówkiem
 * strony i paskiem menu (112 + 48 px paddingu).
 */
export default function CourseContact({ title }) {
  return (
    <section
      id="enrollment-form"
      aria-labelledby="course-contact-title"
      className="section-gutter flex flex-col items-center gap-8 sm:gap-12 pt-12 pb-12 anchor-top-28 lg:pb-24"
    >
      <div className="flex w-full max-w-210.5 flex-col items-start gap-4 sm:items-center sm:text-center">
        <div className="flex flex-col items-start gap-6 sm:items-center">
          <div className="flex flex-col items-start gap-4 sm:items-center">
            <Badge variant="ghost" color="neutral">
              Kontakt
            </Badge>
            <h2 id="course-contact-title" className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">
              Zapisz się na kurs {title}
            </h2>
            <p className="text-body-md text-muted-foreground">
              To pierwszy krok zapisu. Potem sekretariat umówi z Tobą rozmowę wstępną online.
            </p>
            <p className="text-body-md text-muted-foreground">
              Masz pytanie przed zapisem? Napisz je w polu Dodatkowe informacje.
            </p>
          </div>
          <GoogleRating />
        </div>
      </div>
      <ContactForm
        type="course-annual"
        course={title}
        showHeader={false}
        onSubmit={submitForm}
        className="max-w-210.5"
      />
    </section>
  )
}
