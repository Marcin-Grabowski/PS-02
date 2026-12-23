import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

/**
 * Figma: Sticky CTA / Mobile (7055:36704). Sign-up bar: price (and optionally `note` under it) on the left,
 * "Zapisz się" on the right. The bar does not pin itself to the screen; the place of use decides its position
 * (`className`).
 */
function StickyCta({ price, note, href, className }) {
  return (
    <div data-slot="sticky-cta" className={cn('flex w-full items-center gap-3 border-t border-border bg-page px-5 py-3 shadow-sm', className)}>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-body-md font-semibold text-foreground">{price}</p>
        {note && <p className="text-xs text-muted-foreground">{note}</p>}
      </div>
      <a href={href} className={buttonVariants()}>
        Zapisz się
      </a>
    </div>
  )
}

export { StickyCta }
