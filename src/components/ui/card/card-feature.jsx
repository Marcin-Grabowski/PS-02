import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/**
 * Card / Feature from Figma: icon in a Wrapper (soft, brand, md), title (subtitle/semibold) and description
 * (body/md/regular), all left aligned, in a 1 px border with no background or shadow (Figma 8476:17969). `icon` is
 * an SVG file URL. The title is an h3, so the card belongs in a section with an h2 heading. The parent sets the
 * width.
 */
export function CardFeature({ icon, title, description, className, ...props }) {
  return (
    <div
      data-slot="card-feature"
      className={cn('flex flex-col items-start gap-5 rounded-xl border border-border p-6 text-foreground', className)}
      {...props}
    >
      <Wrapper type="soft" color="brand" size="md">
        <Icon src={icon} />
      </Wrapper>
      <div className="flex flex-col gap-3">
        <h3 className="text-subtitle font-semibold">{title}</h3>
        <p className="text-body-md">{description}</p>
      </div>
    </div>
  )
}
