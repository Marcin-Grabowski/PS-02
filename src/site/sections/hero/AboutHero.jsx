import checkIcon from '@/assets/icons/check.svg'
// Note: this is an Unsplash+ preview ("Unsplash+" watermark, source unsplash:MWdcDtDTq9E from the mockup). Before
// publishing replace both files (.jpg and .avif) with a licensed original of the same proportions (987 × 1439).
import studentsMediaAvif from '@/assets/about/students-group-laptop.avif'
import studentsMedia from '@/assets/about/students-group-laptop.jpg'
import { Icon } from '@/components/ui/icon.jsx'
import SplitHero from '@/site/sections/hero/SplitHero.jsx'

const TITLE = 'Uczymy grafiki komputerowej od 1998 roku'
const LEAD =
  'Jesteśmy szkołą grafiki komputerowej w Krakowie. Uczymy wyłącznie praktycznie, bez wykładów: grafiki 3D, web designu, DTP i grafiki reklamowej.'
const FEATURES = [
  'Naukę prowadzą doświadczeni graficy, programiści i poligrafowie',
  'Uczysz się w grupie od 10 do 12 osób',
  'Wpis do RSPO (nr 277460) i Rejestru Instytucji Szkoleniowych WUP',
]

// Crop from the mockup: the lower part of the frame with students and a laptop.
const IMAGE = {
  src: studentsMedia,
  avif: `${studentsMediaAvif} 987w`,
  width: '987',
  height: '1439',
  imgClassName: 'object-[50%_73%]',
}

/**
 * Figma: Section / Hero — Kim jesteśmy: heading, lead and three bullets with a tick, without badge, buttons or
 * price. The layout is in SplitHero.
 */
export default function AboutHero() {
  return (
    <SplitHero id="about-hero-title" className="pb-12" title={TITLE} lead={LEAD} image={IMAGE}>
      <ul className="flex flex-col text-foreground">
        {FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-1 py-1">
            <Icon src={checkIcon} className="text-icon-brand" />
            <span className="min-w-0 flex-1 text-body-md">{feature}</span>
          </li>
        ))}
      </ul>
    </SplitHero>
  )
}
