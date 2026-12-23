import { useSeo } from '@/hooks/useSeo.js'
import Hero from '@/site/sections/hero/Hero.jsx'
import SocialProof from '@/site/sections/proof/SocialProof.jsx'
import LongCourses from '@/site/sections/content/LongCourses.jsx'
import FundingOptions from '@/site/sections/offer/FundingOptions.jsx'
import ShortCourses from '@/site/sections/content/ShortCourses.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import SchoolIntro from '@/site/sections/content/SchoolIntro.jsx'
import Reviews from '@/site/sections/proof/Reviews.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'

/** Home page: section order from Figma. Title and description: page-meta.js (and index.html for bots without JS). */
export default function Home() {
  useSeo('/')
  return (
    <>
      <Hero />
      <SocialProof />
      <LongCourses />
      <FundingOptions id="funding" />
      <ShortCourses />
      <CtaFinal />
      <SchoolIntro />
      <Reviews />
      <Contact showRating />
    </>
  )
}
