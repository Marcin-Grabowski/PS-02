import { createContext, useContext } from 'react'
import { Tabs as TabsPrimitive } from '@base-ui/react/tabs'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

// Figma: Tabs, surface=light | dark. Na ciemnym tle wybrana zakładka to Button inverse (primary
// surface=dark), a pozostałe to outline-inverse (secondary surface=dark).
const TRIGGER_VARIANTS = {
  light: { active: 'default', idle: 'outline' },
  dark: { active: 'inverse', idle: 'outline-inverse' },
}
// Figma: Tabs type=desktop (5299:117849), Tabs / Item type=tab (9130:324754). Na jasnym tle zakładki leżą na
// wspólnej powierzchni magenta/100, nieaktywna jest bez konturu (tekst magenta/800, hover rgba(150,54,123,.1)).
const LIGHT_LIST = 'rounded-3xl bg-icon-brand-bg'
const LIGHT_IDLE =
  'border-transparent bg-transparent text-badge-important-foreground hover:border-transparent hover:bg-[#96367b1a] hover:text-badge-important-foreground active:bg-[#96367b1a] active:text-badge-important-foreground'
const TabsSurfaceContext = createContext('light')

/**
 * Figma: Tabs (przyciski 48 px na wspólnej, zaokrąglonej powierzchni magenta/100 na jasnym tle). Wybrana
 * zakładka to Button primary, pozostałe są bez konturu (Tabs / Item type=tab). Role tablist, tab
 * i tabpanel, roving tabindex i strzałki daje Base UI; zakładkę aktywuje Enter albo spacja.
 * TabsList wymaga `aria-label`. Zakładki zawijają się do drugiego wiersza na wąskim ekranie
 * (WCAG 1.4.10 reflow, 320 px). `surface="dark"` (domyślnie „light”) zmienia zakładki na warianty
 * z ciemnego tła, np. w sekcjach na gradiencie.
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
