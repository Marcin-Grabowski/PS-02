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

// Treść z Figmy.
const BADGE = 'Odpowiadamy codziennie od 9:00 do 20:00'
const LEAD = 'Zadzwoń, napisz albo przyjdź do szkoły w Krakowie. Wybierz sposób, który Ci odpowiada.'

// Figma: contact-list, grupy z ikoną i nazwą. Sekretariat i Dyrektor mają ten sam telefon szkoły (+48 12 411 65 66)
// i własny e-mail, drugi numer (komórkowy) jest w stopce i formularzu, ale nie w tej liście. Wiersz to tekst albo link: { label, href? }; `muted` to szary
// tekst wierszy (grupa z adresem); `link` to osobny link pod wierszami ({ label, href }, nowa karta).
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

// Link tertiary (jak w stopce) w kolorze tekstu wiersza. Wiersz ma 24 px, więc dwa linki jeden pod drugim mają
// wystarczający cel (WCAG 2.5.8), a długi adres łamie się na wąskim ekranie (1.4.10). select-text znosi
// select-none z Button, żeby numer i adres dało się zaznaczyć i skopiować.
const LINK_CLASS = cn(
  buttonVariants({ variant: 'tertiary', size: 'link' }),
  'h-auto min-h-6 pb-0 max-sm:min-h-11 text-left whitespace-normal wrap-anywhere text-inherit select-text',
)

/** Na wąskim ekranie adres e-mail łamie się po „@”, a nie w środku domeny. */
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
      {/* Figma: Art-icon type=base (sama ikona 32 px w kolorze marki) i nazwa grupy. */}
      <p className="flex items-center gap-2 text-foreground">
        <Icon src={icon} size={32} className="text-icon-brand" />
        {title}
      </p>
      <div className={cn('flex min-w-0 flex-col gap-0.5 wrap-break-word', muted ? 'text-muted-foreground' : 'text-foreground')}>
        {lines.map(({ label, href }) => (
          <p key={label}>
            {href ? (
              <a href={href} className={LINK_CLASS}>
                {/* span: link jest inline-flex, więc bez niego części adresu byłyby osobnymi kolumnami. */}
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
 * Figma: Section / Hero na podstronie Kontakt (7624:56092): po lewej plakietka, nagłówek, lead i dane
 * kontaktowe, po prawej karta Contact form type=general. Poniżej `lg` kolumny stoją jedna pod drugą.
 * Okruszki ma osobna sekcja PageBreadcrumb, dlatego sekcja nie ma pt. id „contact” to cel przycisków
 * z kolejnych sekcji strony.
 */
export default function ContactHero() {
  return (
    <section aria-labelledby="contact-hero-title" className="section-gutter flex flex-col items-center pb-12">
      <div className="section-container grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        {/* Figma (contact-info): padding 16 px góra i dół, 32 px od karty formularza, gdy kolumny stoją obok siebie. */}
        <div className="flex min-w-0 flex-col gap-8 lg:py-4 lg:pr-8">
          <div className="flex flex-col items-start gap-4">
            {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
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
