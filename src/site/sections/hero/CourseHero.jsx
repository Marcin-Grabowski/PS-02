import heroMedia from '@/assets/kursroczny/hero-media.jpg'
import { Badge, BadgeDot } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'
import { cn } from '@/lib/utils'

// Uwaga z audytu UX (R05): badge naboru podaje „do 30 września”, a na dzień audytu (28.11.2026) ten
// termin jest przeszły. Przed publikacją potwierdzić edycję, rok, status naboru i termin startu oraz
// przewidzieć wariant po zamknięciu zapisów.
const ENROLLMENT_BADGE = 'Nabór 2026/2027 · do 30 września'
const GROUP_BADGE = 'Grupy od 10 do 12 osób'

// Spacje niełamliwe, żeby „zł” nie zostawało samo w osobnym wierszu.
const PRICE = '739 zł'
const INSTALMENTS = '11 rat 0% · razem 8 129 zł'

const IMAGE = { src: heroMedia, width: '2500', height: '1875' }

/** Figma: Section / Hero (wariant kursu): treść (badge, nagłówek, lead, cena, przyciski) i zdjęcie. Układ jest w SplitHero. */
export default function CourseHero({ title, lead }) {
  return (
    <SplitHero
      id="course-hero-title"
      title={title}
      lead={lead}
      image={IMAGE}
      badges={
        <>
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
        </>
      }
    >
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
          <a href="#formularz" className={cn(buttonVariants())}>
            Zapisz się na kurs
          </a>
          <a href="#program" className={cn(buttonVariants({ variant: 'outline' }))}>
            Zobacz program
          </a>
        </div>
        <p className="text-body-md text-foreground">
          Opłatę wnosisz dopiero po przyjęciu, na pierwszych zajęciach.
        </p>
      </div>
    </SplitHero>
  )
}
