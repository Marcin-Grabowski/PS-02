import { Badge } from '@/components/ui/badge.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'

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
    title: 'Poproś o ofertę',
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
 * Figma: Section / Enrollment steps (wariant Section / Cards: basic, 4 kolumny, Card w kodzie to CardInfo
 * z tłem white i numerem). Padding z Figmy: góra 96 px (padding/section/y), dół 48 px. Wersji mobile
 * w Figmie nie ma, więc tam odstępy są jak w innych sekcjach (py-12). Struktura jak w CourseAudience,
 * ale nagłówek ma styl h2 (40/48), bo tak jest w Figmie, a cztery kolumny są od `xl` (jak w FundingOptions),
 * bo na 1024 px karty miałyby tylko 192 px.
 */
export default function KrokiDofinansowanie() {
  return (
    <section
      aria-labelledby="kroki-dofinansowanie-title"
      className="section-gutter flex flex-col items-center pt-12 pb-12 lg:pt-24"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" size="sm" color="important">
            Dofinansowanie
          </Badge>
          {/* hyphens-auto + wrap-break-word: przy 320 px „dofinansowaniem” (40 px) jest szersze niż kolumna, więc wyraz się dzieli (WCAG 1.4.10). */}
          <h2
            id="kroki-dofinansowanie-title"
            className="max-w-210.5 text-h2 text-balance hyphens-auto wrap-break-word"
          >
            Zapis z dofinansowaniem
          </h2>
          <p className="max-w-156 text-body-md">Jeśli za kurs płaci urząd pracy albo pracodawca, zacznij od wniosku.</p>
        </div>

        <ol className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number} className="flex">
              <CardInfo background="white" {...step} className="w-full" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
