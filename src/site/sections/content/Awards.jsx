import orlyEdukacjiLogo from '@/assets/o-szkole/awards-orly-edukacji.png'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'

const ITEMS = [
  'Orły Edukacji: 2019, 2020, 2021, 2022, 2023, 2024 i 2025',
  'Rekomendacja Kancelarii Senatu',
]

/**
 * Figma: Section / Awards (Section / Media split, media=left, content=list). Zamiast zdjęcia jest logo
 * Orły Edukacji (media/awards-orly-edukacji) na ciemnym tle #1f1d1e (w Figmie literał, bez zmiennej).
 * Logo ma 360 × 242 px w ramce 624 × 468 z odsunięciem 104 / 115 / 122 / 149 px (góra / prawo / dół /
 * lewo), tu w procentach szerokości ramki, żeby układ skalował się razem z kolumną. Logo jest ozdobne
 * (alt pusty), bo nazwa nagrody jest w nagłówku i na liście. Plakietka w Figmie ma tekst zastępczy
 * „Default”, więc jako etykieta jest „Nagrody”. Kolumna z tekstem ma tu padding 32 px, nie 24 px.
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
