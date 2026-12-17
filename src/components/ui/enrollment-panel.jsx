import { useState } from 'react'
import { Icon } from '@/components/ui/icon.jsx'
import { Select } from '@/components/ui/select.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { cn } from '@/lib/utils'
import checkIcon from '@/assets/icons/check.svg'

/**
 * Figma: Enrollment / Panel (path=roczne | krotkie) na ciemnym tle. Zakładki przełączają ścieżkę zapisu:
 * po lewej tytuł, opis i lista kroków z ptaszkami, po prawej zdjęcie 4:3 (w Figmie 624 × 468 px).
 * Od `lg` dwie kolumny, na mobile tekst, a pod nim zdjęcie. Tytuł ścieżki to h3, więc komponent
 * wchodzi do sekcji z nagłówkiem h2. Kroki mają numer w treści („01. …”), dlatego to lista nieuporządkowana
 * (jak w Figmie), a nie <ol>: czytnik nie odczytuje numeru dwa razy.
 * Bez `steps` to Figma: Funding / Paths panel (sam tytuł i opis, 32 px odstępu od zdjęcia).
 * - `tabsSurface` (domyślnie „dark”): wygląd zakładek. „light” to nowe Tabs na wspólnej powierzchni
 *   magenta/100, którego używa Funding paths także na ciemnym tle;
 * - `paths`: lista { value, tab, title, description, steps, image }; `steps` to teksty albo elementy
 *   (np. z ContactLink do e-maila; lista jest stała, więc kluczem jest indeks), a `image`
 *   to { src, width, height } (zdjęcie ozdobne, alt pusty);
 * - `mobileSelect`: poniżej `sm` zamiast zakładek lista wyboru (Select variant="pill", jak w FilteredList), 16 px nad
 *   tytułem ścieżki, a tytuł w body/md/semibold (Figma: Funding / Mobile path picker).
 */
export function EnrollmentPanel({ paths, tabsLabel = 'Ścieżka zapisu', tabsSurface = 'dark', mobileSelect = false, className }) {
  const [active, setActive] = useState(paths[0].value)

  return (
    <Tabs
      data-slot="enrollment-panel"
      surface={tabsSurface}
      value={active}
      onValueChange={setActive}
      className={cn('w-full items-center gap-8', mobileSelect && 'max-sm:gap-4', className)}
    >
      <TabsList aria-label={tabsLabel} className={mobileSelect ? 'max-sm:hidden' : undefined}>
        {paths.map(({ value, tab }) => (
          <TabsTrigger key={value} value={value}>
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
      {mobileSelect && (
        <Select
          variant="pill"
          aria-label={tabsLabel}
          options={paths.map(({ tab }) => tab)}
          value={paths.find((path) => path.value === active).tab}
          onChange={(event) => setActive(paths.find((path) => path.tab === event.target.value).value)}
          className="sm:hidden"
        />
      )}

      {paths.map(({ value, title, description, steps, image }) => (
        <TabsContent key={value} value={value} className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
          <div className={cn('flex flex-col justify-center gap-4 self-center text-white', !steps && 'lg:pr-8')}>
            <div className="flex flex-col gap-4">
              <h3 className={cn('text-h4', mobileSelect && 'max-sm:text-body-md max-sm:font-semibold')}>{title}</h3>
              <p className="text-body-md">{description}</p>
            </div>
            {steps && (
              <ul className="flex flex-col">
                {steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-1 py-1">
                    <Icon src={checkIcon} className="text-white" />
                    <span className="min-w-0 flex-1 text-body-md">{step}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
            <img
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
