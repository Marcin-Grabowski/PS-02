import alarmIcon from '@/assets/icons/alarm-24.svg'
import calendarIcon from '@/assets/icons/calendar-month.svg'
import paymentsIcon from '@/assets/icons/payments.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import SocialProof from '@/site/sections/proof/SocialProof.jsx'

// Figma: Section / Social proof (6511:50446). W makiecie wszystkie cztery karty mają domyślną ikonę globe,
// więc ikony dobrane do treści są tymczasowe, do potwierdzenia z projektantem. Kwota ma niełamliwą spację (U+00A0).
const ITEMS = [
  { icon: alarmIcon, title: '14 godz. dyd.', description: 'Jedna godzina trwa 45 minut' },
  { icon: calendarIcon, title: '3 dni zajęć', description: 'Pracujesz we własnym Blenderze' },
  { icon: paymentsIcon, title: '880 zł', description: 'Cena brutto za cały kurs' },
  { icon: workspacePremiumIcon, title: 'Certyfikat ukończenia', description: 'Z hologramem Publishing School' },
]

/** Figma: Section / Social proof na podstronie kursu krótkiego (między Hero a menu kotwic). */
export default function ShortCourseSocialProof() {
  return <SocialProof items={ITEMS} />
}
