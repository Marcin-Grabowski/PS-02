import heroMedia from '@/assets/kurs-krotki/hero-media.jpg'
import { Badge, BadgeDot } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'

// Terminy i cena są tymczasowe, dopóki kursy krótkie nie mają własnych danych (jak badge w CourseHero).
// Spacja niełamliwa, żeby „zł” nie zostawało samo w osobnym wierszu.
const DATES_BADGE = 'Zajęcia 15, 16 i 17 stycznia'
const DEADLINE_BADGE = 'Zgłoszenia i wpłaty do 7.07.2026'
const PRICE = '880 zł'
const PRICE_NOTE = 'brutto, za cały kurs'

const PHONE = PHONES[0]

/**
 * Figma: Section / Hero (wariant kursu krótkiego): badge z terminami, nagłówek, lead, cena, przyciski,
 * telefon i zdjęcie. Okruszki ma osobna sekcja PageBreadcrumb (jej odstępy zastępują górny padding),
 * dlatego sekcja nie ma pt. Kolumna treści ma w Figmie 468 px wysokości; min-h zamiast stałej wysokości,
 * żeby treść się nie ucinała. Przyciski prowadzą do kotwic #formularz i #program, których na tej
 * podstronie jeszcze nie ma (tak samo jak w Figmie, gdzie scrollują do sekcji poniżej).
 */
export default function ShortCourseHero({ title, lead }) {
  return (
    <section
      aria-labelledby="short-course-hero-title"
      className="section-gutter flex flex-col items-center pb-12 lg:pb-24"
    >
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center gap-6 py-8 lg:min-h-117 lg:pr-8">
          <div className="flex w-full flex-col gap-6 lg:pr-20">
            <div className="flex flex-wrap items-start gap-2">
              <Badge variant="default" color="important" icon={<BadgeDot />} className="font-normal">
                {DATES_BADGE}
              </Badge>
              <Badge color="info" className="font-normal">
                {DEADLINE_BADGE}
              </Badge>
            </div>

            <div className="flex flex-col gap-4 text-foreground">
              <h1 id="short-course-hero-title" className="text-h1 wrap-break-word">
                {title}
              </h1>
              <p className="text-body-md">{lead}</p>
            </div>
          </div>

          <div className="flex flex-col items-start">
            <p className="text-h2 text-brand">{PRICE}</p>
            <p className="text-body-md text-neutral-500">{PRICE_NOTE}</p>
          </div>

          <div className="flex w-full flex-col items-start gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <a href="#formularz" className={cn(buttonVariants())}>
                Zapisz się
              </a>
              <a href="#program" className={cn(buttonVariants({ variant: 'outline' }))}>
                Zobacz program
              </a>
            </div>
            <p className="text-body-md text-foreground">
              Masz pytanie przed zapisem? Zadzwoń: <ContactLink href={PHONE.href}>{PHONE.label}</ContactLink>.
            </p>
          </div>
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-md lg:aspect-auto">
          <img
            src={heroMedia}
            alt=""
            width="1437"
            height="958"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
