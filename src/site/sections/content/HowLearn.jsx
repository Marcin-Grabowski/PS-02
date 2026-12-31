import computerIcon from '@/assets/icons/computer.svg'
import designServicesIcon from '@/assets/icons/design-services.svg'
import workIcon from '@/assets/icons/work.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { CardFeature } from '@/components/ui/card/card-feature.jsx'

const FEATURES = [
  {
    icon: computerIcon,
    title: 'Praca w programie',
    description:
      'Od pierwszych zajęć ćwiczysz w programie, którego dotyczy kurs, np. w Figmie, Blenderze albo InDesignie.',
  },
  {
    icon: designServicesIcon,
    title: 'Zadania projektowe',
    description:
      'Każde narzędzie od razu wykorzystujesz w zadaniu: plakacie, stronie www, modelu 3D albo składzie publikacji.',
  },
  {
    icon: workIcon,
    title: 'Przykłady z zawodu',
    description: 'Prowadzący pokazują na przykładach z pracy, do czego służy to, czego się uczysz.',
  },
]

/**
 * Figma: Section / Teaching approach (Section / Cards: cards=feature, 3 columns): badge, heading, lead and three
 * Card / Feature cards (CardFeature in code). Padding from Figma: 96 px top, 48 px bottom (from lg), below that as
 * in other sections. There is no mobile version in Figma, so from lg the cards are in three columns, stacked
 * below.
 */
export default function HowLearn() {
  return (
    <section
      aria-labelledby="how-learn-title"
      className="section-gutter flex flex-col items-center py-12 lg:pt-24"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" color="neutral">
            Jak uczymy
          </Badge>
          <h2 id="how-learn-title" className="max-w-210.5 text-h2 max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)">
            Uczysz się, pracując nad projektami
          </h2>
          <p className="max-w-156 text-body-md">
            Na zajęciach pracujesz w programach graficznych i wykonujesz zadania związane z tematem
            kursu. W Krakowie zajęcia odbywają się na komputerach Mac, a online uczysz się na własnym
            komputerze PC lub Mac.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex">
              <CardFeature {...feature} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
