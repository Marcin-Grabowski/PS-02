import ProcessSteps from '@/site/sections/offer/ProcessSteps.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Treść pochodzi z Figmy (Section / Enrollment steps). Numer kroku to osobna wartość (`number`), a nie część
// tytułu: karta pokazuje go w ramce i ukrywa przed czytnikiem, bo kolejność niesie lista uporządkowana.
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
 * Figma: Section / Enrollment steps (4 kroki z numerem, układ w ProcessSteps). Padding z Figmy: góra 96 px
 * (padding/section/y), dół 48 px. Na mobile odstępy to py-12; układ tekstów z mobilnej
 * makiety Dofinansowania włącza `mobileStart`.
 * Propsy `title` i `description` są dla podstrony Dofinansowanie (Figma: Section / Funding steps), gdzie
 * kroki są te same, a nagłówek inny. Wartości domyślne to teksty z Rekrutacji.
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
