import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

// Style wspólne dla Header.jsx i leniwie ładowanego CoursesMenu.jsx.
export const FOCUS_CLASS =
  'outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring'

// Figma: CTA w nagłówku to Button primary z cieniem shadow/sm (sam komponent Button jest bez cienia).
export const CTA_CLASS = cn(buttonVariants(), 'shadow-sm')
