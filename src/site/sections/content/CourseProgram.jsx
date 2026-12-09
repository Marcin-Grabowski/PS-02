import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx'
import { Badge } from '@/components/ui/badge.jsx'

// Figma pokazuje opis tylko pierwszego modułu. Opisy modułów 2–7 są tymczasowe: złożone z tekstów,
// które strona już ma (kafelki w CourseLearn, cena w CoursePricing); zastąpić treścią programu.
// Numer jest w tytule („1. UI i UX • 38 godzin”), bo w Figmie warstwa number jest wyłączona.
const MODULES = [
  {
    title: '1. UI i UX • 38 godzin',
    description:
      'Proces tworzenia produktów interaktywnych z wykorzystaniem AI: wireframe, prototyp, responsive web design i mobile first. Po stronie UX: persona, mapa doświadczeń użytkownika oraz badania jakościowe i ilościowe.',
  },
  { title: '2. Figma • 33 godziny', description: 'Interfejsy i prototypy w Figmie, z narzędziami AI.' },
  { title: '3. WordPress • 37 godzin', description: 'Strony oparte na CMS i podstawy SEO.' },
  {
    title: '4. Grafika i wideo www • 38 godzin',
    description:
      'Materiały graficzne na strony w Photoshopie i Illustratorze oraz animacje do internetu w After Effects.',
  },
  { title: '5. Webflow • 20 godzin', description: 'Budowanie stron w Webflow bez kodowania.' },
  { title: '6. HTML5 i CSS3 • 32 godziny', description: 'Struktura i styl strony w HTML5 i CSS3.' },
  {
    title: '7. Portfolio • 2 godziny',
    description: 'Praca nad portfolio z projektów z zajęć, konsultacje i prezentacja projektu.',
  },
]

/**
 * Figma: Section / Text + accordion, surface=dark, jako sekcja „Program kursu” (Accordion theme=dark).
 * Od lg dwie kolumny po 1fr z odstępem 32 px (nadtytuł, nagłówek i lead po lewej, Accordion po prawej),
 * niżej jedna kolumna. Padding pionowy 48 px, od lg 96 px (padding/section/y), gradient marki z jasną
 * plamą w lewym górnym rogu, jak w CtaFinal i Dofinansowania. Pierwszy moduł jest otwarty, jak w makiecie.
 * Nadtytuł to nazwa kursu. id „program” to cel trzeciego linku w CourseAnchorNav; anchor-top ustawia
 * nagłówek ok. 160 px pod górą okna (pod nagłówkiem strony i paskiem menu): 112 + 48 px paddingu
 * na mobile, 64 + 96 px od lg.
 */
export default function CourseProgram({ title }) {
  return (
    <section
      id="program"
      aria-labelledby="program-title"
      className="section-gutter bg-brand-gradient relative flex anchor-top-28 flex-col items-center overflow-hidden py-12 lg:anchor-top-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16.5 -left-11.75 size-55.5 rounded-full bg-decoration-primary opacity-20 blur-2xl"
      />
      <div className="section-container relative grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6 self-start text-white">
          <Badge variant="ghost" size="sm" color="white" className="font-normal">
            {title}
          </Badge>
          <h2 id="program-title" className="text-h2">
            Program kursu
          </h2>
          <p className="text-body-md">
            200 godzin dydaktycznych w 7 modułach. Zajęcia w soboty i niedziele, dwa razy w miesiącu.
          </p>
        </div>
        <Accordion theme="dark" defaultValue={[0]}>
          {MODULES.map(({ title: moduleTitle, description }, index) => (
            <AccordionItem key={moduleTitle} value={index}>
              <AccordionTrigger>{moduleTitle}</AccordionTrigger>
              <AccordionContent>{description}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
