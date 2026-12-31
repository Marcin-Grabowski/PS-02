import heroMedia from '@/assets/images/hero-media.jpg'
import heroMedia800 from '@/assets/images/hero-media-800.avif'
import heroMedia1200 from '@/assets/images/hero-media-1200.avif'
import heroMedia1600 from '@/assets/images/hero-media-1600.avif'
import { HERO_SIZES, avifSrcSet } from '@/lib/avif.js'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'
import { ENROLLMENT_BADGE } from '@/site/enrollment.js'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES, SEKRETARIAT_EMAIL } from '@/lib/contact.js'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'

const HERO_AVIF = avifSrcSet(heroMedia800, heroMedia1200, heroMedia1600, 1600)

export default function Hero() {
  return (
    <section className="section-gutter flex flex-col items-center gap-2 pt-24 pb-12 sm:pb-16 lg:pt-40 lg:pb-24">
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center gap-8 lg:gap-6 lg:py-8">
          <div className="flex w-full flex-col gap-6 lg:pr-20">
            <div className="flex flex-col items-start">
              {/* whitespace-normal: at 320 px the long badge wraps its text instead of pushing the page (WCAG
                  1.4.10). */}
              <Badge variant="ghost" color="neutral" className="whitespace-normal">
                {ENROLLMENT_BADGE}
              </Badge>
            </div>

            {/* No hyphenation: "komputerowej" (36 px) fits in a 280 px column. Non-breaking spaces after "i" and
                "w" keep the conjunction off the end of a line. */}
            {/* Mobile: 36/44, -0.8 px (Figma Semantic=Mobile); from sm the DS h1 token. */}
            <h1 className="text-(length:--text-h1-mobile) leading-(--text-h1-mobile--line-height) font-semibold tracking-(--text-h1-mobile--letter-spacing) text-foreground wrap-break-word sm:text-h1 sm:leading-(--text-h1--line-height) sm:tracking-(--text-h1--letter-spacing)">
              <span className="block">Kursy grafiki komputerowej</span>{' '}
              <span className="block">online i w Krakowie</span>
            </h1>

            <p className="text-body-md text-foreground">
              Kurs roczny prowadzi od podstaw do portfolio w grafice 3D, DTP, web designie albo
              reklamie. Kurs krótki to kilka dni nauki jednego programu, np. Photoshopa albo
              Blendera. Zajęcia na żywo z praktykami z branży, online lub w Krakowie.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-3 sm:gap-2">
            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
              <a href="#long-courses" className={cn(buttonVariants(), 'max-sm:w-full')}>
                Zobacz kursy roczne
              </a>
              <a href="#contact" className={cn(buttonVariants({ variant: 'outline' }), 'max-sm:w-full')}>
                {CTA_LABELS.askCourse}
              </a>
            </div>
            <p className="max-w-148 text-body-md text-foreground">
              Wahasz się między kierunkami?{' '}
              <ContactLink href={`mailto:${SEKRETARIAT_EMAIL}`}>Napisz maila</ContactLink> lub{' '}
              <ContactLink href={PHONES[0].href}>zadzwoń</ContactLink>.
            </p>
          </div>

          <GoogleRating />
        </div>

        <div className="relative aspect-4/3 self-center overflow-hidden lg:aspect-auto lg:min-h-117 lg:self-stretch rounded-3xl">
          <picture className="contents">
            <source type="image/avif" srcSet={HERO_AVIF} sizes={HERO_SIZES} />
            <img
              src={heroMedia}
              alt=""
              width="1920"
              height="1278"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
