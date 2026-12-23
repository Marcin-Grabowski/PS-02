import { useId } from 'react'
import figma from '@/assets/apps/figma.svg'
import illustratorBg from '@/assets/apps/illustrator-bg.svg'
import illustratorMark from '@/assets/apps/illustrator-mark.svg'
import indesign from '@/assets/apps/indesign.svg'
import photoshopBg from '@/assets/apps/photoshop-bg.svg'
import photoshopMark from '@/assets/apps/photoshop-mark.svg'

// Figma: Adobe Apps (48 px icon in a 32 px box). Photoshop and Illustrator are two layers in Figma (background and
// letters), and the positions in % come from the component, so they scale with the box. In the mockup all four tiles
// are an unfilled "InDesign"; the programs are chosen to match the course departments (web, graphics, DTP).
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
 * Figma: Section / Hero, the "Logos" block: a caption and a grid of app tiles (Background=Logo tile), 4 in a row
 * from `md`, 2 when narrower. Icons are decorative (alt=""), because the program name is next to them.
 *
 * Below `sm` (Figma 9193:34819) four icon-only tiles sit in one row, spread across the full width, and the caption
 * is left aligned. The program name stays for screen readers.
 */
export default function AppLogoGrid() {
  const captionId = useId()

  return (
    <div className="flex w-full flex-col items-center gap-2 max-sm:items-start max-sm:gap-3">
      <p id={captionId} className="text-center text-body-md text-muted-foreground max-sm:text-left">
        Pracujesz w programach, których używa branża
      </p>
      <ul
        aria-labelledby={captionId}
        className="grid w-full max-w-210.5 grid-cols-2 gap-4 max-sm:flex max-sm:justify-between max-sm:gap-2 md:grid-cols-4"
      >
        {APPS.map(({ name, layers }) => (
          <li
            key={name}
            className="flex items-center justify-center gap-3 rounded-xl border border-border bg-card p-4 max-sm:p-3"
          >
            <span className="relative size-8 shrink-0">
              {layers.map(({ src, className }) => (
                <img key={src} src={src} alt="" className={`absolute max-w-none ${className}`} />
              ))}
            </span>
            <span className="text-body-md font-medium text-foreground max-sm:sr-only">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
