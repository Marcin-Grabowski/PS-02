import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import schoolIcon from '@/assets/icons/school.svg'
import paymentsIcon from '@/assets/icons/payments.svg'
import { ENROLLMENT_DEADLINE } from '@/site/enrollment.js'

// Dane, które się zmieniają (termin naboru, raty), są tu na górze pliku. Treść pochodzi z Figmy.
// Termin naboru jest w enrollment.js (tam też uwaga z audytu UX, R05).
export const HEADING = `Nabór na kursy roczne trwa do ${ENROLLMENT_DEADLINE}`
export const LEAD = 'Na kursy krótkie zapisujesz się na wybrany termin. Informacje na temat zapisów, widoczne poniżej'
export const SUMMARY = [
  { icon: schoolIcon, label: 'Bez doświadczenia w grafice' },
  { icon: paymentsIcon, label: 'Kurs roczny w 11 ratach 0%' },
]

/**
 * Figma: Section / Hero (wariant centered): ocena Google, nagłówek, lead i pasek „Zapisy w skrócie”
 * z dwiema cechami. Okruszki ma osobna sekcja PageBreadcrumb (jej odstępy zastępują górny padding),
 * dlatego sekcja nie ma pt.
 */
export default function AdmissionsHero() {
  return (
    <section
      aria-labelledby="admissions-hero-title"
      className="section-gutter flex flex-col items-center pb-16 lg:pb-24"
    >
      <div className="section-container flex flex-col items-center gap-8">
        <div className="flex w-full max-w-210.5 flex-col items-center gap-6 text-center">
          <GoogleRating className="text-foreground" />
          <div className="flex w-full flex-col items-center gap-4">
            {/* hyphens-auto + wrap-break-word: przy 320 px długi wyraz się dzieli, a nie wypycha strony (WCAG 1.4.10). */}
            <h1 id="admissions-hero-title" className="text-h1 text-foreground hyphens-auto wrap-break-word max-sm:hyphens-manual max-sm:text-[36px] max-sm:leading-11 max-sm:tracking-[-0.8px]">
              {HEADING}
            </h1>
            <p className="max-w-180 text-body-md text-muted-foreground">{LEAD}</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 pt-12">
          {/* <p id="admissions-summary-title" className="text-body-sm text-muted-foreground">
            Zapisy w skrócie
          </p> */}
          {/* Figma ma stałą wysokość 24 px z overflow-clip; tu jej nie ma, żeby zawinięty wiersz się nie ucinał. */}
          <ul
            aria-labelledby="admissions-summary-title"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {SUMMARY.map(({ icon, label }) => (
              <li key={label} className="flex items-start gap-1 text-body-md text-foreground">
                <Icon src={icon} className="text-icon-brand" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
