import heroMedia from '@/assets/images/hero-media.jpg'
import googleLogo from '@/assets/images/google-logo.svg'
import { Badge, BadgeDot } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'
import { ENROLLMENT_BADGE, ENROLLMENT_START_YEAR } from '@/site/enrollment.js'
import { GOOGLE_RATING, formatRating, formatReviewCount } from '@/lib/google-rating.js'

/** Logo Google (90×24, logo wystaje poza ramkę jak w Figmie) i ocena z liczbą opinii. */
function HeroRating() {
  const { rating, reviewCount } = GOOGLE_RATING
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-6 w-22.5 shrink-0">
        <img
          src={googleLogo}
          alt="Google"
          width="90.1073"
          height="27.8075"
          className="absolute top-[-0.17px] left-[-0.1px] block h-[27.8075px] w-[90.1073px] max-w-none"
        />
      </div>
      {/* text-[0px] zeruje „strut” akapitu: wysokość wierszy wynika tylko z rozmiarów span-ów. */}
      <p className="w-26 text-[0px]">
        <span className="text-body-sm text-foreground">{formatRating(rating)} </span>
        <span role="img" aria-label={`${rating} na 5 gwiazdek`} className="text-sm font-normal text-rating">
          ★★★★★
        </span>
        <br />
        <span className="text-[8px] leading-3 font-normal text-foreground">({formatReviewCount(reviewCount)})</span>
      </p>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="section-gutter flex flex-col items-center gap-2 pt-24 pb-16 lg:pt-40 lg:pb-24">
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center gap-6 py-8">
          <div className="flex w-full flex-col gap-6">
            <div className="flex flex-wrap items-start gap-2">
              {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
              <Badge color="important" icon={<BadgeDot />} className="text-center whitespace-normal">
                {ENROLLMENT_BADGE}
              </Badge>
              <Badge color="info" className="font-normal">
                Start: koniec września {ENROLLMENT_START_YEAR}
              </Badge>
            </div>

            {/* hyphens-auto: przy 320 px „komputerowej” (48 px) jest szersze niż kolumna, więc wyraz się dzieli (WCAG 1.4.10). */}
            <h1 className="text-h1 text-foreground hyphens-auto wrap-break-word">
              <span className="block">Kursy grafiki komputerowej</span>
              <span className="block">online i w Krakowie</span>
            </h1>

            <p className="text-body-md text-foreground">
              Kurs roczny przygotowuje do pracy w grafice 3D, DTP, web designie albo reklamie. Kurs
              krótki to kilka dni nauki jednego programu, np. Photoshopa albo Blendera. Zajęcia są
              w weekendy, na żywo, z praktykami z branży.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <a href="#long-courses" className={cn(buttonVariants())}>
                Zobacz kursy roczne
              </a>
              <a href="#short-courses" className={cn(buttonVariants({ variant: 'outline' }))}>
                Przeglądaj kursy krótkie
              </a>
            </div>
            <p className="max-w-148 text-body-md text-foreground">
              „Wahasz się między kierunkami napisz maila lub zadzwoń&quot;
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
