import alarmIcon from '@/assets/icons/alarm-24.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import videocamIcon from '@/assets/icons/videocam.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import SocialProof from '@/site/sections/proof/SocialProof.jsx'

// Treść wspólna dla kursów rocznych; `focus` podmienia opis pierwszej karty (domyślny to Web Designer).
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
export default function CourseSocialProof({ focus }) {
  const items = focus ? [{ ...ITEMS[0], description: focus }, ...ITEMS.slice(1)] : ITEMS
  return <SocialProof items={items} />
}
