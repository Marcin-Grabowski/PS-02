import { cn } from '@/lib/utils'

/**
 * Ikona z Figmy (komponent Icon, domyślnie 24 px): plik SVG jako maska,
 * kolor bierze z tekstu rodzica (`bg-current`), tak jak „color/icon/*” w Figmie.
 */
export function Icon({ src, size = 24, className, ...props }) {
  // Cudzysłów jest konieczny: małe SVG Vite wstawia jako data URI ze spacjami.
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
