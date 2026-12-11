import { useState } from 'react'
import { NavigationMenu as NavigationMenuPrimitive } from '@base-ui/react/navigation-menu'
import { Icon } from '@/components/ui/icon.jsx'
import arrowDownIcon from '@/assets/icons/keyboard-arrow-down.svg'
import arrowUpIcon from '@/assets/icons/keyboard-arrow-up.svg'
import { cn } from '@/lib/utils'

/**
 * Nawigacja z rozwijanymi menu (shadcn navigation-menu na Base UI), dopasowana do Figmy:
 * Header / Navigation link (6176:35337) i Header / Menu panel (8993:801), prototyp: overlay otwierany najechaniem.
 * - przycisk ma wygląd linku z nagłówka (klasy przychodzą przez `className`), strzałka keyboard_arrow_down 24 px
 *   4 px od tekstu, po otwarciu keyboard_arrow_up i kolor color/text/link-hover;
 * - panel: color/bg/popover, radius/2xl 16, cień shadow/lg, 24 px pod przyciskiem (8 px pod nagłówkiem);
 *   wypełnienie panelu ustawia NavigationMenuContent;
 * - pod panelem przyciemnienie czarne 20% (overlay z prototypu); nagłówek (z-50) zostaje nad nim;
 * - `positioner(value)` zwraca props położenia dla otwartej pozycji (`value` z NavigationMenuItem), np. `anchor`
 *   (bez niego panel stoi przy przycisku) i `alignOffset`;
 * - otwiera się po najechaniu i kliknięciu; klawiaturę, Escape i przejście kursora do panelu obsługuje Base UI.
 * z-60: nad przypiętym nagłówkiem strony (z-50).
 */
function NavigationMenu({ className, children, positioner, onValueChange, ...props }) {
  const [value, setValue] = useState(null)
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn('relative', className)}
      onValueChange={(next, details) => {
        setValue(next)
        onValueChange?.(next, details)
      }}
      {...props}
    >
      {children}
      <NavigationMenuPrimitive.Portal>
        <NavigationMenuPrimitive.Backdrop className="fixed inset-0 z-40 bg-black/20" />
        <NavigationMenuPrimitive.Positioner
          side="bottom"
          align="start"
          sideOffset={24}
          {...positioner?.(value)}
          className="z-60 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width)"
        >
          <NavigationMenuPrimitive.Popup className="h-(--popup-height) w-(--popup-width) rounded-2xl bg-popover text-popover-foreground shadow-lg outline-none">
            <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
          </NavigationMenuPrimitive.Popup>
        </NavigationMenuPrimitive.Positioner>
      </NavigationMenuPrimitive.Portal>
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList(props) {
  return <NavigationMenuPrimitive.List data-slot="navigation-menu-list" {...props} />
}

function NavigationMenuItem(props) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" {...props} />
}

function NavigationMenuTrigger({ className, children, ...props }) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn('group/trigger cursor-pointer gap-1 data-popup-open:text-link-hover', className)}
      {...props}
    >
      {children}
      <Icon src={arrowDownIcon} className="group-data-popup-open/trigger:hidden" />
      <Icon src={arrowUpIcon} className="hidden group-data-popup-open/trigger:inline-block" />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({ className, ...props }) {
  return <NavigationMenuPrimitive.Content data-slot="navigation-menu-content" className={className} {...props} />
}

function NavigationMenuLink(props) {
  return <NavigationMenuPrimitive.Link data-slot="navigation-menu-link" {...props} />
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
}
