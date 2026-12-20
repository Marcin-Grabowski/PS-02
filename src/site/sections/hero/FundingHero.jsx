import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'

// Nagłówek, zdanie o placówce i rejestry są z Figmy. W miejscu leadu makieta ma niewypełniony tekst „lead”,
// więc jest zdanie z copy-decku (PS-redesign, docs/strategy/copy-deck.md, „Dofinansowanie”, Meta): nagłówek nie
// nazywa źródeł pieniędzy, a lead nazywa te, których szuka czytelnik i wyszukiwarka.
const LEAD =
  'Kurs grafiki może opłacić urząd pracy, pracodawca z KFS, sponsor albo nieoprocentowana pożyczka. Sprawdź swoją ścieżkę i to, co przygotuje szkoła.'

// Figma łamie nagłówek na dwa wiersze, a bez <br> cały zmieściłby się w jednym. Spacja przed <br> rozdziela
// wyrazy dla czytnika ekranu.
const HEADING = (
  <>
    Dofinansowanie <br />
    kursów grafiki
  </>
)

/** Hero strony Dofinansowanie: treść i odstęp nad plakietką. Układ jest w CenteredHero. */
export default function FundingHero({ breadcrumb }) {
  return (
    <CenteredHero
      id="funding-hero-title"
      breadcrumb={breadcrumb}
      title={HEADING}
      lead={LEAD}
      proof={
        <p className="text-center text-body-md text-muted-foreground max-sm:text-left">
          Placówka kształcenia ustawicznego w rejestrach państwowych
        </p>
      }
      certificateLabel="Dyplom lub certyfikat Publishing School"
      // Figma: w tym hero plakietka nie ma dodatkowych 24 px nad sobą.
      contentClassName="lg:pt-0"
    />
  )
}
