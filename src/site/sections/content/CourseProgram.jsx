import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx'
import checkIcon from '@/assets/icons/check.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { Icon } from '@/components/ui/icon.jsx'

// Figma shows the description of the first module only. Descriptions of modules 2–7 are temporary: assembled from copy
// the site already has (CourseLearn tiles, price in CoursePricing); replace with the program content. The number is in
// the title ("1. UI i UX • 38 godzin"), because the number layer is turned off in Figma.
const LEAD = '200 godzin dydaktycznych w 7 modułach. Zajęcia w soboty i niedziele, dwa razy w miesiącu.'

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

/** Module content: description and an optional checklist (Accordion / Item: show-description, show-list). */
function ModuleContent({ description, listTitle, items = [] }) {
  return (
    <div className="flex flex-col gap-4">
      <p>{description}</p>
      {items.length > 0 && (
        <div className="flex flex-col gap-1">
          <p>{listTitle}</p>
          <ul>
            {items.map((item) => (
              <li key={item} className="flex items-start gap-1 py-1">
                <Icon src={checkIcon} className="text-white" />
                <span className="min-w-0 flex-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/**
 * Figma: Section / Text + accordion, surface=dark, as the "Program kursu" section (Accordion theme=dark). The
 * default content is an annual course; other courses pass their own props:
 * - `badge` (eyebrow, e.g. the course name), `heading` (h2), `lead`;
 * - `modules`: a list of { title, subtitle, description, listTitle, items }; `subtitle` (e.g. the day) and the
 *   checklist are optional.
 * From lg two 1fr columns with a 32 px gap (eyebrow, heading and lead on the left, Accordion on the right), one
 * column below. Vertical padding 48 px, 96 px from lg (padding/section/y), brand gradient with a light glow in the
 * top left corner, as in CtaFinal and Dofinansowania. The first module is open, as in the mockup.
 * The eyebrow is the course name. The id "program" is the target of the third link in CourseAnchorNav; anchor-top
 * puts the heading about 160 px below the top of the window (below the page header and menu bar): 112 + 48 px
 * padding on mobile, 64 + 96 px from lg.
 */
export default function CourseProgram({ badge, heading = 'Program kursu', lead = LEAD, modules = MODULES }) {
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
        <div className="flex flex-col items-start gap-4 self-start text-white sm:gap-6">
          <Badge variant="ghost" color="white">
            {badge}
          </Badge>
          <h2 id="program-title" className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">
            {heading}
          </h2>
          <p className="text-body-md">{lead}</p>
        </div>
        <Accordion theme="dark" defaultValue={[0]}>
          {modules.map(({ title, subtitle, ...content }, index) => (
            <AccordionItem key={title} value={index}>
              {/* Mobile: touch target at least 44 px; the negative margin leaves the card layout unchanged. */}
              <AccordionTrigger className="max-sm:-my-3 max-sm:py-3">
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  {title}
                  {subtitle && <span className="font-normal">{subtitle}</span>}
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ModuleContent {...content} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
