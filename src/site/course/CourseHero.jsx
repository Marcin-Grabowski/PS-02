import heroMedia from '@/assets/long-course/hero-media.jpg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'
import { cn } from '@/lib/utils'
import { ENROLLMENT_DEADLINE, ENROLLMENT_SEASON } from '@/site/enrollment.js'

// Krótsza plakietka niż ENROLLMENT_BADGE: hero kursu ma też plakietkę z grupą.
const ENROLLMENT_BADGE = `Nabór ${ENROLLMENT_SEASON} · do ${ENROLLMENT_DEADLINE}`
const GROUP_BADGE = 'Grupy od 10 do 12 osób'

// Spacje niełamliwe, żeby „zł” nie zostawało samo w osobnym wierszu.
const PRICE = '739 zł'
const INSTALMENTS = '11 rat 0% · razem 8 129 zł'

const IMAGE = { src: heroMedia, width: '2500', height: '1875' }
const IMAGE_SIZE = { width: '1486', height: '1120' }

/** Figma: Section / Hero (wariant kursu): treść (badge, nagłówek, lead, cena, przyciski) i zdjęcie. Układ jest w SplitHero. */
export default function CourseHero({ title, lead, image, imageAvif }) {
  return (
    <SplitHero
      contentClassName="lg:min-h-122"
      id="course-hero-title"
      title={title}
      lead={lead}
      image={image ? { src: image, avif: imageAvif, ...IMAGE_SIZE } : IMAGE}
      badges={
        <>
          {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
          <Badge variant="ghost"
            color="neutral"
           
            className="whitespace-normal"
          >
            {ENROLLMENT_BADGE}
          </Badge>
          <Badge variant="ghost" color="neutral">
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
        <div className="flex flex-wrap items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch sm:gap-2">
          {/* Poniżej lg zapis jest w przypiętym pasku (EnrollmentBar), więc tu ukryty, żeby był jeden przycisk. */}
          <a href="#enrollment-form" className={cn(buttonVariants(), 'max-lg:hidden')}>
            Zapisz się na kurs
          </a>
          <a href="#program" className={cn(buttonVariants({ variant: 'outline' }))}>
            Zobacz program
          </a>
        </div>
        <p className="text-body-md text-foreground">
          Opłatę wnosisz dopiero po przyjęciu, na pierwszych zajęciach. Masz pytanie? Zadzwoń:{' '}
          <ContactLink href={PHONES[0].href}>{PHONES[0].label}</ContactLink>.
        </p>
      </div>
    </SplitHero>
  )
}
