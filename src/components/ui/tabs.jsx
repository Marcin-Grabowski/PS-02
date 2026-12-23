import { createContext, useContext } from 'react'
import { Tabs as TabsPrimitive } from '@base-ui/react/tabs'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

// Figma: Tabs, surface=light | dark. On a dark background the selected tab is Button inverse (primary surface=dark)
// and the others outline-inverse (secondary surface=dark).
const TRIGGER_VARIANTS = {
  light: { active: 'default', idle: 'outline' },
  dark: { active: 'inverse', idle: 'outline-inverse' },
}
// Figma: Tabs type=desktop (5299:117849), Tabs / Item type=tab (9130:324754). On a light background the tabs sit on a
// shared magenta/100 surface, the inactive one has no outline (magenta/800 text, hover rgba(150,54,123,.1)).
const LIGHT_LIST = 'rounded-3xl bg-icon-brand-bg'
const LIGHT_IDLE =
  'border-transparent bg-transparent text-badge-important-foreground hover:border-transparent hover:bg-[#96367b1a] hover:text-badge-important-foreground active:bg-[#96367b1a] active:text-badge-important-foreground'
const TabsSurfaceContext = createContext('light')

/**
 * Figma: Tabs (48 px buttons on a shared, rounded magenta/100 surface on a light background). The selected tab is
 * Button primary, the others have no outline (Tabs / Item type=tab). Base UI provides the tablist, tab and
 * tabpanel roles, roving tabindex and arrows; Enter or space activates a tab. TabsList requires `aria-label`. Tabs
 * wrap to a second line on a narrow screen (WCAG 1.4.10 reflow, 320 px). `surface="dark"` (default "light")
 * switches the tabs to the dark-background variants, e.g. in gradient sections.
 */
function Tabs({ surface = 'light', className, ...props }) {
  return (
    <TabsSurfaceContext.Provider value={surface}>
      <TabsPrimitive.Root data-slot="tabs" className={cn('flex flex-col', className)} {...props} />
    </TabsSurfaceContext.Provider>
  )
}

function TabsList({ className, ...props }) {
  const surface = useContext(TabsSurfaceContext)
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn('flex flex-wrap justify-center', surface === 'light' ? LIGHT_LIST : 'gap-1', className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }) {
  const surface = useContext(TabsSurfaceContext)
  const variants = TRIGGER_VARIANTS[surface]
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={(state) =>
        cn(
          buttonVariants({ variant: state.active ? variants.active : variants.idle }),
          surface === 'light' && !state.active && LIGHT_IDLE,
          className,
        )
      }
      {...props}
    />
  )
}

function TabsContent({ className, ...props }) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={className} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
