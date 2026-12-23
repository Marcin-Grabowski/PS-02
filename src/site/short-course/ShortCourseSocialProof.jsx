import alarmIcon from '@/assets/icons/alarm-24.svg'
import calendarIcon from '@/assets/icons/calendar-month.svg'
import paymentsIcon from '@/assets/icons/payments.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import SocialProof from '@/site/sections/proof/SocialProof.jsx'

// Figma: Section / Social proof (6511:50446). In the mockup all four cards have the default globe icon, so the icons
// matched to the content are temporary, to be confirmed with the designer. Card texts are in `course.proof`.
const ICONS = [alarmIcon, calendarIcon, paymentsIcon, workspacePremiumIcon]

/** Figma: Section / Social proof on the short course page (between the Hero and the anchor menu). */
export default function ShortCourseSocialProof({ course }) {
  return <SocialProof items={course.proof.map((item, index) => ({ ...item, icon: ICONS[index] }))} />
}
