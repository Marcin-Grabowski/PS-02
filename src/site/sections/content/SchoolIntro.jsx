import schoolIntroTeam from '@/assets/images/school-intro-team.jpg'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import { ABOUT_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const ITEMS = [
  'Uczą doświadczeni praktycy: graficy, programiści, poligrafowie i projektanci.',
  'Programy uwzględniają wymagania pracodawców.',
  'Dyplom kursu rocznego jest polsko-angielski, z hologramem, i nie wymaga tłumaczenia przysięgłego.',
]

/**
 * Figma: Section / School introduction (Section / Media split, media=left, content=list).
 * Przycisk „Zobacz, jak uczymy” prowadzi na podstronę O szkole (ABOUT_PATH).
 * Mobile (Figma 8084:11756): przycisk na całą szerokość.
 */
export default function SchoolIntro() {
  return (
    <MediaSplit
      id="school-intro"
      image={schoolIntroTeam}
      badge="Publishing School"
      title="Uczymy praktycznie, od pierwszych zajęć"
      description="Od 1998 roku przygotowujemy do pracy w zawodach graficznych. Nie prowadzimy wykładów: na każdych zajęciach pracujesz w programie nad konkretnym projektem."
      items={ITEMS}
      cta={{ label: CTA_LABELS.viewTeaching, href: ABOUT_PATH }}
      ctaClassName="max-sm:self-stretch"
    />
  )
}
