import alarmIcon from '@/assets/icons/alarm-24.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import videocamIcon from '@/assets/icons/videocam.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import SocialProof from '@/site/sections/proof/SocialProof.jsx'

// Treść jest na razie wspólna dla wszystkich czterech kursów rocznych (jak reszta CourseHero).
const ITEMS = [
  { icon: alarmIcon, title: '200 godz. dyd.', description: 'Projektowanie i tworzenie stron' },
  { icon: rocketLaunchIcon, title: 'Od podstaw', description: 'Program dla początkujących' },
  { icon: videocamIcon, title: 'Na żywo', description: 'Online lub w Krakowie' },
  {
    icon: workspacePremiumIcon,
    title: 'Dyplom PL/EN',
    description: 'Suplement i zaświadczenie MEN',
  },
]

/** Figma: Section / Social proof na podstronie kursu rocznego (te same karty co na stronie głównej, inna treść). */
export default function CourseSocialProof({ category }) {
  return <SocialProof items={ITEMS} category={category} />
}
