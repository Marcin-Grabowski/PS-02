import { useEffect } from 'react'
import historyIcon from '@/assets/icons/history.svg'
import locationOn24Icon from '@/assets/icons/location-on-24.svg'
import verifiedIcon from '@/assets/icons/verified.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import AboutHero from '@/site/sections/hero/AboutHero.jsx'
import SocialProof from '@/site/sections/proof/SocialProof.jsx'
import HowLearn from '@/site/sections/content/HowLearn.jsx'
import Awards from '@/site/sections/content/Awards.jsx'

// Adres z okruszków w Figmie („Strona główna › O szkole”).
export const ABOUT_PATH = '/o-szkole'

const BREADCRUMB = [
  { label: 'Strona główna', href: '/strona-glowna' },
  { label: 'O szkole', href: ABOUT_PATH },
]

// Figma: Section / Social proof — Fakty o szkole (inne cztery fakty niż na stronie głównej).
const FACTS = [
  { icon: historyIcon, title: '28 lat', description: 'doświadczenia w nauczaniu grafiki' },
  { icon: workspacePremiumIcon, title: 'Orły Edukacji', description: '7 lat z rzędu, od 2019 roku' },
  { icon: locationOn24Icon, title: 'Kraków i online', description: 'forma zależy od kursu' },
  { icon: verifiedIcon, title: 'RSPO 277460', description: 'wpis do Rejestru Szkół i Placówek' },
]

/**
 * Podstrona O szkole (Figma: Page / O nas). Okruszki, Hero, SocialProof, HowLearn i Awards; kolejne
 * sekcje dochodzą razem z makietami, w kolejności z Figmy: Teachers, Gallery, Reviews, Dokumenty
 * (Funding overview), LongCourses, CtaFinal (bez Contact, którego strona nie ma). Tytuł karty
 * (WCAG 2.4.2 A) ustawia efekt, jak w Rekrutacja.
 */
export default function AboutPage() {
  useEffect(() => {
    document.title = 'O szkole | Publishing School'
  }, [])

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} />
      <AboutHero />
      <SocialProof items={FACTS} />
      <HowLearn />
      <Awards />
    </>
  )
}
