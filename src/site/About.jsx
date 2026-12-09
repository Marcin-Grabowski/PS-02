import { useEffect } from 'react'
import businessCenterIcon from '@/assets/icons/business-center.svg'
import historyIcon from '@/assets/icons/history.svg'
import locationOn24Icon from '@/assets/icons/location-on-24.svg'
import schoolIcon from '@/assets/icons/school.svg'
import verifiedIcon from '@/assets/icons/verified.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import AboutHero from '@/site/sections/hero/AboutHero.jsx'
import SocialProof from '@/site/sections/proof/SocialProof.jsx'
import HowLearn from '@/site/sections/content/HowLearn.jsx'
import Awards from '@/site/sections/content/Awards.jsx'
import Teachers from '@/site/sections/content/Teachers.jsx'
import Gallery from '@/site/sections/content/Gallery.jsx'
import Reviews from '@/site/sections/proof/Reviews.jsx'
import FundingOptions from '@/site/sections/offer/FundingOptions.jsx'
import AnnualCourses from '@/site/sections/content/AnnualCourses.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import { PHONES } from '@/lib/contact.js'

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

// Figma: Section / Funding overview — Dokumenty (ta sama sekcja co FundingOptions na stronie głównej,
// z innym tekstem i bez przycisku). Numery wpisów i opis dokumentów są z makiety; ich prawdziwość
// potwierdza szkoła, nie kod.
const DOCUMENTS = {
  badge: 'Dokumenty',
  title: 'Dokumenty i uprawnienia',
  description:
    'Szkoła działa na podstawie wpisów do rejestrów oświatowych. Sprawdź, jaki dokument dostajesz po kursie.',
  items: [
    {
      icon: verifiedIcon,
      title: 'Wpis do RSPO',
      description: 'Szkoła jest w Rejestrze Szkół i Placówek Oświatowych pod numerem 277460.',
    },
    {
      icon: businessCenterIcon,
      title: 'Instytucja szkoleniowa',
      description: 'Wpis do Rejestru Instytucji Szkoleniowych WUP w Krakowie, nr 2.12/00188/2021.',
    },
    {
      icon: schoolIcon,
      title: 'Po kursie rocznym',
      description: 'Dostajesz dwujęzyczny dyplom z hologramem i zaświadczenie MEN.',
    },
    {
      icon: workspacePremiumIcon,
      title: 'Po kursie krótkim',
      description: 'Dostajesz certyfikat z hologramem szkoły. Wysyłamy go pocztą po kursie.',
    },
  ],
  cta: null,
}

// Figma: Section / CTA final — Pomoc w wyborze kursu (ta sama sekcja co CtaFinal na stronie głównej).
// Figma nie podaje adresu przycisku „Zadaj pytanie”, a ta strona nie ma formularza, więc prowadzi do
// formularza na stronie głównej, jak „Kontakt” w stopce. „Zadzwoń” to pierwszy telefon szkoły (jak w makiecie).
const CTA = {
  title: 'Pomożemy wybrać kurs',
  description: 'Sekretariat pomoże wybrać kurs, sprawdzić najbliższy termin i możliwości finansowania.',
  primary: { label: 'Zadaj pytanie', href: '/#kontakt' },
  secondary: { label: 'Zadzwoń', href: PHONES[0].href },
}

/**
 * Podstrona O szkole (Figma: Page / O nas), wszystkie sekcje w kolejności z Figmy: okruszki, Hero,
 * SocialProof, HowLearn, Awards, Teachers, Gallery, Reviews (na razie ta sama treść i opinie zastępcze
 * co na stronie głównej), Dokumenty (FundingOptions), AnnualCourses i CtaFinal (bez Contact, którego
 * strona nie ma). Tytuł karty (WCAG 2.4.2 A) ustawia efekt, jak w Rekrutacja.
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
      <Teachers />
      <Gallery />
      <Reviews />
      <FundingOptions {...DOCUMENTS} />
      <AnnualCourses />
      {/* Figma: pod CTA jest stopka, więc padding dolny to 96 px (padding/section/y), a nie 48 jak na stronie głównej. */}
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
