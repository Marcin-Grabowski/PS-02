import heroMedia from '@/assets/kursroczny/hero-media.jpg'
import { Badge, BadgeDot } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'

// Wzór podstrony kursu rocznego (tymczasowy), wspólny dla wszystkich czterech kursów: na razie zmienia
// się tylko nagłówek (prop `title`), a lead, badge'e, cena i raty są takie same. Treść pochodzi z Figmy;
// dane, które się zmieniają (nabór, cena), są tu na górze pliku. Okruszki ma osobna sekcja PageBreadcrumb.

// Uwaga z audytu UX (R05): badge naboru podaje „do 30 września”, a na dzień audytu (28.11.2026) ten
// termin jest przeszły. Przed publikacją potwierdzić edycję, rok, status naboru i termin startu oraz
// przewidzieć wariant po zamknięciu zapisów.
const ENROLLMENT_BADGE = 'Nabór 2026/2027 · do 30 września'
const GROUP_BADGE = 'Grupy od 10 do 12 osób'

// Spacje niełamliwe, żeby „zł” nie zostawało samo w osobnym wierszu.
const PRICE = '739 zł'
const INSTALMENTS = '11 rat 0% · razem 8 129 zł'

/** Figma: Section / Hero (wariant kursu): treść (badge, nagłówek, lead, cena, przyciski) i zdjęcie. */
export default function CourseHero({ title }) {
  return (
    <section
      aria-labelledby="course-hero-title"
      className="section-gutter flex flex-col items-center pb-12 lg:pb-24"
    >
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Figma: kolumna ma 468 px wysokości; min-h zamiast stałej wysokości, żeby treść się nie ucinała. */}
        <div className="flex flex-col items-start justify-center gap-6 py-8 lg:min-h-117 lg:pr-8">
          <div className="flex w-full flex-col gap-6 lg:pr-20">
            <div className="flex flex-wrap items-start gap-2">
              {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
              <Badge
                variant="default"
                color="important"
                icon={<BadgeDot />}
                className="text-center font-normal whitespace-normal"
              >
                {ENROLLMENT_BADGE}
              </Badge>
              <Badge color="info" className="font-normal">
                {GROUP_BADGE}
              </Badge>
            </div>

            <div className="flex flex-col gap-4 text-foreground">
              <h1 id="course-hero-title" className="text-h1 wrap-break-word">
                {title}
              </h1>
              <p className="text-body-md">
                Nauczysz się projektować interfejsy w Figmie i budować strony w WordPressie, Webflow
                oraz HTML i CSS. Z projektów z zajęć składasz portfolio web designera.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start">
            {/* text-[0px] zeruje „strut” akapitu: wysokość wiersza wynika tylko z rozmiarów span-ów (jak w Hero). */}
            <p className="text-[0px] text-foreground">
              <span className="text-h3 text-brand">{PRICE}</span>
              <span className="text-body-md"> / miesiąc</span>
            </p>
            <p className="text-body-sm text-neutral-500">{INSTALMENTS}</p>
          </div>

          <div className="flex w-full flex-col items-start gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Button>Zapisz się na kurs</Button>
              <Button variant="outline">Zobacz program</Button>
            </div>
            <p className="text-body-md text-foreground">
              Opłatę wnosisz dopiero po przyjęciu, na pierwszych zajęciach.
            </p>
          </div>
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-md lg:aspect-auto">
          <img
            src={heroMedia}
            alt=""
            width="2500"
            height="1875"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
