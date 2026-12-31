import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion'
import { Icon } from '@/components/ui/icon.jsx'
import arrowDown from '@/assets/icons/keyboard-arrow-down.svg'
import arrowUp from '@/assets/icons/keyboard-arrow-up.svg'
import { cn } from '@/lib/utils'

/**
 * Figma: Accordion (4383:7387) with Accordion / Item elements (6516:68391), theme=light. Each item is a card:
 * radius/2xl 16, background color/bg/card, padding component/accordion/padding-x and padding-y (desktop 24 / 32,
 * mobile 16 / 24), title body/md/semibold, answer body/md/regular, 16 px between them when open. Items are 16 px
 * apart. Arrow keyboard_arrow_down (closed) and keyboard_arrow_up (open), 24 px. The light variant has shadow/sm
 * (default) and shadow/md on hover, like Card.
 * One item is open at a time by default (like the Figma prototype); `defaultValue` says which one. Enter, space
 * and arrows are handled by Base UI.
 * `theme` (light | dark) is set once on the whole accordion, as in Figma. Dark is for the brand gradient:
 * background color/bg/on-gradient (on-gradient-hover on hover), white text and arrow, ring-inverse focus outline;
 * no shadow in any state.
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

// The panel animates its height, so `className` styles the inner container (16 px below the title). `keepMounted`
// keeps closed answers in the HTML (hidden), so search engines get them from the server-rendered page.
function AccordionContent({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      keepMounted
      className="h-(--accordion-panel-height) overflow-hidden text-body-md transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div className={cn('pt-4', className)}>{children}</div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
