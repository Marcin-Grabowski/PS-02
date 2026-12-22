import checkIcon from '@/assets/icons/check.svg'
// Uwaga: to podgląd z Unsplash+ (znak wodny „Unsplash+”, źródło unsplash:MWdcDtDTq9E z makiety). Przed
// publikacją podmienić plik na licencjonowany oryginał o tych samych proporcjach (987 × 1439).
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
 * Figma: Section / Hero — Kim jesteśmy (Section / Hero, wariant split bez badge, przycisków i ceny):
 * nagłówek, lead i trzy punkty z ptaszkiem po lewej, zdjęcie po prawej. Okruszki ma osobna sekcja
 * PageBreadcrumb (jej odstęp 56 px pod paskiem odpowiada przerwie w makiecie), dlatego sekcja nie ma pt.
 * Układ jak CourseHero; kolumna ma w Figmie 468 px wysokości, tu min-h, żeby treść się nie ucinała.
 * Zdjęcie jest ozdobne (alt pusty), kadr z makiety: dolna część kadru z uczniami i laptopem.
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
            {/* Figma: prawy padding 80 px ma tylko nagłówek z leadem, lista punktów jest szersza. */}
            <div className="flex flex-col gap-4 lg:pr-20">
              {/* Mobile: h1 36/44, -0.8 px (jak na stronach kursów); przy 320 px wyrazy mieszczą się w całości. */}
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
          <img
            src={studentsMedia}
            alt=""
            width="987"
            height="1439"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[50%_73%]"
          />
        </div>
      </div>
    </section>
  )
}
