import Hero from '@/site/sections/Hero.jsx'
import SocialProof from '@/site/sections/SocialProof.jsx'
import LongCourses from '@/site/sections/LongCourses.jsx'
import Dofinansowania from '@/site/sections/Dofinansowania.jsx'
import ShortCourses from '@/site/sections/ShortCourses.jsx'
import CtaFinal from '@/site/sections/CtaFinal.jsx'
import About from '@/site/sections/About.jsx'
import Reviews from '@/site/sections/Reviews.jsx'
import Contact from '@/site/sections/Contact.jsx'

/** Strona główna: kolejność sekcji z Figmy. Tytuł karty (WCAG 2.4.2 A) to <title> z index.html. */
export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <LongCourses />
      <Dofinansowania />
      <ShortCourses />
      <CtaFinal />
      <About />
      <Reviews />
      <Contact />
    </>
  )
}
