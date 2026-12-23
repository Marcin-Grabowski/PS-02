import { buttonVariants } from '@/components/ui/button.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'

/**
 * Shared parts of the CTA final section variants from Figma (CtaFinal: Dark, CtaBanner: Business banner), so the
 * button and glow have a single source.
 */

/**
 * A link button; without `href` it is disabled (the target page does not exist yet). `cn` is required: it merges
 * conflicting classes from buttonVariants (e.g. border-transparent and the border color), as the Button component
 * does.
 */
export function CtaAction({ label, href, variant }) {
  return (
    <a {...linkProps(href)} className={cn(buttonVariants({ variant }))}>
      {label}
    </a>
  )
}

/**
 * Figma: decoration-top, a blurred magenta glow in the top left corner of the dark background. The parent must
 * have `relative` and `overflow-hidden`, and the content next to it `relative`, so it sits above the glow.
 */
export function CtaGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[-65.2px] -left-11.75 size-55.5 rounded-full bg-decoration-primary opacity-20 blur-2xl"
    />
  )
}
