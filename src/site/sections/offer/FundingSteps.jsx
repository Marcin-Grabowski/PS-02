import ProcessSteps from '@/site/sections/offer/ProcessSteps.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Copy from Figma (Section / Enrollment steps). The step number is a separate value (`number`), not part of the title:
// the card shows it in a box and hides it from screen readers, because the ordered list carries the order.
const STEPS = [
  {
    number: 1,
    title: 'Sprawdź swoją ścieżkę',
    description: 'Urząd pracy, KFS, pożyczka na kształcenie albo pracodawca. To zależy od Twojej sytuacji zawodowej.',
  },
  {
    number: 2,
    title: CTA_LABELS.askOfficeOffer,
    description: 'Sekretariat przygotuje ofertę szkoleniową z programem, terminem i ceną kursu.',
  },
  {
    number: 3,
    title: 'Złóż wniosek',
    description: 'Wniosek składasz Ty albo pracodawca w instytucji, która przyznaje środki.',
  },
  {
    number: 4,
    title: 'Zapisz się na kurs',
    description: 'Po decyzji o dofinansowaniu potwierdzasz miejsce w grupie.',
  },
]

/**
 * Figma: Section / Enrollment steps (4 numbered steps, layout in ProcessSteps). Padding from Figma: 96 px top
 * (padding/section/y), 48 px bottom. On mobile the spacing is py-12; `mobileStart` turns on the text layout from
 * the mobile Dofinansowanie mockup.
 * The `title` and `description` props are for the Dofinansowanie page (Figma: Section / Funding steps), where the
 * steps are the same and the heading differs. The defaults are the Rekrutacja copy.
 */
export default function FundingSteps({
  title = 'Zapis z dofinansowaniem',
  description = 'Jeśli za kurs płaci urząd pracy albo pracodawca, zacznij od wniosku.',
  mobileStart,
}) {
  return (
    <ProcessSteps
      badge="Dofinansowanie"
      title={title}
      description={description}
      steps={STEPS}
      mobileStart={mobileStart}
      className="lg:pt-24"
    />
  )
}
