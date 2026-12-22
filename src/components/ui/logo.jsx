import { cn } from '@/lib/utils'
import cyan from '@/assets/images/logo-cyan.svg'
import lime from '@/assets/images/logo-lime.svg'
import magenta from '@/assets/images/logo-magenta.svg'
import text from '@/assets/images/logo-text.svg'

/** Elementy logo z Figmy: plik SVG i jego położenie w ramce (marginesy w % góra, prawo, dół, lewo). */
const PARTS = [
  { src: magenta, inset: 'inset-[1.67%_84.42%_46.91%_0.45%]' },
  { src: lime, inset: 'inset-[29.82%_69.28%_26.97%_17.33%]' },
  { src: cyan, inset: 'inset-[62%_83.11%_1.32%_6.32%]' },
  { src: text, inset: 'inset-[14.68%_0.39%_14.1%_35.65%]' },
]

/**
 * Logo Publishing School z Figmy (komponent logo): cztery pliki SVG ułożone w ramce o proporcji 10:3.
 * Rozmiar ustawia rodzic, np. `h-12 w-40` (stopka mobile) albo `h-16 w-[214.4px]` (stopka desktop).
 */
export function Logo({ className, ...props }) {
  return (
    <a
      href="/"
      data-slot="logo"
      aria-label="Publishing School, strona główna"
      className={cn(
        'relative block shrink-0 overflow-clip rounded-xs outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
      {...props}
    >
      {PARTS.map(({ src, inset }) => (
        <span key={src} className={cn('absolute', inset)}>
          <img src={src} alt="" className="block size-full max-w-none" />
        </span>
      ))}
    </a>
  )
}
