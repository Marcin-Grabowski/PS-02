import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

/**
 * Figma: Sticky CTA / Mobile (7055:36704). Pasek zapisu: cena po lewej, „Zapisz się” po prawej.
 * Sam pasek nie jest przypięty do ekranu; o pozycji decyduje miejsce użycia (`className`).
 */
function StickyCta({ price, href, className }) {
  return (
    <div className={cn('flex w-full items-center gap-3 border-t border-border bg-page px-5 py-3 shadow-sm', className)}>
      <p className="min-w-0 flex-1 text-body-md font-semibold text-foreground">{price}</p>
      <a href={href} className={cn(buttonVariants(), 'font-medium')}>
        Zapisz się
      </a>
    </div>
  )
}

export { StickyCta }
