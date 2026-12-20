import { Dialog } from '@base-ui/react/dialog'
import { cookieDialog } from '@/components/cookie/cookie-dialog.js'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Logo } from '@/components/ui/logo.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { cn } from '@/lib/utils'
import { PHONES, SEKRETARIAT_EMAIL } from '@/lib/contact.js'
import { linkProps } from '@/lib/link-props.js'
import { getLongCourse } from '@/site/long-courses.js'
import {
  ABOUT_PATH,
  ADMISSIONS_PATH,
  FUNDING_PATH,
  FOR_COMPANIES_PATH,
  FACULTY_PATH,
  GRADUATE_WORK_PATH,
  BLOG_PATH,
  PRIVACY_PATH,
  COMPLAINTS_PATH,
  CONTACT_PATH,
  SHORT_COURSES_PATH,
  longCoursePath,
} from '@/site/routes.js'
import arrowRightAltIcon from '@/assets/icons/arrow-right-alt.svg'
import callIcon from '@/assets/icons/call.svg'
import mailIcon from '@/assets/icons/mail.svg'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import facebookIcon from '@/assets/images/facebook.svg'
import linkedinGlyph from '@/assets/images/linkedin-glyph.svg'

// Strony i profile, których jeszcze nie ma, nie mają `href`: link jest wyłączony (linkProps).
// Kolejność kursów w stopce różni się od kolejności kart (Web Designer przed Grafiką DTP), jak w Figmie.
const FOOTER_COURSE_SLUGS = ['grafika-3d', 'web-designer-ui-ux', 'grafika-dtp', 'graphic-designer']

const NAV_GROUPS = [
  {
    id: 'footer-courses',
    title: 'Kursy',
    links: [
      ...FOOTER_COURSE_SLUGS.map((slug) => ({ label: getLongCourse(slug).title, href: longCoursePath(slug) })),
      { label: 'Wszystkie kursy krótkie', href: SHORT_COURSES_PATH },
    ],
  },
  {
    id: 'footer-enrollment',
    title: 'Rekrutacja',
    links: [
      { label: 'Jak się zapisać', href: ADMISSIONS_PATH },
      { label: 'Dofinansowanie', href: FUNDING_PATH },
      { label: 'Dla firm', href: FOR_COMPANIES_PATH },
    ],
  },
  {
    id: 'footer-school',
    title: 'Publishing School',
    links: [
      { label: 'O nas', href: ABOUT_PATH },
      { label: 'Kadra', href: FACULTY_PATH },
      { label: 'Prace absolwentów', href: GRADUATE_WORK_PATH },
      { label: 'Blog', href: BLOG_PATH },
      { label: 'Kontakt', href: CONTACT_PATH },
    ],
  },
]

const SOCIAL_LINK_CLASS =
  'flex size-8 shrink-0 items-center justify-center rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 max-lg:inline-flex max-lg:min-h-11 max-lg:items-center max-lg:min-w-11'

// Linki prawne (caption): linia pod tekstem po najechaniu.
const TEXT_LINK_CLASS =
  'rounded-sm underline-offset-4 outline-none hover:underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:text-disabled max-lg:inline-flex max-lg:min-h-11 max-lg:items-center'

// Figma: Link variant=tertiary (kolor tekstu, na hover i active kolor link-hover z linią pod tekstem).
const FOOTER_LINK_CLASS = cn(buttonVariants({ variant: 'tertiary', size: 'link' }), 'justify-start max-lg:inline-flex max-lg:min-h-11 max-lg:items-center')

// Profil na LinkedIn po identyfikatorze organizacji (z wyszukiwania), bez parametrów śledzących.
const LINKEDIN_URL = 'https://www.linkedin.com/company/9482298'
const FACEBOOK_URL = 'https://www.facebook.com/publishingschoolpl'
const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }

