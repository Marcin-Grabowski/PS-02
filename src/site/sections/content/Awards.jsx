import orlyEdukacjiLogo from '@/assets/about/awards-orly-edukacji.png'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

const ITEMS = [
  'Orły Edukacji: 2019, 2020, 2021, 2022, 2023, 2024 i 2025',
  'Rekomendacja Kancelarii Senatu',
]

/**
 * Figma: Section / Awards (Section / Media split, media=left, content=list). Instead of a photo there is the Orły
 * Edukacji logo (media/awards-orly-edukacji) on a dark #1f1d1e background (a literal in Figma, no variable). The
 * logo is 360 × 242 px in a 624 × 468 box, inset 104 / 115 / 122 / 149 px (top / right / bottom / left), expressed
 * here as percentages of the box width, so the layout scales with the column. The logo is decorative (empty alt),
 * because the award name is in the heading and the list. In Figma the badge has the placeholder text "Default", so
 * the label is "Nagrody". The text column has 32 px padding here, not 24 px.
 */
export default function Awards() {
  return (
    <MediaSplit
      image={orlyEdukacjiLogo}
      badge="Nagrody"
      title="Orły Edukacji siedem lat z rzędu"
      description="Tytuł Orły Edukacji otrzymujemy nieprzerwanie od 2019 roku. Pracę szkoły doceniła też Kancelaria Senatu, która wydała nam rekomendację."
      items={ITEMS}
      mediaClassName="bg-[#1f1d1e]"
      imageClassName="object-contain pt-[16.67%] pr-[18.43%] pb-[19.55%] pl-[23.88%]"
      contentClassName="lg:pl-8"
    />
  )
}
