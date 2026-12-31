import accountCircleIcon from '@/assets/icons/account-circle.svg'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import locationOnIcon from '@/assets/icons/location-on-24.svg'
import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { ADDRESS, DIRECTOR_EMAIL, MAPS_URL, PHONES, SEKRETARIAT_EMAIL } from '@/lib/contact.js'
import { submitForm } from '@/lib/submit-form.js'
import { cn } from '@/lib/utils'

// Copy from Figma.
const BADGE = 'Odpowiadamy codziennie od 9:00 do 20:00'
const LEAD = 'Zadzwoń, napisz albo przyjdź do szkoły w Krakowie. Wybierz sposób, który Ci odpowiada.'

// Figma: contact-list, groups with an icon and name. Sekretariat and Dyrektor share the school phone (+48 12 411 65
// 66) and have their own e-mail; the second (mobile) number is in the footer and the form, but not in this list. A row
// is text or a link: { label, href? }; `muted` is grey row text (the address group); `link` is a separate link below
// the rows ({ label, href }, new tab).
const SCHOOL_PHONE = PHONES.find(({ href }) => href === 'tel:+48124116566')

const CONTACTS = [
  {
    icon: accountCircleIcon,
    title: 'Sekretariat',
    lines: [SCHOOL_PHONE, { label: SEKRETARIAT_EMAIL, href: `mailto:${SEKRETARIAT_EMAIL}` }],
  },
  {
    icon: accountCircleIcon,
    title: 'Dyrektor',
    lines: [SCHOOL_PHONE, { label: DIRECTOR_EMAIL, href: `mailto:${DIRECTOR_EMAIL}` }],
  },
  {
    icon: locationOnIcon,
    title: 'Adres',
    muted: true,
    lines: [{ label: 'Publishing School' }, { label: ADDRESS }],
    link: { label: 'Zobacz na mapie', href: MAPS_URL },
  },
]

// Link tertiary (as in the footer) in the row's text color. A row is 24 px, so two links one under the other have a
// big enough target (WCAG 2.5.8), and a long address breaks on a narrow screen (1.4.10). select-text undoes Button's
// select-none, so the number and address can be selected and copied.
const LINK_CLASS = cn(
  buttonVariants({ variant: 'tertiary', size: 'link' }),
  'h-auto min-h-6 pb-0 max-sm:min-h-11 text-left whitespace-normal wrap-anywhere text-inherit select-text',
)

/** On a narrow screen an e-mail address breaks after "@", not in the middle of the domain. */
function breakAfterAt(text) {
  const [user, domain] = text.split('@')
  if (!domain) return text
  return (
    <>
      {user}@<wbr />
      {domain}
    </>
  )
}

function ContactItem({ icon, title, lines, muted = false, link }) {
  return (
    <li className="flex flex-col gap-2">
      {/* Figma: Art-icon type=base (a lone 32 px icon in the brand color) and the group name. */}
      <p className="flex items-center gap-2 text-foreground">
        <Icon src={icon} size={32} className="text-icon-brand" />
        {title}
      </p>
      <div className={cn('flex min-w-0 flex-col gap-0.5 wrap-break-word', muted ? 'text-muted-foreground' : 'text-foreground')}>
        {lines.map(({ label, href }) => (
          <p key={label}>
            {href ? (
              <a href={href} className={LINK_CLASS}>
                {/* span: the link is inline-flex, so without it the address parts would be separate columns. */}
                <span>{breakAfterAt(label)}</span>
              </a>
            ) : (
              label
            )}
          </p>
        ))}
      </div>
      {link && (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: 'link', size: 'link' }), '-mt-2 h-12 self-start decoration-2 max-sm:h-11')}
        >
          {link.label}
          <span className="sr-only"> (Mapy Google, nowa karta)</span>
          <Icon src={chevronRightIcon} />
        </a>
      )}
    </li>
  )
}

/**
 * Figma: Section / Hero on the Kontakt page (7624:56092): badge, heading, lead and contact details on the left,
 * the Contact form card type=general on the right. Below `lg` the columns stack.
 * Breadcrumbs are a separate PageBreadcrumb section, so the section has no pt. The id "contact" is the target of
 * buttons in later sections of the page.
 */
export default function ContactHero() {
  return (
    <section aria-labelledby="contact-hero-title" className="section-gutter flex flex-col items-center pb-12">
      <div className="section-container grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        {/* Figma (contact-info): 32 px top and bottom padding (as on the home page), 32 px from the form card when the columns are side
            by side. */}
        <div className="flex min-w-0 flex-col gap-8 lg:py-8 lg:pr-8">
          <div className="flex flex-col items-start gap-4">
            {/* whitespace-normal: at 320 px the long badge wraps its text instead of pushing the page (WCAG
                1.4.10). */}
            <Badge variant="ghost" color="neutral" className="whitespace-normal">
              {BADGE}
            </Badge>
            <h1 id="contact-hero-title" className="text-h1 text-foreground wrap-break-word sm:text-balance max-sm:text-(length:--text-h1-mobile) max-sm:leading-(--text-h1-mobile--line-height) max-sm:tracking-(--text-h1-mobile--letter-spacing)">
              Skontaktuj się z nami
            </h1>
            <p className="text-body-md text-muted-foreground">{LEAD}</p>
          </div>

          <address className="not-italic">
            <ul className="flex flex-col gap-6 text-body-md">
              {CONTACTS.map((contact) => (
                <ContactItem key={contact.title} {...contact} />
              ))}
            </ul>
          </address>
        </div>

        <div id="contact" className="min-w-0">
          <ContactForm type="general" showNote={false} onSubmit={submitForm} />
        </div>
      </div>
    </section>
  )
}
