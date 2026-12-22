import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'

const PHONE = PHONES[0]

const IMAGE_SIZE = { width: '1437', height: '958' }

/**
 * Figma: Section / Hero (wariant kursu krótkiego): badge z terminami, nagłówek, lead, cena, przyciski,
 * telefon i zdjęcie; dane kursu (terminy, cena, zdjęcie) pochodzą z short-course-content.js. Układ (kolumna treści i zdjęcie) jest w SplitHero, a okruszki to osobna sekcja PageBreadcrumb. Przyciski prowadzą do
 * kotwic #enrollment-form i #program, których na tej podstronie jeszcze nie ma (tak samo jak w Figmie,
 * gdzie scrollują do sekcji poniżej).
 */
export default function ShortCourseHero({ course }) {
  const { title, lead, dates, deadline, price, images } = course
  return (
    <SplitHero
      contentClassName="lg:min-h-122"
      id="short-course-hero-title"
      title={title}
      lead={lead}
      image={{ src: images.hero, avif: images.heroAvif, ...IMAGE_SIZE }}
      badges={
        <>
          <Badge variant="ghost" color="neutral">
            Zajęcia {dates}
          </Badge>
          <Badge variant="ghost" color="neutral">
            Zgłoszenia i wpłaty do {deadline}
          </Badge>
        </>
      }
    >
      <div className="flex flex-col items-start">
        {/* Mobile: cena 30/36 (Figma 7051:21765); od sm token h2. */}
        <p className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) text-brand sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">{price.total}</p>
        <p className="text-body-md text-neutral-500">{price.unit}, za cały kurs</p>
      </div>

      <div className="flex w-full flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch sm:gap-2">
          <a href="#enrollment-form" className={cn(buttonVariants())}>
            Zapisz się na kurs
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
