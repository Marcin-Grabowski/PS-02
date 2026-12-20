// Zdjęcie z Figmy (media/classroom-coding-lecture, unsplash:MWdcDtDTq9E) to podgląd Unsplash+ ze znakiem wodnym, więc tymczasowo
// stoi tu zdjęcie sali, które już jest w repo. Do podmiany, gdy będzie licencja albo inne zdjęcie.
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
 * Figma: Section / School introduction na podstronie Dofinansowanie (Section / Media split, media=left,
 * content=list). Plakietka w makiecie to „Default” (tekst zastępczy), więc „Publishing School”.
 *
 * Do potwierdzenia ze szkołą przed publikacją: opis (z Figmy) powołuje się na RIS, a według Zielonej Linii
 * (stan na 10.12.2025) od 2026 r. jego rolę przejmuje Baza Usług Rozwojowych (BUR). Obecny stan niesprawdzony.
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
