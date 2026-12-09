import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Logo } from '@/components/ui/logo.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { cn } from '@/lib/utils'
import { longCoursePath } from '@/site/long-courses.js'
import arrowRightAltIcon from '@/assets/icons/arrow-right-alt.svg'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import facebookIcon from '@/assets/images/facebook.svg'
import linkedinGlyph from '@/assets/images/linkedin-glyph.svg'

// Adresy podstron i profili społecznościowych nie są jeszcze znane, więc linki wskazują na „#”.
const NAV_GROUPS = [
  {
    id: 'footer-courses',
    title: 'Kursy',
    links: [
      { label: 'Grafika 3D', href: longCoursePath('grafika-3d') },
      { label: 'Web Designer UI/UX', href: longCoursePath('web-designer-ui-ux') },
      { label: 'Grafika DTP', href: longCoursePath('grafika-dtp') },
      { label: 'Graphic Designer', href: longCoursePath('graphic-designer') },
      { label: 'Kursy krótkie', href: '#' },
    ],
  },
  {
    id: 'footer-enrollment',
    title: 'Zapisy',
    // Figma (mobile): ta kolumna ma stałą szerokość 148 px.
    className: 'max-lg:w-37',
    links: [
      { label: 'Rekrutacja', href: '#' },
      { label: 'Dofinansowanie', href: '#' },
    ],
  },
  {
    id: 'footer-school',
    title: 'Publishing School',
    links: [
      { label: 'Dla firm', href: '#' },
      { label: 'O nas', href: '#' },
      { label: 'Kadra', href: '#' },
      { label: 'Prace absolwentów', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Kontakt', href: '#' },
    ],
  },
]

const SOCIAL_LINK_CLASS =
  'flex size-8 shrink-0 items-center justify-center rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring'

// Linki prawne (caption): linia pod tekstem po najechaniu.
const TEXT_LINK_CLASS =
  'rounded-sm underline-offset-4 outline-none hover:underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring'

// Figma: Link variant=tertiary (kolor tekstu, na hover i active kolor link-hover z linią pod tekstem).
const FOOTER_LINK_CLASS = cn(buttonVariants({ variant: 'tertiary', size: 'link' }), 'justify-start')

const EMAIL = 'sekretariat@publishingschool.pl'
const PHONES = [
  { label: '+48 504 068 626', href: 'tel:+48504068626' },
  { label: '+48 12 411 65 66', href: 'tel:+48124116566' },
]

/** LinkedIn i Facebook (Figma: soclal icon). Na desktopie stoją pod opisem szkoły, na mobile nad notką prawną. */
function SocialLinks({ className }) {
  return (
    <ul aria-label="Media społecznościowe" className={cn('flex items-start gap-4', className)}>
      <li>
        <a href="#" aria-label="Publishing School na LinkedIn" className={cn(SOCIAL_LINK_CLASS, 'bg-icon-brand')}>
          <img src={linkedinGlyph} alt="" className="block h-5 w-[20.054px] max-w-none" />
        </a>
      </li>
      <li>
        <a href="#" aria-label="Publishing School na Facebooku" className={SOCIAL_LINK_CLASS}>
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
            <a href={href} className={cn(FOOTER_LINK_CLASS, 'text-sm lg:text-base')}>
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

/**
 * Figma: Section / Footer (breakpoint=desktop 1440 i mobile 360, jedyny stan expanded).
 * Od `lg` układ desktop (opis szkoły, trzy kolumny linków obok, separator i notka prawna w jednym wierszu),
 * poniżej układ mobile (adres zamiast opisu, wszystko jedno pod drugim, ikony społecznościowe nad notką prawną).
 * Desktop ma u góry linię 1 px w kolorze color/border/default na całą szerokość (mobile jej nie ma).
 * Stopka nie ma własnego tła: tło jest globalne.
 */
export default function Footer() {
  return (
    <footer className="section-gutter flex flex-col items-center border-border pt-8 lg:border-t lg:pt-16">
      <div className="section-container flex flex-col gap-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:gap-8">
          <div className="flex min-w-0 flex-col lg:max-w-102.75 lg:flex-1">
            <div className="flex w-full flex-col gap-4 lg:gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-start justify-center lg:w-fit">
                  <Logo className="h-12 w-40 lg:h-16 lg:w-[214.4px]" />
                  <p className="w-full text-center text-body-md font-semibold">Szkoła grafiki komputerowej</p>
                </div>
                <p className="hidden text-body-md lg:block">
                  Od 1998 roku uczymy grafiki praktycznie, na kursach rocznych i krótkich, online i w Krakowie.
                </p>
              </div>

              <SocialLinks className="hidden lg:flex" />

              {/* Figma (mobile): nad adresem jest pusta linia „org” (20 px + odstęp 16 px), stąd dodatkowe 36 px. */}
              <address className="mt-9 text-body-md not-italic lg:hidden">
                <p>„Publishing School” Placówka Kształcenia Ustawicznego</p>
                <p>ul. Kosynierów 15B, II piętro</p>
                <p>31-572 Kraków</p>
              </address>

              {/* Figma: link-2 (pierwszy telefon) ma body/sm, pozostałe body/md. Tu wszystkie mają body/md. */}
              <ul>
                <li className="flex">
                  <a href={`mailto:${EMAIL}`} className={FOOTER_LINK_CLASS}>
                    {EMAIL}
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
          </div>

          <nav
            aria-label="Nawigacja w stopce"
            className="flex flex-wrap content-start items-start justify-between gap-y-3 lg:shrink-0 lg:flex-nowrap lg:justify-start lg:gap-x-4"
          >
            {NAV_GROUPS.map((group) => (
              <NavGroup key={group.id} {...group} />
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <Separator className="hidden lg:block" />
          <div className="flex flex-col items-start gap-4 text-xs lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-2">
            <SocialLinks className="lg:hidden" />
            <p>© 2026 Publishing School · NIP 675-178-63-00 · REGON 388971036 · Rejestr Szkół i Placówek Oświatowych nr 277460</p>
            <ul className="flex w-full flex-wrap justify-between gap-x-6 gap-y-4 lg:w-auto lg:shrink-0 lg:justify-center">
              <li>
                <a href="#" className={TEXT_LINK_CLASS}>
                  Polityka prywatności
                </a>
              </li>
              <li>
                <a href="#" className={TEXT_LINK_CLASS}>
                  Procedura reklamacyjna
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
