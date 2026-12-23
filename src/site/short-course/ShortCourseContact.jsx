import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { submitForm } from '@/lib/submit-form.js'

const STEPS = ['Wyślij zgłoszenie', 'Opłać kurs przed startem', 'Odbierz harmonogram e-mailem']

/**
 * Figma: Section / Contact, type=course, with "show steps" on (eyebrow, heading with the course name, lead,
 * Reviews / Google rating, three sign-up steps and the Contact form card type=course-short without its own
 * header). `terms` are the dates to choose from in the "Termin" field.
 * The id "enrollment-form" is the target of the "Formularz" and "Zapisz się" links; anchor-top leaves room below
 * the page header and menu bar.
 */
export default function ShortCourseContact({ title, terms }) {
  return (
    <section
      id="enrollment-form"
      aria-labelledby="short-course-contact-title"
      className="section-gutter flex flex-col items-center gap-8 sm:gap-12 pt-12 pb-12 anchor-top-28 lg:pb-24"
    >
      <div className="flex w-full max-w-210.5 flex-col items-start gap-4 sm:items-center sm:text-center">
        <div className="flex w-full flex-col items-start gap-6 sm:items-center">
          <div className="flex flex-col items-start gap-4 sm:items-center">
            <Badge variant="ghost" color="neutral">
              Kontakt
            </Badge>
            <h2 id="short-course-contact-title" className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">
              Zapisz się na kurs {title}
            </h2>
            <p className="text-body-md text-muted-foreground">
              Po wysłaniu dostaniesz e-mail z potwierdzeniem i informacją o wpłacie.
            </p>
            <p className="text-body-md text-muted-foreground">
              Masz pytanie przed zapisem? Napisz je w polu Dodatkowe informacje.
            </p>
          </div>
          <GoogleRating />
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-center sm:gap-4 sm:pt-12">
          <p className="text-body-sm text-muted-foreground">Zapis na kurs krótki w 3 krokach</p>
          <ol className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6">
            {STEPS.map((step, index) => (
              <li key={step} className="flex items-center gap-2 text-body-md">
                <span
                  aria-hidden="true"
                  className="flex size-6 items-center justify-center rounded-md bg-icon-brand-bg font-medium text-brand"
                >
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <ContactForm
        type="course-short"
        course={title}
        terms={terms}
        showHeader={false}
        onSubmit={submitForm}
        className="max-w-210.5"
      />
    </section>
  )
}
