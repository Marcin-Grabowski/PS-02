import AppLogoGrid from '@/site/sections/hero/AppLogoGrid.jsx'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'

// Copy from Figma (Section / Hero, Type=Centered logos). The lead in the mockup is unfilled "lead" text, so the
// previous one stays. The mockup says "Dyplom z hologramem", while short courses end with a certificate (as the lead
// and the section below say), so it is "Certyfikat". The school, not the code, confirms the register number and
// hologram.
const HEADING = 'Kursy krótkie'
const LEAD = 'Jeden temat, kilka dni nauki z praktykami i certyfikat na koniec. Wybierz kurs i sprawdź najbliższy termin.'

/** Hero of the Kursy krótkie page: content and program tiles. The layout is in CenteredHero. */
export default function CourseListHero({ breadcrumb }) {
  return (
    <CenteredHero
      id="course-list-hero-title"
      breadcrumb={breadcrumb}
      title={HEADING}
      lead={LEAD}
      proof={<AppLogoGrid />}
      fitContent
      certificateLabel="Certyfikat Publishing School"
    />
  )
}
