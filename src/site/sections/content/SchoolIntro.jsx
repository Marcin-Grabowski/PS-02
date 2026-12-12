import peopleTeamColorSwatches from '@/assets/images/people-team-color-swatches.png'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import { ABOUT_PATH } from '@/site/routes.js'

const ITEMS = [
  'Uczą doświadczeni praktycy: graficy, programiści, poligrafowie i projektanci.',
  'Programy uwzględniają wymagania pracodawców.',
  'Dyplom kursu rocznego jest polsko-angielski, z hologramem, i nie wymaga tłumaczenia przysięgłego.',
]

/**
 * Figma: Section / School introduction (Section / Media split, media=left, content=list).
 * Przycisk „Poznaj szkołę” prowadzi na podstronę O szkole (ABOUT_PATH).
 */
export default function SchoolIntro() {
  return (
    <MediaSplit
      id="school-intro"
      image={peopleTeamColorSwatches}
      badge="Publishing School"
      title="Uczymy praktycznie, od pierwszych zajęć"
      description="Od 1998 roku przygotowujemy do pracy w zawodach graficznych. Nie prowadzimy wykładów: na każdych zajęciach pracujesz w programie nad konkretnym projektem."
      items={ITEMS}
      cta={{ label: 'Poznaj szkołę', href: ABOUT_PATH }}
    />
  )
}
