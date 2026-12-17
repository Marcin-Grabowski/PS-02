import heroMedia from '@/assets/short-course/hero-media.jpg'
import { Badge, BadgeDot } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'

// Terminy i cena są tymczasowe, dopóki kursy krótkie nie mają własnych danych (jak badge w CourseHero).
// Spacja niełamliwa, żeby „zł” nie zostawało samo w osobnym wierszu.
const DATES_BADGE = 'Zajęcia 15, 16 i 17 stycznia'
const DEADLINE_BADGE = 'Zgłoszenia i wpłaty do 7.07.2026'
const PRICE = '880 zł'
const PRICE_NOTE = 'brutto, za cały kurs'

const PHONE = PHONES[0]

const IMAGE = { src: heroMedia, width: '1437', height: '958' }

/**
 * Figma: Section / Hero (wariant kursu krótkiego): badge z terminami, nagłówek, lead, cena, przyciski,
 * telefon i zdjęcie. Układ (kolumna treści i zdjęcie) jest w SplitHero, a okruszki to osobna sekcja PageBreadcrumb. Przyciski prowadzą do
 * kotwic #enrollment-form i #program, których na tej podstronie jeszcze nie ma (tak samo jak w Figmie,
 * gdzie scrollują do sekcji poniżej).
 */
export default function ShortCourseHero({ title, lead }) {
  return (
    <SplitHero
      id="short-course-hero-title"
      title={title}
      lead={lead}
      image={IMAGE}
      badges={
        <>
          <Badge variant="default" color="important" icon={<BadgeDot />} className="font-normal">
            {DATES_BADGE}
          </Badge>
          <Badge color="info" className="font-normal">
            {DEADLINE_BADGE}
          </Badge>
        </>
      }
    >
      <div className="flex flex-col items-start">
        {/* Mobile: cena 30/36 (Figma 7051:21765); od sm token h2. */}
        <p className="text-[30px] leading-9 font-semibold tracking-[-0.6px] text-brand sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">{PRICE}</p>
        <p className="text-body-md text-neutral-500">{PRICE_NOTE}</p>
      </div>

      <div className="flex w-full flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch sm:gap-2">
          <a href="#enrollment-form" className={cn(buttonVariants())}>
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
    </SplitHero>
  )
}
