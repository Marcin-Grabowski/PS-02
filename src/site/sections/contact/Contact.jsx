import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { submitForm } from '@/lib/submit-form.js'

const DESCRIPTION =
  'Masz pytanie o termin, program, raty lub dofinansowanie? Napisz albo zadzwoń. Telefon odbieramy codziennie od 9:00 do 20:00.'

/**
 * Figma: Section / Contact (eyebrow, heading, lead and the Contact form card type=general). The card has no header
 * of its own or note about phone hours, because the section lead gives them.
 * `initialMessage` (optional) prefills the message field, e.g. with a question about the date of the chosen
 * course.
 * `showRating` (off by default) adds the Google rating under the lead ("Reviews / Google rating"). Figma also has
 * a phone number button here; removed on request.
 * The default copy and form type are a course inquiry; "Dla firm" passes its own (`badge`, `title`, `description`,
 * `formType="business"`) and turns on the note under the button (`showNote`).
 * Mobile (Figma 8084:12037): heading left aligned, h2 30/36, 32 px gap to the form.
 * The id "contact" is the target of the "Zapytaj o kurs" and "Zapytaj o termin" buttons; scroll-padding from
 * index.css leaves room below the page header.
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
