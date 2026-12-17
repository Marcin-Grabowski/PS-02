import historyIcon from '@/assets/icons/history.svg'
import topicIcon from '@/assets/icons/topic.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import computerIcon from '@/assets/icons/computer.svg'
import { CardStat } from '@/components/ui/card/card-stat.jsx'

const STATS = [
  { icon: historyIcon, title: '28 lat', description: 'Uczymy grafiki od 1998 roku' },
  { icon: topicIcon, title: 'Orły Edukacji', description: '7 lat z rzędu, od 2019 roku' },
  {
    icon: workspacePremiumIcon,
    title: 'Status słuchacza',
    description: 'Honorują go ZUS i urzędy pracy',
  },
  { icon: computerIcon, title: '11 rat 0%', description: 'Płatność za kurs roczny' },
]

/**
 * Figma: Section / Social proof (ciemny gradient, cztery karty Card / Highlight, w kodzie CardStat).
 * Mobile (Figma 7017:91949): jedna kolumna, padding sekcji 32 px i odstęp między kartami 12 px; od `sm` jak desktop.
 * `items` to lista { icon, title, description }; bez niej sekcja pokazuje treść ze strony głównej.
 * `category` to kolor ikon (kategoria kursu rocznego); bez niej kolor marki.
 */
export default function SocialProof({ items = STATS, category }) {
  return (
    <section className="section-gutter bg-brand-gradient relative flex flex-col items-center gap-6 overflow-hidden py-8 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-64.73px] -left-11.75 size-55.5 rounded-full bg-decoration-primary opacity-20 blur-2xl"
      />
      <ul className="section-container relative grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 sm:gap-y-6 lg:grid-cols-4">
        {items.map(({ icon, title, description }) => (
          <li key={title} className="flex">
            <CardStat
              background="on-gradient"
              category={category}
              icon={icon}
              compactOnMobile
              title={title}
              description={description}
              className="w-full"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
