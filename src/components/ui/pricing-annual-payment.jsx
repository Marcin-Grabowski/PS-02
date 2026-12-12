import { useId } from 'react'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'
import checkIcon from '@/assets/icons/check-list-20.svg'

/** Lista z ptaszkami pod tytułem (w Figmie ikona 20/check, wiersze body/md, odstęp 4 px). */
function CheckList({ title, items }) {
  const titleId = useId()
  return (
    <div className="flex flex-col gap-1">
      <p id={titleId} className="text-body-md font-semibold">
        {title}
      </p>
      <ul aria-labelledby={titleId} className="flex flex-col">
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
 * „price-card” z Figmy: biała karta (radius 3xl, shadow/sm), treść u góry, a u dołu przycisk z podpisem.
 * Dół karty przylega do krawędzi (mt-auto), więc przyciski obu kart są na jednej wysokości, a odstęp
 * od treści nigdy nie spada poniżej 48 px (w Figmie wyższa karta ma tam 48, niższa 64 px).
 */
function PricingCard({ action, note, children }) {
  return (
    <div className="flex flex-col rounded-3xl bg-card px-4 py-6 text-foreground shadow-sm">
      <div className="flex flex-col gap-4">{children}</div>
      <div className="mt-auto flex flex-col gap-2 pt-12">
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
        <TabsList aria-label={tabsLabel}>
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
            action={
              <a href={enroll.href} className={cn(buttonVariants(), 'w-full')}>
                {enroll.label}
              </a>
            }
          >
            <h3 className="text-body-md">{payment.title}</h3>
            <div className="flex flex-col">
              <p className="text-h2">
                {payment.price}
                {payment.unit && (
                  <>
                    {' '}
                    <span className="text-body-md font-normal tracking-normal">{payment.unit}</span>
                  </>
                )}
              </p>
              <p className="text-body-md font-medium text-brand">{payment.note}</p>
            </div>
            <CheckList title={includes.title} items={includes.items} />
          </PricingCard>

          <PricingCard
            note={funding.note}
            action={
              <a {...linkProps(funding.href)} className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}>
                {funding.label}
              </a>
            }
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-body-md font-semibold">{funding.title}</h3>
              <p className="text-body-md">{funding.description}</p>
            </div>
            <CheckList title={funding.listTitle} items={funding.items} />
          </PricingCard>
        </TabsContent>
      ))}
    </Tabs>
  )
}
