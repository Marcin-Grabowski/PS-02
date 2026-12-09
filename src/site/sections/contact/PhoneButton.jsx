import { buttonVariants } from '@/components/ui/button.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'

/** Przycisk „Zadzwoń” z pierwszym telefonem szkoły (sekcje Contact i CourseContact). */
export default function PhoneButton() {
  return (
    <a href={PHONES[0].href} className={cn(buttonVariants({ variant: 'outline' }))}>
      Zadzwoń: {PHONES[0].label}
    </a>
  )
}
