import callIcon from '@/assets/icons/call.svg'
import locationOnIcon from '@/assets/icons/location-on-24.svg'
import mailIcon from '@/assets/icons/mail.svg'
import { ContactForm } from '@/components/contact-form.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'
import { ADDRESS, SEKRETARIAT_EMAIL, DIRECTOR_EMAIL, EMAIL, PHONE_HOURS, PHONES, SECRETARIAT_HOURS } from '@/lib/contact.js'
import { submitForm } from '@/lib/submit-form.js'
import { cn } from '@/lib/utils'

// Treść z Figmy.
const BADGE = 'Odpowiadamy codziennie od 9:00 do 18:00'
const LEAD = 'Zadzwoń, napisz albo przyjdź do szkoły w Krakowie. Wybierz sposób, który Ci odpowiada.'

// Figma pokazuje najpierw telefon stacjonarny, inaczej niż kolejność w PHONES.
const [MOBILE, LANDLINE] = PHONES

// Figma: contact-list. Wiersz to tekst albo link: { label, href?, prefix? }.
const CONTACTS = [
  { icon: callIcon, lines: [LANDLINE, { label: PHONE_HOURS }] },
  { icon: callIcon, lines: [MOBILE, { label: PHONE_HOURS }] },
  { icon: locationOnIcon, lines: [{ label: ADDRESS }, { label: SECRETARIAT_HOURS }] },
  {
    icon: mailIcon,
    lines: [
      { label: SEKRETARIAT_EMAIL, href: `mailto:${SEKRETARIAT_EMAIL}` },
      { prefix: 'Dyrekcja: ', label: DIRECTOR_EMAIL, href: `mailto:${DIRECTOR_EMAIL}` },
    ],
  },
]

// Link tertiary (jak w stopce) w kolorze tekstu listy. Wiersz ma 24 px, więc dwa linki jeden pod drugim mają
// wystarczający cel (WCAG 2.5.8), a długi adres łamie się na wąskim ekranie (1.4.10). select-text znosi
// select-none z Button, żeby numer i adres dało się zaznaczyć i skopiować.
const LINK_CLASS = cn(
  buttonVariants({ variant: 'tertiary', size: 'link' }),
  'h-auto min-h-6 pb-0 text-left whitespace-normal wrap-anywhere text-muted-foreground select-text',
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

function ContactItem({ icon, lines }) {
  return (
    <li className="flex items-center gap-4">
      <Wrapper type="soft" color="brand" size="sm">
        <Icon src={icon} />
      </Wrapper>
      <div className="min-w-0 flex-1 wrap-break-word">
        {lines.map(({ prefix, label, href }) => (
          <p key={label}>
            {prefix}
            {href ? (
              <a href={href} className={LINK_CLASS}>
                {/* span: link jest inline-flex, więc bez niego części adresu byłyby osobnymi kolumnami. Rozmiar
                    tekstu jest tutaj, bo text-base z buttonVariants wygrywa z klasą na samym linku. */}
                <span className="text-body-sm">{breakAfterAt(label)}</span>
              </a>
            ) : (
              label
            )}
          </p>
        ))}
      </div>
    </li>
  )
}

/**
 * Figma: Section / Hero na podstronie Kontakt (7624:56092): po lewej plakietka, nagłówek, lead i dane
 * kontaktowe, po prawej karta Contact form type=general. Poniżej `lg` kolumny stoją jedna pod drugą.
 * Okruszki ma osobna sekcja PageBreadcrumb, dlatego sekcja nie ma pt. id „kontakt” to cel przycisków
 * z kolejnych sekcji strony.
 */
export default function KontaktHero() {
  return (
    <section aria-labelledby="kontakt-hero-title" className="section-gutter flex flex-col items-center pb-12">
      <div className="section-container grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        {/* Figma (info): 16 px nad plakietką i 32 px od karty formularza, gdy kolumny stoją obok siebie. */}
        <div className="flex min-w-0 flex-col gap-8 lg:pt-4 lg:pr-8">
          <div className="flex flex-col items-start gap-4">
            {/* whitespace-normal: przy 320 px długi badge zawija tekst zamiast wypychać stronę (WCAG 1.4.10). */}
            <Badge variant="secondary" color="info" className="font-normal whitespace-normal">
              {BADGE}
            </Badge>
            <h1 id="kontakt-hero-title" className="text-h1 text-foreground wrap-break-word max-sm:hyphens-auto sm:text-balance">
              Skontaktuj się z nami
            </h1>
            <p className="text-body-md text-muted-foreground">{LEAD}</p>
          </div>

          <address className="not-italic">
            <ul className="flex flex-col gap-6 text-body-sm text-muted-foreground">
              {CONTACTS.map((contact) => (
                <ContactItem key={contact.lines[0].label} {...contact} />
              ))}
            </ul>
          </address>
        </div>

        <div id="kontakt" className="min-w-0">
          <ContactForm type="general" showNote={false} onSubmit={submitForm} />
        </div>
      </div>
    </section>
  )
}
