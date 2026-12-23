import { StickyCta } from '@/components/ui/sticky-cta.jsx'
import { useElementVisible } from '@/hooks/useElementVisible.js'
import { cn } from '@/lib/utils'

/**
 * Sign-up bar on course pages: pinned to the bottom of the window below `lg`. Disappears when the form is visible
 * (`invisible`, so it does not catch focus). index.css reserves room for the bar in the footer and when scrolling.
 */
export default function EnrollmentBar({ price, note }) {
  const formVisible = useElementVisible('enrollment-form')
  return (
    <StickyCta
      price={price}
      note={note}
      href="#enrollment-form"
      className={cn('fixed inset-x-0 bottom-0 z-40 lg:hidden', formVisible && 'invisible')}
    />
  )
}
