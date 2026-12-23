import { useState } from 'react'
import { NavigationMenu as NavigationMenuPrimitive } from '@base-ui/react/navigation-menu'
import { Icon } from '@/components/ui/icon.jsx'
import arrowDownIcon from '@/assets/icons/keyboard-arrow-down.svg'
import arrowUpIcon from '@/assets/icons/keyboard-arrow-up.svg'
import { cn } from '@/lib/utils'

/**
 * Navigation with dropdown menus (shadcn navigation-menu on Base UI), matched to Figma: Header / Navigation link
 * (6176:35337) and Header / Menu panel (8993:801), prototype: overlay opened on hover.
 * - the trigger looks like a header link (classes come through `className`), a 24 px keyboard_arrow_down 4 px from
 *   the text, keyboard_arrow_up and color/text/link-hover when open;
 * - panel: color/bg/popover, radius/2xl 16, shadow/lg, 24 px below the button (8 px below the header);
 *   NavigationMenuContent sets the panel padding;
 * - a 20% black backdrop under the panel (overlay from the prototype); the header (z-50) stays above it;
 * - `positioner(value)` returns positioning props for the open item (`value` from NavigationMenuItem), e.g.
 *   `anchor` (without it the panel sits at the trigger) and `alignOffset`;
 * - opens on hover and click; Base UI handles the keyboard, Escape and moving the cursor to the panel.
 * z-60: above the pinned page header (z-50).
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
