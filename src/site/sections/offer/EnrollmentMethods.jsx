import { Badge } from '@/components/ui/badge.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { EnrollmentPanel } from '@/components/ui/enrollment-panel.jsx'
import { SEKRETARIAT_EMAIL } from '@/lib/contact.js'
import reviewingImage from '@/assets/admissions/people-reviewing-study-materials.jpg'
import lectureImage from '@/assets/admissions/people-classroom-lecture.jpg'
import { cn } from '@/lib/utils'

// Copy from Figma (Enrollment / Panel, path=roczne and krotkie). The annual path image is
// "people-reviewing-study-materials", the short one "people-classroom-lecture" (the component default).
const PATHS = [
  {
    value: 'roczne',
    tab: 'Kursy roczne',
    title: 'Zapis na kurs roczny w 4 krokach',
    description:
      'Formularz wypełniasz na stronie kierunku, zdjęcia wysyłasz mailem, a rozmowa odbywa się online. Opłatę wnosisz dopiero na pierwszych zajęciach, po przyjęciu.',
    steps: [
      '01. Wypełnij formularz. Formularz zgłoszeniowy znajdziesz na dole strony wybranego kierunku.',
      <>
        02. Wyślij 2 zdjęcia. Prześlij dwie fotografie legitymacyjne na{' '}
        <ContactLink inverse href={`mailto:${SEKRETARIAT_EMAIL}`}>
          {SEKRETARIAT_EMAIL}
        </ContactLink>
        .
      </>,
      '03. Porozmawiaj z nami online. Ustal mailowo albo telefonicznie termin krótkiej rozmowy przez Jitsi. Nie musisz zakładać konta.',
      '04. Przyjdź na pierwsze zajęcia. Podpisujesz umowę o naukę i wnosisz opłatę startową. Płacisz dopiero wtedy, gdy wiesz, że jesteś na liście przyjętych.',
    ],
    image: { src: reviewingImage, width: 1439, height: 963 },
  },
  {
    value: 'krotkie',
    tab: 'Kursy krótkie',
    title: 'Zapis na kurs krótki w 3 krokach',
    description: 'Bez zdjęć i bez rozmowy. Miejsce jest Twoje, gdy opłacisz kurs.',
    steps: [
      '01. Wybierz termin. Na stronie kursu wybierz termin i wypełnij formularz. Zajmie Ci to ok. 2 minut.',
      '02. Opłać kurs. Wpłać całą kwotę przed startem, w terminie podanym przy kursie. Dopiero wtedy miejsce jest Twoje.',
      '03. Sprawdź skrzynkę. Dostajesz e-mail z potwierdzeniem, harmonogramem i linkiem do zajęć online.',
    ],
    image: { src: lectureImage, width: 1440, height: 960 },
  },
]

const DESCRIPTION =
  'Na kurs roczny zapisujesz się w 4 krokach, a płacisz dopiero po przyjęciu, na pierwszych zajęciach. Na kurs krótki wystarczy formularz i opłata przed startem.'

/**
 * Figma: Section / Enrollment paths ("Kroki zapisu", dark gradient): heading and the Enrollment / Panel component
 * with the "Kursy roczne" and "Kursy krótkie" tabs. The "panel / krotkie" frame hidden in Figma (older "Kurs
 * roczny · 4 kroki" tabs, "Zobacz kursy krótkie" button) is not implemented. Layout as in CoursePricing,
 * background and decoration as in FundingOptions.
 *
 * Section / Funding paths (FundingPaths) has the same layout, so the default content is sign-up and the other
 * section passes its own through props: `badge`, `title`, `description`, `paths`, `tabsLabel`, `tabsSurface` and
 * `mobileSelect` (EnrollmentPanel).
 * `mobileStart` (Figma 8266:23888, Dofinansowanie): below `sm` the section heading is left aligned and smaller
 * (30/36).
 * The heading `id` is fixed, so this section can appear only once per page.
 */
export default function EnrollmentMethods({
  badge = 'Zapisy',
  title = 'Jak się zapisać na kurs',
  description = DESCRIPTION,
  paths = PATHS,
  tabsLabel,
  tabsSurface,
  mobileSelect,
  mobileStart,
}) {
  return (
    <section
      aria-labelledby="enrollment-methods-title"
      className="section-gutter bg-brand-gradient relative flex flex-col items-center overflow-hidden py-12 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-64.87px] -left-11.75 size-55.5 rounded-full bg-decoration-primary opacity-20 blur-2xl"
      />
      <div className="section-container relative flex flex-col items-center gap-8 lg:gap-12">
        <div
          className={cn(
            'flex max-w-210.5 flex-col items-center gap-4 text-center text-white',
            mobileStart && 'max-sm:w-full max-sm:items-start max-sm:text-left',
          )}
        >
          <Badge variant="ghost" color="white">
            {badge}
          </Badge>
          <h2
            id="enrollment-methods-title"
            className={cn('text-h2 text-balance', mobileStart && 'max-sm:text-wrap max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)')}
          >
            {title}
          </h2>
          <p className="max-w-156 text-body-md">{description}</p>
        </div>
        <EnrollmentPanel paths={paths} tabsLabel={tabsLabel} tabsSurface={tabsSurface} mobileSelect={mobileSelect} />
      </div>
    </section>
  )
}
