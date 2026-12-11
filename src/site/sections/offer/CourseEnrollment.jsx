import { Badge } from '@/components/ui/badge.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { SEKRETARIAT_EMAIL } from '@/lib/contact.js'

// Kroki są wspólne dla wszystkich czterech kursów rocznych. Adres e-mail jest linkiem (zasada z
// lib/contact.js), choć w Figmie to zwykły tekst; może się łamać w środku, bo w wąskiej karcie
// (od lg, 4 kolumny) nie mieści się w jednym wierszu.
const STEPS = [
  { number: 1, title: 'Formularz', description: 'Wypełniasz formularz zgłoszeniowy poniżej.' },
  {
    number: 2,
    title: 'Zdjęcia',
    description: (
      <>
        Wysyłasz mailem 2 zdjęcia legitymacyjne na{' '}
        <ContactLink href={`mailto:${SEKRETARIAT_EMAIL}`} className="whitespace-normal [overflow-wrap:anywhere]">
          {SEKRETARIAT_EMAIL}
        </ContactLink>
        .
      </>
    ),
  },
  {
    number: 3,
    title: 'Rozmowa wstępna',
    description: 'Umawiasz krótką rozmowę online przez Jitsi, mailowo lub telefonicznie.',
  },
  {
    number: 4,
    title: 'Pierwsze zajęcia',
    description: 'Podpisujesz umowę o naukę i wnosisz opłatę startową.',
  },
]

/**
 * Figma: Section / Enrollment steps (wariant Section / Cards: basic, 4 kolumny, jak CourseAudience;
 * Card w kodzie to CardInfo z numerem zamiast ikony). Padding góra i dół 48 px. Wersji mobile w
 * Figmie nie ma, więc tam karty układają się w 1 kolumnę (od sm w 2). id „jak-sie-zapisac” to cel
 * siódmego linku w CourseAnchorNav; anchor-top zostawia po przewinięciu miejsce pod nagłówkiem
 * strony i paskiem menu (112 + 48 px paddingu).
 */
export default function CourseEnrollment() {
  return (
    <section
      id="jak-sie-zapisac"
      aria-labelledby="course-enrollment-title"
      className="section-gutter flex flex-col items-center py-12 anchor-top-28"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" size="sm" color="important" className="font-normal">
            Zapisy
          </Badge>
          <h2 id="course-enrollment-title" className="text-h2 max-w-210.5">
            Jak zapisać się na kurs roczny?
          </h2>
          <p className="max-w-156 text-body-md">
            Cztery kroki od formularza do pierwszych zajęć. Opłatę wnosisz dopiero po przyjęciu, na
            pierwszych zajęciach.
          </p>
        </div>

        <ol className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number} className="flex">
              <CardInfo background="white" {...step} className="w-full" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
