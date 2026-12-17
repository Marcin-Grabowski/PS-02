import { useId } from 'react'
import figma from '@/assets/apps/figma.svg'
import illustratorBg from '@/assets/apps/illustrator-bg.svg'
import illustratorMark from '@/assets/apps/illustrator-mark.svg'
import indesign from '@/assets/apps/indesign.svg'
import photoshopBg from '@/assets/apps/photoshop-bg.svg'
import photoshopMark from '@/assets/apps/photoshop-mark.svg'
import { cn } from '@/lib/utils'

// Figma: Adobe Apps (ikona 48 px w ramce 32 px). Photoshop i Illustrator to w Figmie dwie warstwy (tło
// i litery), a położenia w % są z komponentu, więc skalują się razem z ramką. W makiecie wszystkie cztery
// kafelki to niewypełniony „InDesign”; programy dobrane pod działy kursów (web, grafika, DTP).
const TILE_BG = 'left-[6.25%] top-[6.25%] w-[87.5%]'
const APPS = [
  {
    name: 'Photoshop',
    layers: [
      { src: photoshopBg, className: TILE_BG },
      { src: photoshopMark, className: 'left-1/4 top-[51.35%] w-[52.59%] -translate-y-1/2' },
    ],
  },
  {
    name: 'Illustrator',
    layers: [
      { src: illustratorBg, className: TILE_BG },
      { src: illustratorMark, className: 'left-[24.31%] top-[49.35%] w-[48.47%] -translate-y-1/2' },
    ],
  },
  { name: 'InDesign', layers: [{ src: indesign, className: 'inset-0 size-full' }] },
  { name: 'Figma', layers: [{ src: figma, className: 'left-1/4 top-[12.5%] w-1/2' }] },
]

/**
 * Figma: Section / Hero, blok „Logos”: podpis i siatka kafelków aplikacji (Background=Logo tile),
 * 4 w rzędzie od `md`, węziej po 2; poniżej 375 px ikona stoi nad nazwą, żeby nazwa mieściła się w
 * kafelku. Ikony są ozdobne (alt=""), bo obok jest nazwa programu.
 *
 * `compactMobile` (Figma 9193:34819): poniżej `sm` cztery kafelki z samą ikoną w jednym rzędzie, rozsunięte na
 * całą szerokość, a podpis do lewej. Nazwa programu zostaje dla czytników ekranu.
 */
export default function AppLogoGrid({ compactMobile = false }) {
  const captionId = useId()

  return (
    <div className={cn('flex w-full flex-col items-center gap-2', compactMobile && 'max-sm:items-start max-sm:gap-3')}>
      <p id={captionId} className={cn('text-center text-body-md text-muted-foreground', compactMobile && 'max-sm:text-left')}>
        Pracujesz w programach, których używa branża
      </p>
      <ul
        aria-labelledby={captionId}
        className={cn(
          'grid w-full max-w-210.5 grid-cols-2 gap-4 md:grid-cols-4',
          compactMobile && 'max-sm:flex max-sm:justify-between max-sm:gap-2',
        )}
      >
        {APPS.map(({ name, layers }) => (
          <li
            key={name}
            className={cn(
              'flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-4 min-[375px]:flex-row min-[375px]:gap-3',
              compactMobile && 'max-sm:p-3',
            )}
          >
            <span className="relative size-8 shrink-0">
              {layers.map(({ src, className }) => (
                <img key={src} src={src} alt="" className={`absolute max-w-none ${className}`} />
              ))}
            </span>
            <span className={cn('text-body-md font-medium text-foreground', compactMobile && 'max-sm:sr-only')}>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
