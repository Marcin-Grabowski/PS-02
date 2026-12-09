import accountBalanceIcon from '@/assets/icons/account-balance.svg'
import verifiedIcon from '@/assets/icons/verified.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { Icon } from '@/components/ui/icon.jsx'

// Treść z Figmy (Section / Hero, wariant centered). Numer rejestru i hologram potwierdza szkoła, nie kod.
const HEADING = 'Kursy krótkie'
const LEAD = 'Jeden temat, kilka dni nauki z praktykami i certyfikat na koniec. Wybierz kurs i sprawdź najbliższy termin.'
const TRUST_CAPTION = 'Placówka kształcenia ustawicznego w rejestrach państwowych'
const TRUST_ITEMS = [
  { icon: accountBalanceIcon, label: 'Rejestr MEN nr 277460' },
  { icon: verifiedIcon, label: 'RIS WUP Kraków' },
  { icon: workspacePremiumIcon, label: 'Certyfikat z hologramem' },
]

/**
 * Figma: Section / Hero (wariant centered, strona Kursy krótkie): ocena Google, nagłówek, lead i pasek
 * uprawnień z trzema cechami. Okruszki ma osobna sekcja PageBreadcrumb (jej odstępy zastępują górny
 * padding), dlatego sekcja nie ma pt. Blok treści ma w Figmie stałe 432 px i jest wyśrodkowany pionowo;
 * tu to min-h od lg, a na mobile wysokość wynika z treści.
 */
export default function CourseListHero() {
  return (
    <section aria-labelledby="course-list-hero-title" className="section-gutter flex flex-col items-center pb-12">
      <div className="section-container flex flex-col items-center justify-center gap-8 lg:min-h-108">
        <div className="flex w-full max-w-210.5 flex-col items-center gap-6 text-center">
          <GoogleRating className="text-foreground" />
          <div className="flex w-full flex-col items-center gap-4">
            {/* hyphens-auto + wrap-break-word: przy 320 px długi wyraz się dzieli, a nie wypycha strony (WCAG 1.4.10). */}
            <h1 id="course-list-hero-title" className="text-h1 text-foreground hyphens-auto wrap-break-word">
              {HEADING}
            </h1>
            <p className="max-w-180 text-body-md text-muted-foreground">{LEAD}</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 pt-12">
          <p id="course-list-trust-title" className="text-center text-body-sm text-muted-foreground">
            {TRUST_CAPTION}
          </p>
          {/* Figma ma stałą wysokość 24 px z overflow-clip; tu jej nie ma, żeby zawinięty wiersz się nie ucinał. */}
          <ul
            aria-labelledby="course-list-trust-title"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {TRUST_ITEMS.map(({ icon, label }) => (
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
