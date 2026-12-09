import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion'
import { Icon } from '@/components/ui/icon.jsx'
import arrowDown from '@/assets/icons/keyboard-arrow-down.svg'
import arrowUp from '@/assets/icons/keyboard-arrow-up.svg'
import { cn } from '@/lib/utils'

/**
 * Figma: Accordion (4383:7387) z elementami Accordion / Item (6516:68391), theme=light. Każdy element
 * to karta: radius/2xl 16, tło color/bg/card, odstępy component/accordion/padding-x i padding-y
 * (desktop 24 / 32, mobile 16 / 24), tytuł body/md/semibold, odpowiedź body/md/regular, 16 px między
 * nimi po otwarciu. Elementy dzieli 16 px. Strzałka keyboard_arrow_down (zamknięty) i keyboard_arrow_up
 * (otwarty), 24 px. Wariant light ma cień shadow/sm (default) i shadow/md po najechaniu, jak Card.
 * Domyślnie otwarty jest jeden element naraz (jak prototyp w Figmie); `defaultValue` wskazuje, który.
 * Enter, spacja i strzałki obsługuje Base UI.
 * `theme` (light | dark) ustawia się raz na całym akordeonie, tak jak w Figmie. Dark jest na gradient
 * marki: tło color/bg/on-gradient (po najechaniu on-gradient-hover), biały tekst i strzałka, obwódka
 * focusu ring-inverse; bez cienia w żadnym stanie.
 */
function Accordion({ theme = 'light', className, ...props }) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      data-theme={theme}
      className={cn('group/accordion flex w-full flex-col gap-4', className)}
      {...props}
    />
  )
}

function AccordionItem({ className, ...props }) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        'rounded-2xl bg-card px-4 py-6 text-foreground shadow-sm transition-shadow hover:shadow-md lg:px-6 lg:py-8',
        'group-data-[theme=dark]/accordion:bg-on-gradient group-data-[theme=dark]/accordion:text-white group-data-[theme=dark]/accordion:shadow-none group-data-[theme=dark]/accordion:transition-colors group-data-[theme=dark]/accordion:hover:bg-on-gradient-hover group-data-[theme=dark]/accordion:hover:shadow-none',
        className,
      )}
      {...props}
    />
  )
}

function AccordionTrigger({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group/accordion-trigger flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-sm text-left text-body-md font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ring group-data-[theme=dark]/accordion:focus-visible:outline-ring-inverse',
          className,
        )}
        {...props}
      >
        {children}
        <Icon src={arrowDown} className="group-aria-expanded/accordion-trigger:hidden" />
        <Icon src={arrowUp} className="hidden group-aria-expanded/accordion-trigger:inline-block" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

// Panel animuje wysokość, dlatego `className` stylizuje wewnętrzny kontener (odstęp 16 px od tytułu).
function AccordionContent({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden text-body-md transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div className={cn('pt-4', className)}>{children}</div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
