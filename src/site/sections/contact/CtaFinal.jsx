import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import { FOR_COMPANIES_PATH } from '@/site/routes.js'
import { CtaAction, CtaGlow } from '@/site/sections/contact/CtaParts.jsx'
import { cn } from '@/lib/utils'
import { CTA_LABELS } from '@/site/cta-labels.js'

// The default content is the home page; pages (e.g. Rekrutacja) pass their own through props.
const DEFAULT_TITLE = 'Kurs w Twoim terminie'
const DEFAULT_DESCRIPTION = 'Ustal harmonogram dla siebie albo zespołu, bez czekania na start grupy.'
const DEFAULT_PRIMARY = { label: CTA_LABELS.askTerm, href: '#contact' }
const DEFAULT_SECONDARY = { label: CTA_LABELS.viewCompanies, href: FOR_COMPANIES_PATH }

/**
 * Figma: Section / CTA final, type=Dark (the "07 Conversion" group in the section index): a large box on a dark
 * gradient with a heading, phone number and two buttons. The Business banner variant is CtaBanner (shared parts in
 * CtaParts). On mobile the text is left aligned and the buttons stack.
 * - `title`, `description`: the heading and the first line under it (the second is always the school's phones);
 * - `primary`, `secondary`: { label, href }; `href` is optional (without it the button is disabled);
 * - `className`: changes the section padding, e.g. `lg:pb-24` on a page where the CTA is last before the footer.
 */
export default function CtaFinal({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  primary = DEFAULT_PRIMARY,
  secondary = DEFAULT_SECONDARY,
  className,
}) {
  return (
    <section
      aria-labelledby="cta-final-title"
      className={cn('section-gutter flex flex-col items-center bg-page py-12', className)}
    >
      <div className="section-container bg-brand-gradient relative overflow-hidden rounded-3xl px-6 py-10 md:px-20 md:py-12 md:shadow-sm">
        <CtaGlow />
        <div className="relative flex flex-col gap-6 text-white md:items-center md:text-center">
          <div className="flex flex-col gap-4 md:max-w-210.5">
            {/* Mobile: 30/36, -0.6 px (Figma Semantic=Mobile); from sm the DS h2 token. */}
            <h2
              id="cta-final-title"
              className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)"
            >
              {title}
            </h2>
            <div className="flex flex-col gap-2 text-body-md md:items-center">
              <p className="md:max-w-156">{description}</p>
              <p>
                Zadzwoń:{' '}
                <ContactLink inverse href={PHONES[0].href}>
                  {PHONES[0].label}
                </ContactLink>{' '}
                lub{' '}
                <ContactLink inverse href={PHONES[1].href}>
                  {PHONES[1].label}
                </ContactLink>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:justify-center md:gap-4">
            <CtaAction {...primary} variant="inverse" />
            <CtaAction {...secondary} variant="outline-inverse" />
          </div>
        </div>
      </div>
    </section>
  )
}
