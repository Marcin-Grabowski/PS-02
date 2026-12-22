import codeXmlIcon from '@/assets/icons/code-xml.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import workIcon from '@/assets/icons/work.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'

// Domyślna treść jest na razie wspólna dla wszystkich czterech kursów rocznych (jak reszta CourseHero);
// zmienia się tylko nazwa kursu w nagłówku. Kurs krótki przekazuje własny lead i karty.
const LEAD =
  'Dla osób, które zaczynają projektować strony lub chcą uporządkować samodzielnie zdobytą wiedzę. Kierunkowych programów uczymy od podstaw.'
const AUDIENCE = [
  {
    icon: rocketLaunchIcon,
    title: 'Zaczynasz od zera',
    description: 'Poznajesz podstawy projektowania oraz narzędzia do tworzenia stron.',
  },
  {
    icon: screenshotMonitorIcon,
    title: 'Chcesz projektować interfejsy',
    description: 'Pracujesz nad układem, czytelnością i interaktywnymi prototypami.',
  },
  {
    icon: codeXmlIcon,
    title: 'Chcesz samodzielnie budować strony',
    description: 'Poznajesz CMS, narzędzia no-code i podstawy HTML oraz CSS.',
  },
  {
    icon: workIcon,
    title: 'Chcesz zebrać prace w portfolio',
    description: 'Wykorzystujesz projekty z zajęć do prezentacji swoich umiejętności.',
  },
]

/**
 * Figma: Section / Audience (8468:15861; wariant Section / Cards: basic, 4 kolumny, Card w kodzie to CardInfo
 * z tłem white).
 * `category` to kolor ikon (kategoria kursu); bez niej kolor marki. Padding z Figmy: góra 160 px (padding/section/y-under-nav), dół 48 px. Od sm nagłówek
 * ma styl text-4xl/semibold (36/40), a nie h2 (40/48) jak pozostałe sekcje, bo tak jest w Figmie.
 * Od sm karty są bez tła i cienia, z ramką 1 px i tekstem do lewej (Figma 8468:15861); mobile zostaje białą kartą z cieniem.
 * Mobile (Figma 8511:2, Section / Audience / Mobile): py-12, tekst do lewej, nadtytuł medium, h2 30/36,
 * odstęp między kartami 16 px.
 * id „dla-kogo” to cel pierwszego linku w menu kotwic (CourseAnchorNav, ShortCourseAnchorNav). Od lg padding
 * 160 px zostawia po przewinięciu do sekcji miejsce pod nagłówkiem i paskiem menu (80 + 72 px + 8 px oddechu);
 * na mobile robi to anchor-top. Ta sama sekcja służy kursom rocznym (domyślny `lead` i `items`) i krótkim.
 */
export default function CourseAudience({ title, category, lead = LEAD, items = AUDIENCE }) {
  return (
    <section
      id="audience"
      aria-labelledby="course-audience-title"
      className="section-gutter flex flex-col items-center pt-12 pb-12 anchor-top-28 lg:anchor-top-0 lg:pt-40"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex w-full flex-col items-start gap-4 text-foreground sm:items-center sm:text-center">
          <Badge variant="ghost" color="neutral">
            Dla kogo
          </Badge>
          <h2 id="course-audience-title" className="max-w-210.5 text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-4xl sm:tracking-normal">
            Dla kogo jest kurs {title}?
          </h2>
          <p className="max-w-156 text-body-md">{lead}</p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.title} className="flex">
              <CardInfo background="white" category={category} {...item} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
