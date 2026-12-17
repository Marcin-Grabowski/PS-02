import heroMedia from '@/assets/images/hero-media.jpg'
import googleLogo from '@/assets/images/google-logo.svg'
import { Badge, BadgeDot } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'
import { ENROLLMENT_BADGE } from '@/site/enrollment.js'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES, SEKRETARIAT_EMAIL } from '@/lib/contact.js'
import { GOOGLE_RATING, formatRating, formatReviewCount } from '@/lib/google-rating.js'

/**
 * Logo Google (90×24, logo wystaje poza ramkę jak w Figmie) i ocena z liczbą opinii w pigułce
 * (Figma 9202:120125). Nie ma akcji w prototypie, więc to zwykły blok, nie przycisk.
 */
function HeroRating() {
  const { rating, reviewCount } = GOOGLE_RATING
  const ratingLabel = formatRating(rating)
  return (
    // min-h i flex-wrap: przy 320 px ocena schodzi pod logo zamiast wypychać stronę.
    <div className="flex min-h-12 flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-3xl border border-rating px-5 py-2">
      <div className="relative h-6 w-22.5 shrink-0">
        <img
          src={googleLogo}
          alt="Google"
          width="90.1073"
          height="27.8075"
          className="absolute top-[-0.17px] left-[-0.1px] block h-[27.8075px] w-[90.1073px] max-w-none"
        />
      </div>
      <p className="flex items-center gap-1 whitespace-nowrap text-foreground">
        <span className="text-body-md font-medium">{ratingLabel}</span>
        <span role="img" aria-label={`Ocena ${ratingLabel} na 5`} className="text-body-md text-rating">
          ★★★★★
        </span>
        <span className="text-xs font-medium">({formatReviewCount(reviewCount)})</span>
      </p>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="section-gutter flex flex-col items-center gap-2 pt-28 pb-12 sm:pt-24 sm:pb-16 lg:pt-40 lg:pb-24">
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center gap-8 lg:gap-6 lg:py-8">
          <div className="flex w-full flex-col gap-6">
            <div className="flex flex-col items-start">
              {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
              <Badge variant="default" color="info" icon={<BadgeDot />} className="w-full text-center font-normal whitespace-normal sm:w-auto">
                {ENROLLMENT_BADGE}
              </Badge>
            </div>

            {/* Bez dzielenia wyrazów: „komputerowej” (36 px) mieści się w kolumnie 280 px. Twarde spacje po „i” i „w” nie zostawiają spójnika na końcu wiersza. */}
            {/* Mobile: 36/44, -0.8 px (Figma Semantic=Mobile); od sm token h1 z DS. */}
            <h1 className="text-[36px] leading-11 font-semibold tracking-[-0.8px] text-foreground wrap-break-word sm:text-h1 sm:leading-(--text-h1--line-height) sm:tracking-(--text-h1--letter-spacing)">
              <span className="block">Kursy grafiki komputerowej</span>
              <span className="block">online i w Krakowie</span>
            </h1>

            <p className="text-body-md text-foreground">
              Kurs roczny przygotowuje do pracy w grafice 3D, DTP, web designie albo reklamie. Kurs
              krótki to kilka dni nauki jednego programu, np. Photoshopa albo Blendera. Zajęcia są
              w weekendy, na żywo, z praktykami z branży.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-3 sm:gap-2">
            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
              <a href="#contact" className={cn(buttonVariants(), 'max-sm:w-full')}>
                Umów wizytę w sprawie nauki
              </a>
              <a href="#long-courses" className={cn(buttonVariants({ variant: 'outline' }), 'max-sm:w-full')}>
                Sprawdź kursy roczne
              </a>
            </div>
            <p className="max-w-148 text-body-md text-foreground">
              Wahasz się między kierunkami?{' '}
              <ContactLink href={`mailto:${SEKRETARIAT_EMAIL}`}>Napisz maila</ContactLink> lub{' '}
              <ContactLink href={PHONES[0].href}>zadzwoń</ContactLink>.
            </p>
          </div>

          <HeroRating />
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-3xl lg:aspect-auto">
          <img
            src={heroMedia}
            alt=""
            width="1920"
            height="1278"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
