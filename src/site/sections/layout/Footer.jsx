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

// Pages and profiles that do not exist yet have no `href`: the link is disabled (linkProps).
// The course order in the footer differs from the card order (Web Designer before Grafika DTP), as in Figma.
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

// Legal links (caption): underline on hover.
const TEXT_LINK_CLASS =
  'rounded-sm underline-offset-4 outline-none hover:underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:text-disabled max-lg:inline-flex max-lg:min-h-11 max-lg:items-center'

// Figma: Link variant=tertiary (text color, link-hover color with a line under the text on hover and active).
const FOOTER_LINK_CLASS = cn(buttonVariants({ variant: 'tertiary', size: 'link' }), 'justify-start max-lg:inline-flex max-lg:min-h-11 max-lg:items-center')

// LinkedIn profile by organization id (from search), without tracking parameters.
const LINKEDIN_URL = 'https://www.linkedin.com/company/9482298'
const FACEBOOK_URL = 'https://www.facebook.com/publishingschoolpl'
const DESIGNER_URL = 'https://www.linkedin.com/in/mrgrabowski'
const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }

/** LinkedIn and Facebook (Figma: soclal icon). On desktop below the school description, on mobile in the navigation
   grid. */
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
 * Link column (Figma: Column / *). The links are Link variant=tertiary: on mobile body/sm without an arrow, on
 * desktop body/md with a chevron that turns into an arrow on hover and active (as in Figma).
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

// Figma (6655:56266): the landline first, then the mobile.
const DESKTOP_PHONES = [PHONES[1], PHONES[0]]

/**
 * Figma: About (desktop only): under the school description, e-mail and phones with icons on the left, LinkedIn
 * and Facebook below. Mobile has contact and address in a separate block under the description.
 */
function AboutContact() {
  const links = [
    { label: SEKRETARIAT_EMAIL, href: `mailto:${SEKRETARIAT_EMAIL}`, icon: mailIcon },
    ...DESKTOP_PHONES.map(({ label, href }) => ({ label, href, icon: callIcon })),
  ]
  return (
    <div className="flex flex-col gap-4 max-lg:hidden">
      <ul aria-label="Kontakt">
        {links.map(({ label, href, icon }) => (
          <li key={href} className="flex">
            <a href={href} className={FOOTER_LINK_CLASS}>
              <Icon src={icon} />
              {label}
            </a>
          </li>
        ))}
      </ul>
      <SocialLinks />
    </div>
  )
}

/**
 * Figma: Section / Footer (breakpoint=desktop 1440 and mobile 360, the only state: expanded).
 * From `lg` the desktop layout from mockup 6655:56266 (school description with contact and social media, three
 * link columns next to it, a separator and a bar: legal note, links, author, stacked below `xl`; between `lg` and
 * `xl` the link columns sit below the school description), below that the mobile layout (the same blocks stacked: description, icons,
 * contact with address, three link columns, legal note).
 * Desktop has a 1 px line in color/border/default across the full width at the top (mobile does not).
 * The footer has no background of its own: the background is global.
 */
export default function Footer() {
  return (
    <footer className="section-gutter flex flex-col items-center border-border pt-8 lg:border-t lg:pt-16">
      <div className="section-container flex flex-col gap-6">
        <div className="flex flex-col gap-6 lg:gap-8 xl:flex-row xl:justify-between">
          <div className="flex min-w-0 flex-col lg:max-w-102.75 xl:w-74 xl:flex-initial">
            <div className="flex w-full flex-col gap-4">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-start justify-center lg:w-fit">
                  <Logo className="h-12 w-40 lg:h-16 lg:w-[214.4px]" />
                  {/* Mobile (Figma 7037:123499): caption left aligned, caption/medium; from lg as desktop. */}
                  <p className="w-full text-xs font-medium lg:text-center lg:text-base lg:font-semibold">Szkoła grafiki komputerowej</p>
                </div>
                <p className="text-body-md">
                  Od 1998 roku uczymy praktycznie grafiki komputerowej, na kursach rocznych i krótkich, online i w Krakowie.
                </p>
              </div>

              {/* Mobile: icons sit in the navigation grid (next to "Publishing School"), on desktop under the
                  contact in the About column. */}

              {/* Mobile: the "Kontakt:" block (caption, e-mail, phones), with the school address below in body/sm.
                  Phone and e-mail as links.
                  Desktop has the contact under the description (AboutContact), without the address (Figma
                  6655:56266). */}
              <div className="flex flex-col gap-4 lg:hidden">
                <div>
                  <p id="footer-contact" className="flex h-6.5 items-center text-body-md">
                    Kontakt:
                  </p>
                  {/* Figma: link-2 (the first phone) is body/sm, the others body/md. Here all are body/md. */}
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
                {/* Mobile: the address on three lines as in Figma; from lg street and city on one. */}
                <address className="text-body-sm not-italic">
                  <p>„Publishing School” Placówka Kształcenia Ustawicznego</p>
                  <p>
                    <span className="block lg:inline">ul. Kosynierów 15B, II piętro,</span>{' '}
                    <span className="block lg:inline">31-572 Kraków</span>
                  </p>
                </address>
              </div>
              <AboutContact />
            </div>
          </div>

          <nav
            aria-label="Nawigacja w stopce"
            className="grid grid-cols-2 gap-x-8 gap-y-3 lg:flex lg:shrink-0 lg:flex-wrap lg:content-start lg:items-start lg:justify-start lg:gap-x-16 lg:gap-y-8 xl:w-156 xl:flex-nowrap xl:justify-between xl:gap-x-4"
          >
            {NAV_GROUPS.map((group) => (
              <NavGroup key={group.id} {...group} />
            ))}
            <SocialLinks className="self-end lg:hidden" />
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <Separator className="hidden lg:block" />
          <div className="grid grid-cols-1 gap-4 text-center text-xs lg:py-2 xl:grid-cols-[1fr_auto_1fr] xl:items-center xl:gap-x-6">
            {/* One row from `md`; two on phones and in the left column from `xl`. The first is 32.4em wide, so on phones the
                font shrinks with the screen and REGON does not wrap. */}
            <p className="text-[clamp(0.6rem,calc((100vw-2.5rem)/32.6),0.75rem)] xl:text-left xl:whitespace-nowrap">
              © 2026 Publishing School · NIP 675-178-63-00 · REGON 388971036
              <span className="max-md:hidden xl:hidden"> · </span>
              <br className="md:max-xl:hidden" />
              Rejestr Szkół i Placówek Oświatowych nr 277460
            </p>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-0">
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
            <p className="xl:text-right">
              Design by{' '}
              <a
                href={DESIGNER_URL}
                {...EXTERNAL}
                aria-label="Marcin Grabowski na LinkedIn (nowa karta)"
                className={cn(TEXT_LINK_CLASS, 'underline')}
              >
                Marcin Grabowski
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
