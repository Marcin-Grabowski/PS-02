import { useId, useState } from 'react'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'
import checkIcon from '@/assets/icons/check-list-20.svg'
import arrowDown from '@/assets/icons/keyboard-arrow-down.svg'
import arrowUp from '@/assets/icons/keyboard-arrow-up.svg'

/**
 * Lista z ptaszkami pod tytułem (w Figmie ikona 20/check, wiersze body/md, odstęp 4 px). Na mobile
 * (Figma 8250:12157, includes-toggle) tytuł z linią nad nim zwija i rozwija listę; domyślnie rozwinięta.
 */
function CheckList({ title, items }) {
  const titleId = useId()
  const [open, setOpen] = useState(true)
  return (
    <div className="flex flex-col gap-1 max-md:gap-3 max-md:border-t max-md:border-border max-md:pt-3">
      <p id={titleId} className="text-body-md font-semibold max-md:hidden">
        {title}
      </p>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex cursor-pointer items-center justify-between gap-4 rounded-sm text-left text-body-md font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring md:hidden"
      >
        {title}
        <Icon src={open ? arrowUp : arrowDown} size={20} className="text-icon-brand" />
      </button>
      <ul aria-label={title} className={cn('flex flex-col max-md:gap-2', !open && 'max-md:hidden')}>
        {items.map((item) => (
          <li key={item} className="flex items-start gap-1">
            <Icon src={checkIcon} size={20} className="text-icon-brand" />
            <span className="min-w-0 flex-1 text-body-md">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * „price-card” z Figmy: biała karta (radius 3xl, shadow/sm), treść i lista u góry, a u dołu przycisk z
 * podpisem. Na mobile przycisk stoi przed listą (Figma 8250:12157).
 * Dół karty przylega do krawędzi (mt-auto), więc przyciski obu kart są na jednej wysokości, a odstęp
 * od treści nigdy nie spada poniżej 48 px (w Figmie wyższa karta ma tam 48, niższa 64 px).
 */
function PricingCard({ action, note, list, children }) {
  return (
    <div className="flex flex-col rounded-3xl bg-card px-4 py-6 text-foreground shadow-sm max-md:px-5">
      <div className="flex flex-col gap-4">{children}</div>
      <div className="mt-4 max-md:order-last max-md:mt-0">{list}</div>
      <div className="mt-auto flex flex-col gap-2 pt-12 max-md:mt-0 max-md:py-4">
        {action}
        <p className="text-center text-xs">{note}</p>
      </div>
    </div>
  )
}

/**
 * Figma: Pricing / Annual payment (payment=raty | calosc). Zakładki przełączają kartę z ceną, a karta
 * z dofinansowaniem jest taka sama w obu stanach. Układ dwukolumnowy od md, na mobile karty jedna
 * pod drugą. Tytuły kart to h3, więc komponent wchodzi do sekcji z nagłówkiem h2.
 * - `payments`: lista { value, tab, title, price, unit, note }; `unit` (np. „/ miesiąc”) jest opcjonalny.
 *   Przy jednej płatności (kurs krótki) zakładek nie ma;
 * - `includes`: { title, items }, lista „Cena obejmuje” wspólna dla obu stanów;
 * - `enroll`: { label, href, note }, przycisk primary pod kartą z ceną;
 * - `funding`: { title, description, listTitle, items, label, href, note }, karta z dofinansowaniem
 *   i przyciskiem secondary (bez `href` wyłączonym);
 * - `note` (podpis pod przyciskiem) to tekst albo element, np. z ContactLink do telefonu.
 */
export function PricingAnnualPayment({
  payments,
  includes,
  enroll,
  funding,
  tabsLabel = 'Sposób płatności',
  className,
}) {
  return (
    <Tabs
      data-slot="pricing-annual-payment"
      defaultValue={payments[0].value}
      className={cn('items-center gap-8', className)}
    >
      {payments.length > 1 && (
        <TabsList aria-label={tabsLabel} className="max-sm:w-full max-sm:justify-start max-sm:gap-2">
          {payments.map(({ value, tab }) => (
            <TabsTrigger key={value} value={value}>
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
      )}

      {payments.map((payment) => (
        <TabsContent
          key={payment.value}
          value={payment.value}
          className="grid w-full max-w-215 grid-cols-1 gap-8 md:grid-cols-2"
        >
          <PricingCard
            note={enroll.note}
            list={<CheckList title={includes.title} items={includes.items} />}
            action={
              <a href={enroll.href} className={cn(buttonVariants(), 'w-full')}>
                {enroll.label}
              </a>
            }
          >
            <h3 className="text-body-md">{payment.title}</h3>
            <div className="flex flex-col">
              <p className="text-h2 max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)">
                {payment.price}
                {payment.unit && (
                  <>
                    {' '}
                    <span className="text-body-md font-normal tracking-normal max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:font-semibold max-sm:tracking-(--text-h2-mobile--letter-spacing)">{payment.unit}</span>
                  </>
                )}
              </p>
              <p className="text-body-md font-medium text-brand max-sm:mt-2 max-sm:text-foreground">{payment.note}</p>
            </div>
          </PricingCard>

          <PricingCard
            note={funding.note}
            list={<CheckList title={funding.listTitle} items={funding.items} />}
            action={
              <a {...linkProps(funding.href)} className={cn(buttonVariants({ variant: 'outline' }), 'w-full max-sm:h-auto max-sm:min-h-12 max-sm:py-3 max-sm:text-center max-sm:whitespace-normal')}>
                {funding.label}
              </a>
            }
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-body-md font-semibold">{funding.title}</h3>
              <p className="text-body-md">{funding.description}</p>
            </div>
          </PricingCard>
        </TabsContent>
      ))}
    </Tabs>
  )
}
