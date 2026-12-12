import { useState } from 'react'
import contentCopyIcon from '@/assets/icons/content-copy.svg'
import errorIcon from '@/assets/icons/error.svg'
import { Icon } from '@/components/ui/icon.jsx'
import { cn } from '@/lib/utils'

const REGISTRATION = [
  { label: 'NIP:', value: '675-178-63-00' },
  { label: 'REGON:', value: '388971036' },
  { label: 'Nr. RSPO:', value: '277460' },
  { label: 'Nr. w Ewidencji Szkół Prezydenta Miasta Krakowa:', value: '4430.13.201' },
  { label: 'Rejestr Instytucji Szkoleniowych (RIS WUP):', value: '2.12/00188/2021' },
]

const ACCOUNT_NUMBER = '07 1910 1048 2117 0607 5842 0001'
const BANK = [
  { label: 'IBAN:', value: 'PL07191010482117060758420001' },
  { label: 'SWIFT/BIC:', value: 'WBKPPLPP' },
]

/** Karta z Figmy (Card / …): biała, z cieniem shadow/sm, tytuł body/md/semibold. Karty w rzędzie są równej wysokości. */
function DetailsCard({ titleId, title, children }) {
  return (
    <article
      aria-labelledby={titleId}
      className="flex min-w-0 flex-col gap-4 rounded-3xl bg-card p-6 text-foreground md:shadow-sm"
    >
      <h3 id={titleId} className="text-body-md font-semibold">
        {title}
      </h3>
      {children}
    </article>
  )
}

/** Wiersze „etykieta: wartość” jako lista opisów: na mobile etykieta nad wartością, od md w jednej linii. */
function DetailsList({ rows, className }) {
  return (
    <dl className={cn('flex flex-col text-body-sm', className)}>
      {rows.map(({ label, value }) => (
        <div key={label} className="flex flex-col gap-1 md:block">
          <dt className="font-semibold md:inline">{label}</dt>{' '}
          <dd className="wrap-anywhere md:inline">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Uwaga pod treścią karty, przyklejona do dołu; ikona jest ozdobą. */
function Notice({ children }) {
  return (
    <p className="mt-auto flex items-start gap-2 border-t border-border pt-4 text-body-sm md:items-center">
      <Icon src={errorIcon} className="text-brand" />
      {children}
    </p>
  )
}

/**
 * Figma: Info (Default → hover): ikona content_copy, na hover w kolorze marki. Kopiuje numer konta bez spacji;
 * komunikat czyta czytnik ekranu (role=status).
 */
function CopyAccountButton({ value }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value.replaceAll(' ', ''))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label="Skopiuj numer konta"
        className="rounded-xs text-foreground outline-none hover:text-brand focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Icon src={contentCopyIcon} />
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Numer konta skopiowany' : ''}
      </span>
    </>
  )
}

/**
 * Figma: Section / School details (8526:98), po poprawkach WCAG (desktop 8526:45, mobile 8526:96): dwie karty
 * równej wysokości obok siebie, na mobile jedna pod drugą i bez cienia. Etykieta i wartość są w jednej linii
 * (na mobile etykieta nad wartością), numer konta ma obok przycisk kopiowania.
 */
export default function SchoolDetails() {
  return (
    <section
      aria-labelledby="school-details-title"
      className="section-gutter flex flex-col items-center bg-page py-12"
    >
      <h2 id="school-details-title" className="sr-only">
        Dane szkoły
      </h2>
      <div className="section-container grid gap-4 md:grid-cols-2 md:gap-8">
        <DetailsCard titleId="registration-title" title="Dane rejestracyjne">
          <p className="text-body-md md:text-subtitle">„Publishing School” Placówka Kształcenia Ustawicznego</p>
          <DetailsList rows={REGISTRATION} className="gap-2" />
          <Notice>Szkoła jest wpisana do rejestru placówek oświatowych</Notice>
        </DetailsCard>

        <DetailsCard titleId="bank-title" title="Konto bankowe">
          <div className="flex flex-col gap-4 md:gap-3">
            <div className="flex flex-col gap-1 md:gap-2">
              <p className="text-body-sm font-semibold md:text-body-md">
                Santander Bank Polska<span className="md:hidden">:</span>
              </p>
              <div className="flex items-start gap-2 md:items-center">
                <span className="py-1 md:py-0">
                  <CopyAccountButton value={ACCOUNT_NUMBER} />
                </span>
                <p className="min-w-0 text-lg leading-7 font-semibold text-brand wrap-anywhere md:text-subtitle">
                  {ACCOUNT_NUMBER}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-1 text-body-sm">
              <DetailsList rows={BANK} className="gap-1" />
              <p>
                <span className="font-semibold">Odbiorca przelewu:</span>
                <br />
                Publishing School Placówka Kształcenia Ustawicznego
                <br />
                ul. Kosynierów 15B, 31-572 Kraków
              </p>
            </div>
          </div>
          <Notice>W tytule przelewu wpisz imię, nazwisko i nazwę kursu.</Notice>
        </DetailsCard>
      </div>
    </section>
  )
}
