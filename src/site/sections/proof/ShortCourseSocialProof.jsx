import alarmIcon from '@/assets/icons/alarm-24.svg'
import calendarIcon from '@/assets/icons/calendar-month.svg'
import paymentsIcon from '@/assets/icons/payments.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import SocialProof from '@/site/sections/proof/SocialProof.jsx'

// Figma: Section / Social proof (6511:50446). W makiecie wszystkie cztery karty mają domyślną ikonę globe,
// więc ikony dobrane do treści są tymczasowe, do potwierdzenia z projektantem. Teksty kart są w `course.proof`.
const ICONS = [alarmIcon, calendarIcon, paymentsIcon, workspacePremiumIcon]

/** Figma: Section / Social proof na podstronie kursu krótkiego (między Hero a menu kotwic). */
export default function ShortCourseSocialProof({ course }) {
  return <SocialProof items={course.proof.map((item, index) => ({ ...item, icon: ICONS[index] }))} />
}
