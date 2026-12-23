import { cn } from '@/lib/utils'

/**
 * Icon from Figma (Icon component, 24 px by default): an SVG file as a mask, the color comes from the parent's
 * text (`bg-current`), like "color/icon/*" in Figma.
 */
export function Icon({ src, size = 24, className, ...props }) {
  // The quotes are required: Vite inlines small SVGs as data URIs containing spaces.
  const mask = `url("${src}")`
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block shrink-0 bg-current mask-contain mask-center mask-no-repeat', className)}
      style={{ width: size, height: size, maskImage: mask, WebkitMaskImage: mask }}
      {...props}
    />
  )
}