/** LinkedIn i Facebook (Figma: soclal icon). Na desktopie stoją pod opisem szkoły, na mobile w siatce nawigacji. */
function SocialLinks({ className }) {
  return (
    <ul aria-label="Media społecznościowe" className={cn('flex items-start gap-4', className)}>
      <li>
        <a href={LINKEDIN_URL} {...EXTERNAL} aria-label="Publishing School na LinkedIn (nowa karta)" className={SOCIAL_LINK_CLASS}>
          <span className="flex size-8 items-center justify-center rounded-lg bg-icon-brand">
            <img src={linkedinGlyph} alt="" className="block h-5 w-[20.054px] max-w-none" />
          </span>
        </a>
      </li>
      <li>
        <a href={FACEBOOK_URL} {...EXTERNAL} aria-label="Publishing School na Facebooku (nowa karta)" className={SOCIAL_LINK_CLASS}>
          <img src={facebookIcon} alt="" className="block size-8 max-w-none" />
        </a>
      </li>
    </ul>
  )
}

/**
 * Kolumna linków (Figma: Column / *). Linki to Link variant=tertiary: na mobile body/sm bez strzałki,
 * na desktopie body/md z szewronem, który na hover i active zmienia się w strzałkę (jak w Figmie).
 */
function NavGroup({ id, title, links, className }) {
  return (
    <div className={cn('flex shrink-0 flex-col gap-1 lg:gap-2', className)}>
      <p id={id} className="text-body-sm font-semibold lg:text-body-md">
        {title}
      </p>
      <ul aria-labelledby={id}>
        {links.map(({ label, href }) => (
          <li key={label} className="flex">
            <a {...linkProps(href)} className={cn(FOOTER_LINK_CLASS, 'text-sm lg:text-base')}>
              {label}
              <span className="hidden lg:inline-flex">
                <Icon src={chevronRightIcon} className="group-hover/button:hidden group-active/button:hidden" />
                <Icon
                  src={arrowRightAltIcon}
                  className="hidden group-hover/button:inline-block group-active/button:inline-block"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Figma (9256:22647): w kolumnie Kontakt najpierw telefon stacjonarny, potem komórkowy.
const DESKTOP_PHONES = [PHONES[1], PHONES[0]]

/**
 * Figma: Column / Kontakt (tylko desktop): e-mail i telefony z ikonami po lewej, pod nimi LinkedIn i Facebook.
 * Mobile ma kontakt i adres w bloku pod opisem szkoły.
 */
function ContactColumn() {
  const links = [
    { label: SEKRETARIAT_EMAIL, href: `mailto:${SEKRETARIAT_EMAIL}`, icon: mailIcon },
    ...DESKTOP_PHONES.map(({ label, href }) => ({ label, href, icon: callIcon })),
  ]
  return (
    <div className="flex shrink-0 flex-col gap-4 max-lg:hidden">
      <div className="flex flex-col gap-2">
        <p id="footer-contact-column" className="text-body-md font-semibold">
          Kontakt
        </p>
        <ul aria-labelledby="footer-contact-column">
          {links.map(({ label, href, icon }) => (
            <li key={href} className="flex">
              <a href={href} className={FOOTER_LINK_CLASS}>
                <Icon src={icon} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <SocialLinks />
    </div>
  )
}

/**
 * Figma: Section / Footer (breakpoint=desktop 1440 i mobile 360, jedyny stan expanded).
 * Od `lg` układ desktop z nowej makiety 9256:22647 (opis szkoły, trzy kolumny linków i kolumna Kontakt obok, separator
 * i notka prawna w jednym wierszu; między `lg` a `xl` kolumny linków stoją pod opisem szkoły),
 * poniżej układ mobile (te same bloki jeden pod drugim: opis, ikony, kontakt z adresem, trzy kolumny linków, notka prawna).
 * Desktop ma u góry linię 1 px w kolorze color/border/default na całą szerokość (mobile jej nie ma).
 * Stopka nie ma własnego tła: tło jest globalne.
 */
export default function Footer() {
  return (
    <footer className="section-gutter flex flex-col items-center border-border pt-8 lg:border-t lg:pt-16">
      <div className="section-container flex flex-col gap-6">
        <div className="flex flex-col gap-6 lg:gap-8 xl:flex-row xl:justify-between">
          <div className="flex min-w-0 flex-col lg:max-w-102.75 xl:flex-1">
            <div className="flex w-full flex-col gap-4 lg:gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-start justify-center lg:w-fit">
                  <Logo className="h-12 w-40 lg:h-16 lg:w-[214.4px]" />
                  {/* Mobile (Figma 7037:123499): podpis do lewej, caption/medium; od lg jak desktop. */}
                  <p className="w-full text-xs font-medium lg:text-center lg:text-base lg:font-semibold">Szkoła grafiki komputerowej</p>
                </div>
                <p className="text-body-md">
                  Od 1998 roku uczymy praktycznie grafiki komputerowej, na kursach rocznych i krótkich, online i w Krakowie.
                </p>
              </div>

              {/* Mobile: ikony stoją w siatce nawigacji (obok „Publishing School”), a na desktopie w kolumnie Kontakt. */}

              {/* Mobile: blok „Kontakt:” (podpis, e-mail, telefony), pod nim adres szkoły w body/sm. Telefon i e-mail jako linki.
                  Desktop ma kontakt w osobnej kolumnie (ContactColumn), bez adresu (Figma 9256:22647). */}
              <div className="flex flex-col gap-4 lg:hidden">
                <div>
                  <p id="footer-contact" className="flex h-6.5 items-center text-body-md">
                    Kontakt:
                  </p>
                  {/* Figma: link-2 (pierwszy telefon) ma body/sm, pozostałe body/md. Tu wszystkie mają body/md. */}
                  <ul aria-labelledby="footer-contact">
                    <li className="flex">
                      <a href={`mailto:${SEKRETARIAT_EMAIL}`} className={FOOTER_LINK_CLASS}>
                        {SEKRETARIAT_EMAIL}
                      </a>
                    </li>
                    {PHONES.map(({ label, href }) => (
                      <li key={href} className="flex">
                        <a href={href} className={FOOTER_LINK_CLASS}>
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Mobile: adres w trzech wierszach jak w Figmie; od lg ulica i miasto w jednym. */}
                <address className="text-body-sm not-italic">
                  <p>„Publishing School” Placówka Kształcenia Ustawicznego</p>
                  <p>
                    <span className="block lg:inline">ul. Kosynierów 15B, II piętro,</span>{' '}
                    <span className="block lg:inline">31-572 Kraków</span>
                  </p>
                </address>
              </div>
            </div>
          </div>

          <nav
            aria-label="Nawigacja w stopce"
            className="grid grid-cols-2 gap-x-8 gap-y-3 lg:flex lg:shrink-0 lg:flex-wrap lg:content-start lg:items-start lg:justify-start lg:gap-x-4 lg:gap-y-8 xl:flex-nowrap"
          >
            {NAV_GROUPS.map((group) => (
              <NavGroup key={group.id} {...group} />
            ))}
            <SocialLinks className="self-end lg:hidden" />
            <ContactColumn />
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <Separator className="hidden lg:block" />
          <div className="flex flex-col items-start gap-4 text-xs lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-2">
            <p>
              © 2026 Publishing School · NIP 675-178-63-00 · REGON 388971036
              <span className="lg:hidden"> · </span>
              <br className="max-lg:hidden" />
              Rejestr Szkół i Placówek Oświatowych nr 277460
            </p>
            <ul className="flex w-full flex-wrap justify-between gap-x-6 gap-y-4 lg:w-auto lg:shrink-0 lg:justify-center">
              <li>
                <a {...linkProps(PRIVACY_PATH)} className={TEXT_LINK_CLASS}>
                  Polityka prywatności
                </a>
              </li>
              <li>
                <a {...linkProps(COMPLAINTS_PATH)} className={TEXT_LINK_CLASS}>
                  Procedura reklamacyjna
                </a>
              </li>
              <li>
                <Dialog.Trigger handle={cookieDialog} className={cn(TEXT_LINK_CLASS, 'cursor-pointer')}>
                  Ustawienia cookies
                </Dialog.Trigger>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
