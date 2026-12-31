import checkIcon from '@/assets/icons/check.svg'
// Note: this is an Unsplash+ preview ("Unsplash+" watermark, source unsplash:MWdcDtDTq9E from the mockup). Before
// publishing replace both files (.jpg and .avif) with a licensed original of the same proportions (987 × 1439).
import studentsMediaAvif from '@/assets/about/students-group-laptop.avif'
import studentsMedia from '@/assets/about/students-group-laptop.jpg'
import { Icon } from '@/components/ui/icon.jsx'

const TITLE = 'Uczymy grafiki komputerowej od 1998 roku'
const LEAD =
  'Jesteśmy szkołą grafiki komputerowej w Krakowie. Uczymy wyłącznie praktycznie, bez wykładów: grafiki 3D, web designu, DTP i grafiki reklamowej.'
const FEATURES = [
  'Naukę prowadzą doświadczeni graficy, programiści i poligrafowie',
  'Uczysz się w grupie od 10 do 12 osób',
  'Wpis do RSPO (nr 277460) i Rejestru Instytucji Szkoleniowych WUP',
]

/**
 * Figma: Section / Hero — Kim jesteśmy (Section / Hero, split variant without badge, buttons or price): heading,
 * lead and three bullets with a tick on the left, image on the right. Breadcrumbs are a separate PageBreadcrumb
 * section (its 56 px gap under the bar matches the gap in the mockup), so the section has no pt.
 * Layout as in CourseHero; in Figma the column is 468 px high, here min-h, so the content is not clipped.
 * The image is decorative (empty alt), crop from the mockup: the lower part of the frame with students and a
 * laptop.
 */
export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-title"
      className="section-gutter flex flex-col items-center pb-12 lg:pb-24"
    >
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center gap-6 py-8 max-sm:pt-0 lg:min-h-117 lg:pr-8">
          <div className="flex w-full flex-col gap-6 text-foreground">
            {/* Figma: only the heading and lead have 80 px right padding, the bullet list is wider. */}
            <div className="flex flex-col gap-4 lg:pr-20">
              {/* Mobile: h1 36/44, -0.8 px (as on course pages); at 320 px words fit whole. */}
              <h1 id="about-hero-title" className="text-h1 wrap-break-word max-sm:text-(length:--text-h1-mobile) max-sm:leading-(--text-h1-mobile--line-height) max-sm:tracking-(--text-h1-mobile--letter-spacing)">
                {TITLE}
              </h1>
              <p className="text-body-md">{LEAD}</p>
            </div>

            <ul className="flex flex-col">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-1 py-1">
                  <Icon src={checkIcon} className="text-icon-brand" />
                  <span className="min-w-0 flex-1 text-body-md">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative aspect-4/3 self-center overflow-hidden lg:aspect-auto lg:min-h-117 lg:self-stretch rounded-3xl shadow-md">
          <picture>
            <source srcSet={studentsMediaAvif} type="image/avif" />
            <img
              src={studentsMedia}
              alt=""
              width="987"
              height="1439"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-[50%_73%]"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
