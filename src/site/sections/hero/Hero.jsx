import heroMedia from '@/assets/images/hero-media.jpg'
import heroMedia800 from '@/assets/images/hero-media-800.avif'
import heroMedia1200 from '@/assets/images/hero-media-1200.avif'
import heroMedia1600 from '@/assets/images/hero-media-1600.avif'
import { avifSrcSet } from '@/lib/avif.js'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'
import { ENROLLMENT_BADGE } from '@/site/enrollment.js'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES, SEKRETARIAT_EMAIL } from '@/lib/contact.js'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'

const HERO_AVIF = avifSrcSet(heroMedia800, heroMedia1200, heroMedia1600, 1600)

const LEAD =
  'Kurs roczny prowadzi od podstaw do portfolio w grafice 3D, DTP, web designie albo reklamie. Kurs krótki to kilka dni nauki jednego programu, np. Photoshopa albo Blendera. Zajęcia na żywo z praktykami z branży, online lub w Krakowie.'

const IMAGE = { src: heroMedia, avif: HERO_AVIF, width: '1920', height: '1278' }

/** Home hero: content only, the layout is in SplitHero. */
export default function Hero() {
  return (
    <SplitHero
      id="home-hero-title"
      className="pt-24 pb-12 sm:pb-16 lg:pt-40"
      title={
        <>
          <span className="block">Kursy grafiki komputerowej</span>{' '}
          <span className="block">online i w Krakowie</span>
        </>
      }
      lead={LEAD}
      image={IMAGE}
      badges={
        /* whitespace-normal: at 320 px the long badge wraps its text instead of pushing the page (WCAG 1.4.10). */
        <Badge variant="ghost" color="neutral" className="whitespace-normal">
          {ENROLLMENT_BADGE}
        </Badge>
      }
    >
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
    </SplitHero>
  )
}
