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
import { useSeo } from '@/hooks/useSeo.js'
import { PHONES } from '@/lib/contact.js'
import { ABOUT_PATH, CONTACT_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Figma breadcrumbs ("Strona główna › O szkole"); PageBreadcrumb adds "Strona główna".
const BREADCRUMB = [
  { label: 'O szkole', href: ABOUT_PATH },
]

// Figma: Section / Social proof — facts about the school (four different facts than on the home page).
const FACTS = [
  { icon: historyIcon, title: '28 lat', description: 'doświadczenia w nauczaniu grafiki' },
  { icon: workspacePremiumIcon, title: 'Orły Edukacji', description: '7 lat z rzędu, od 2019 roku' },
  { icon: locationOn24Icon, title: 'Kraków i online', description: 'forma zależy od kursu' },
  { icon: verifiedIcon, title: 'RSPO 277460', description: 'wpis do Rejestru Szkół i Placówek' },
]

// Figma: Section / Funding overview — documents (the same section as FundingOptions on the home page, with different
// text and no button). The registry numbers and the document description come from the mockup; the school, not the
// code, confirms they are true.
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
      description: 'Dostajesz certyfikat Publishing School. Wysyłamy go pocztą po kursie.',
    },
  ],
  cta: null,
}

// Figma: Section / CTA final — help choosing a course (the same section as CtaFinal on the home page). Figma gives no
// URL for the "Zapytaj o kurs" button and this page has no form, so it leads to the Kontakt page, like "Kontakt" in
// the footer. "Zadzwoń" with a number is the school's first phone.
const CTA = {
  title: 'Pomożemy wybrać kurs',
  description: 'Sekretariat pomoże wybrać kurs, sprawdzić najbliższy termin i możliwości finansowania.',
  primary: { label: CTA_LABELS.askCourse, href: CONTACT_PATH },
  secondary: { label: CTA_LABELS.call, href: PHONES[0].href },
}

/**
 * The O szkole page (Figma: Page / O nas), all sections in Figma order: breadcrumbs, Hero, SocialProof, HowLearn,
 * Awards, Teachers, Gallery, Reviews (for now the same content and placeholder reviews as on the home page),
 * documents (FundingOptions), AnnualCourses and CtaFinal (without Contact, which the page does not have). The tab
 * title (WCAG 2.4.2 A) is set by useSeo (copy in page-meta.js).
 */
export default function AboutPage() {
  useSeo(ABOUT_PATH)

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} hero />
      <AboutHero />
      <SocialProof items={FACTS} />
      <HowLearn />
      <Awards />
      <Teachers />
      <Gallery />
      <Reviews />
      <FundingOptions {...DOCUMENTS} />
      <AnnualCourses />
      {/* Figma: the footer is below the CTA, so the bottom padding is 96 px (padding/section/y), not 48 as on the
          home page. */}
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
