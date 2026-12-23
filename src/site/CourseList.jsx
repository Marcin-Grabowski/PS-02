// Image source: unsplash:58c1dnakdRQ (media/workspace-tablet-drawing in Figma).
// Image source: pixabay-2587219 (media/ui-website-gallery in Figma).
import websiteGalleryMonitor from '@/assets/short-courses/website-gallery-monitor.jpg'
import workspaceTabletDrawing from '@/assets/short-courses/workspace-tablet-drawing.png'
import CourseListHero from '@/site/sections/hero/CourseListHero.jsx'
import CourseListSection from '@/site/sections/content/CourseListSection.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import CtaBanner from '@/site/sections/contact/CtaBanner.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { ABOUT_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'
import { SHORT_COURSES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Figma breadcrumbs ("Strona główna › Kursy krótkie"); PageBreadcrumb adds "Strona główna".
const BREADCRUMB = [
  { label: 'Kursy krótkie', href: SHORT_COURSES_PATH },
]

// Figma: Section / Media split (media=left, content=list), the same section as SchoolIntro on the home page, with its
// own image and bullet points. The "Default" badge in the mockup is unfilled placeholder text, so it reads "Publishing
// School" as on the home page. "Zobacz, jak uczymy" leads to the O szkole page.
const INTRO = {
  image: workspaceTabletDrawing,
  badge: 'Publishing School',
  title: 'Uczymy praktycznie, od pierwszych zajęć',
  description:
    'Od 1998 roku przygotowujemy do pracy w zawodach graficznych. Nie prowadzimy wykładów: na każdych zajęciach pracujesz w programie nad konkretnym projektem.',
  items: [
    'Uczą doświadczeni praktycy: graficy, programiści, poligrafowie i projektanci.',
    'Online pracujesz na własnym komputerze, w Krakowie na komputerach Mac.',
    'Po kursie dostajesz certyfikat Publishing School.',
  ],
  cta: { label: CTA_LABELS.viewTeaching, href: ABOUT_PATH },
}

// Figma: Section / Media split (media=right, content=list-2col, no button). The "Default" badge is placeholder text,
// so it reads "Kursy roczne" like above the annual courses on the home page. Copy from the mockup.
const ANNUAL = {
  image: websiteGalleryMonitor,
  mediaSide: 'right',
  badge: 'Kursy roczne',
  title: 'Chcesz rozwijać się przez cały rok?',
  description:
    `Trwa nabór na kursy roczne ${ENROLLMENT_SEASON}. To 200 godzin nauki od podstaw do portfolio, w weekendy, online albo w Krakowie.`,
  items: ['Grafika 3D', 'Web Designer UI/UX', 'Grafika DTP', 'Graphic Designer', '200 godzin od podstaw', 'Dyplom PL/EN'],
  itemsColumns: 2,
}

// Modelled on CtaFinal from the home page (the Figma node with this section was broken, so the title and description
// are written here for the short course list; button labels from the mockup). The description repeats the offer from
// the Rekrutacja FAQ (waiting list, office). "Zapytaj o termin" scrolls to the Contact form at the end of this page,
// and this page has no annual courses, so the second button leads to the home page.
const CTA = {
  title: 'Nie ma terminu, który Ci pasuje?',
  description:
    'Zapisz się na listę rezerwową albo napisz do sekretariatu. Damy znać, gdy pojawi się nowy termin. Dla grup i firm ustalamy go indywidualnie.',
  primary: { label: CTA_LABELS.askTerm, href: '#contact' },
  secondary: { label: CTA_LABELS.viewAnnual, href: '/#long-courses' },
}

/**
 * The short course list page (Figma: Section / Hero): breadcrumbs, Hero, the course list with filters, CtaFinal,
 * MediaSplit, a second MediaSplit about the annual courses (image on the right, list in 2 columns), CtaBanner
 * (company offer, default copy) and Contact with a form (with `?kurs=<slug>` the heading and message refer to the
 * course). The tab title (WCAG 2.4.2 A) is set by useSeo (copy in page-meta.js).
 */
export default function CourseList() {
  useSeo(SHORT_COURSES_PATH)

  // A course card without its own page leads here with `?kurs=<slug>#contact`: the form gets the course name in the
  // heading and in the message. An unknown slug is ignored.
  const inquiry = SHORT_COURSES.find(({ slug }) => slug === new URLSearchParams(window.location.search).get('kurs'))

  return (
    <>
      <CourseListHero breadcrumb={BREADCRUMB} />
      <CourseListSection />
      {/* Figma: 48 px top and 96 px bottom padding (padding/section/y) on the MediaSplit below; its default py-12
          gives only 48 at the bottom. */}
      <CtaFinal {...CTA} />
      <MediaSplit {...INTRO} className="lg:pb-24" />
      {/* Figma: 96 px top padding (padding/section/y) and 48 px bottom (the default py-12). */}
      <MediaSplit {...ANNUAL} className="lg:pt-24" />
      <CtaBanner />
      {/* Global Contact section (Figma: type=general, with the Google rating under the lead), last before the
          footer. */}
      <Contact
        showRating
        title={inquiry && `Zapytaj o kurs: ${inquiry.title}`}
        initialMessage={inquiry && `Dzień dobry, proszę o informację o najbliższym terminie kursu ${inquiry.title}.`}
      />
    </>
  )
}
