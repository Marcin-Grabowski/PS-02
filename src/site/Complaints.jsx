import { Badge } from '@/components/ui/badge.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import ComplaintRules from '@/site/sections/content/ComplaintRules.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { SEKRETARIAT_EMAIL } from '@/lib/contact.js'
import { COMPLAINTS_PATH, CONTACT_PATH } from '@/site/routes.js'

const BREADCRUMB = [{ label: 'Procedura reklamacyjna', href: COMPLAINTS_PATH }]

const STEPS = [
  {
    number: 1,
    title: 'Wyślij zgłoszenie',
    description: 'Listem poleconym lub e-mailem, w ciągu 14 dni kalendarzowych od zakończenia szkolenia.',
  },
  {
    number: 2,
    title: 'Sprawdzimy je',
    description: 'Porównamy Twoje uwagi z ocenami i opiniami pozostałych uczestników szkolenia.',
  },
  {
    number: 3,
    title: 'Dostaniesz odpowiedź',
    description: 'Na piśmie, w ciągu 14 dni kalendarzowych od wpłynięcia reklamacji. W uzasadnionych przypadkach termin może się wydłużyć.',
  },
]

const CTA = {
  title: 'Chcesz złożyć reklamację?',
  description: 'Reklamacje przyjmujemy listem poleconym i e-mailem. Masz pytania o procedurę? Chętnie odpowiemy.',
  primary: { label: 'Napisz e-mail', href: `mailto:${SEKRETARIAT_EMAIL}?subject=Reklamacja` },
  secondary: { label: 'Dane kontaktowe', href: CONTACT_PATH },
}

/**
 * Podstrona Procedura reklamacyjna. Figma nie ma tej ramki, więc jest złożona z istniejących sekcji:
 * nagłówek z trzema krokami (CardInfo), pełne zasady (ComplaintRules) i CTA final.
 */
export default function Complaints() {
  useSeo(COMPLAINTS_PATH)

  return (
    <>
      <PageBreadcrumb items={BREADCRUMB} />
      <section aria-labelledby="complaints-title" className="section-gutter flex flex-col items-center pb-12">
        <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
          <div className="flex flex-col items-center gap-4 text-center text-foreground">
            <Badge variant="ghost" color="neutral" className="whitespace-normal">
              Obowiązuje od 10 lipca 2021 r.
            </Badge>
            <h1
              id="complaints-title"
              className="max-w-210.5 text-h1 hyphens-auto wrap-break-word max-sm:hyphens-manual sm:text-balance max-sm:text-(length:--text-h1-mobile) max-sm:leading-(--text-h1-mobile--line-height) max-sm:tracking-(--text-h1-mobile--letter-spacing)"
            >
              Procedura reklamacyjna
            </h1>
            <p className="max-w-131 text-body-md text-muted-foreground">
              Kurs nie przebiegł zgodnie z ofertą? Zobacz w 3 krokach, jak złożyć reklamację i kiedy dostaniesz odpowiedź.
            </p>
          </div>

          {/* Bez widocznego drugiego tytułu; h2 dla czytnika zachowuje kolejność nagłówków (h1 → h2 → h3). */}
          <h2 className="sr-only">Reklamacja w 3 krokach</h2>
          <ol className="grid w-full grid-cols-1 gap-8 lg:grid-cols-3">
            {STEPS.map((step) => (
              <li key={step.title} className="flex">
                <CardInfo background="white" {...step} className="w-full" />
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ComplaintRules />
      <CtaFinal {...CTA} className="lg:pb-24" />
    </>
  )
}
