import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'

// The heading, the sentence about the institution and the registers are from Figma. Where the lead goes, the mockup
// has unfilled "lead" text, so it is a sentence from the copy deck (PS-redesign, docs/strategy/copy-deck.md,
// "Dofinansowanie", Meta): the heading does not name the sources of money, and the lead names the ones readers and
// search engines look for.
const LEAD =
  'Kurs grafiki może opłacić urząd pracy, pracodawca z KFS, sponsor albo nieoprocentowana pożyczka. Sprawdź swoją ścieżkę i to, co przygotuje szkoła.'

// Figma breaks the heading into two lines, and without <br> it would all fit on one. The space before <br> separates
// the words for screen readers.
const HEADING = (
  <>
    Dofinansowanie <br />
    kursów grafiki
  </>
)

/** Hero of the Dofinansowanie page: content and spacing above the badge. The layout is in CenteredHero. */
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
    />
  )
}
