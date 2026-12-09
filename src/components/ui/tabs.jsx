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
const TabsSurfaceContext = createContext('light')

/**
 * Figma: Tabs (przyciski 48 px, odstęp 4 px, bez wspólnego tła). Wybrana zakładka to Button primary,
 * pozostałe to Button secondary (kontur), tak jak w Pricing / Annual payment. Role tablist, tab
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
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn('flex flex-wrap justify-center gap-1', className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }) {
  const variants = TRIGGER_VARIANTS[useContext(TabsSurfaceContext)]
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={(state) =>
        cn(buttonVariants({ variant: state.active ? variants.active : variants.idle }), className)
      }
      {...props}
    />
  )
}

function TabsContent({ className, ...props }) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={className} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
