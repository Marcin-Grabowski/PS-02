import accountBalanceIcon from '@/assets/icons/account-balance.svg'
import businessCenterIcon from '@/assets/icons/business-center.svg'
import handshakeIcon from '@/assets/icons/handshake.svg'
import savingsIcon from '@/assets/icons/savings.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'
import { cn } from '@/lib/utils'

const SOURCES = [
  {
    icon: accountBalanceIcon,
    title: 'Urząd pracy',
    description:
      'Osoby bezrobotne i szukające pracy mogą dostać dofinansowanie albo bon szkoleniowy. O skierowanie zapytaj w swoim urzędzie pracy.',
  },
  {
    icon: businessCenterIcon,
    title: 'Krajowy Fundusz Szkoleniowy',
    description:
      'Dofinansowanie dla pracowników. Wniosek o środki z KFS składa pracodawca w urzędzie pracy.',
  },
  {
    icon: savingsIcon,
    title: 'Pożyczka na kształcenie',
    description:
      'Nieoprocentowana pożyczka na naukę, której część może zostać umorzona. Udzielają jej ARR Starachowice i Fundacja Fundusz Współpracy.',
  },
  {
    icon: handshakeIcon,
    title: 'Pracodawca',
    description:
      'Firma może pokryć cały koszt kursu albo jego część. Jeśli prowadzisz działalność, opłatę za kurs wliczysz w koszty firmy.',
  },
]

/** Figma: Section / Funding overview (ciemny gradient, nagłówek, cztery karty Card, przycisk primary-inverse). */
export default function Dofinansowania() {
  return (
    <section
      aria-labelledby="funding-title"
      className="section-gutter bg-brand-gradient relative flex flex-col items-center overflow-hidden py-12 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-64.87px] -left-11.75 size-55.5 rounded-full bg-decoration-primary opacity-20 blur-2xl"
      />
      <div className="section-container relative flex flex-col items-center gap-8">
        <div className="flex max-w-210.5 flex-col items-center gap-4 text-center text-white">
          <Badge variant="ghost" size="sm" color="white">
            Dofinansowanie
          </Badge>
          <h2 id="funding-title" className="text-h2">
            Nie zawsze płacisz z własnej kieszeni
          </h2>
          <p className="max-w-156 text-body-md">
            Szkoła jest w Rejestrze Instytucji Szkoleniowych WUP w Krakowie, co ułatwia uzyskanie
            dofinansowania. Kurs roczny możesz też opłacić w 11 ratach 0%.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {SOURCES.map((source) => (
            <li key={source.title} className="flex">
              <CardInfo {...source} className="w-full" />
            </li>
          ))}
        </ul>

        {/* Adres strony z dofinansowaniami nie jest jeszcze znany, więc `href` to tymczasowo „#”. */}
        <a href="#" className={cn(buttonVariants({ variant: 'inverse' }))}>
          Sprawdź możliwe dofinansowania
        </a>
      </div>
    </section>
  )
}
