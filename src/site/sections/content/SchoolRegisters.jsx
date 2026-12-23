// The image from Figma (media/classroom-coding-lecture, unsplash:MWdcDtDTq9E) is an Unsplash+ preview with a
// watermark, so for now a classroom photo already in the repo stands here. To be replaced once there is a license or
// another image.
import lectureImage from '@/assets/admissions/people-classroom-lecture.jpg'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import { ABOUT_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const ITEMS = [
  'Status słuchacza honorują ZUS, KRUS i urzędy pracy.',
  'Wystawiamy faktury dla osób prywatnych, firm i sponsorów.',
  'Uczymy praktycznie od 1998 roku.',
]

/**
 * Figma: Section / School introduction on the Dofinansowanie page (Section / Media split, media=left,
 * content=list). The badge in the mockup is "Default" (placeholder text), so "Publishing School".
 *
 * To confirm with the school before publishing: the description (from Figma) refers to RIS, and according to
 * Zielona Linia (as of 10.12.2025) the Baza Usług Rozwojowych (BUR) takes over its role from 2026. Current status
 * not checked.
 */
export default function SchoolRegisters() {
  return (
    <MediaSplit
      image={lectureImage}
      badge="Publishing School"
      title="Szkoła w rejestrach państwowych"
      description="Publishing School jest w Rejestrze Szkół i Placówek Oświatowych (nr 277460) i w Rejestrze Instytucji Szkoleniowych WUP w Krakowie (nr 2.12/00188/2021). Wpis do RIS ułatwia uzyskanie dofinansowania."
      items={ITEMS}
      cta={{ label: CTA_LABELS.viewTeaching, href: ABOUT_PATH }}
    />
  )
}
