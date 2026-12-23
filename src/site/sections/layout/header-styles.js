import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

// Styles shared by Header.jsx and the lazily loaded CoursesMenu.jsx.
export const FOCUS_CLASS =
  'outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring'

// Figma: the header CTA is Button primary with shadow/sm (the Button component itself has no shadow).
export const CTA_CLASS = cn(buttonVariants(), 'shadow-sm')
