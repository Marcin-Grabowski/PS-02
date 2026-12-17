import { StickyCta } from '@/components/ui/sticky-cta.jsx'
import { useElementVisible } from '@/hooks/useElementVisible.js'
import { cn } from '@/lib/utils'

/**
 * Pasek zapisu na stronach kursów: przypięty do dołu okna poniżej `lg`. Znika, gdy widać formularz
 * (`invisible`, więc nie łapie fokusu). Miejsce na pasek w stopce i przy przewijaniu rezerwuje index.css.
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
