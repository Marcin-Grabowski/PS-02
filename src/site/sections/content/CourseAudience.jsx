import codeXmlIcon from '@/assets/icons/code-xml.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import workIcon from '@/assets/icons/work.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'

// The default content is for the Web Designer course; other courses pass their own lead and cards
// (long-course-content.js and short courses).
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
 * Figma: Section / Audience (8468:15861; the Section / Cards: basic variant, 4 columns, Card in code is CardInfo
 * with a white background).
 * `category` is the icon color (course category); without it, the brand color. Padding from Figma: 160 px top
 * (padding/section/y-under-nav), 48 px bottom. From sm the heading is text-4xl/semibold (36/40), not h2 (40/48)
 * like other sections, because that is how Figma has it.
 * From sm the cards have no background or shadow, a 1 px border and left aligned text (Figma 8468:15861); on
 * mobile they stay white cards with a shadow.
 * Mobile (Figma 8511:2, Section / Audience / Mobile): py-12, text left aligned, eyebrow medium, h2 30/36, 16 px
 * gap between cards.
 * The id "audience" is the target of the first link in the anchor menu (CourseAnchorNav, ShortCourseAnchorNav).
 * From lg the 160 px padding leaves room below the header and menu bar after scrolling to the section (80 + 72 px
 * + 8 px of breathing room); on mobile anchor-top does this. The same section serves annual courses and short
 * ones.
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
