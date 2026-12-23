import { useState } from 'react'
import { Icon } from '@/components/ui/icon.jsx'
import { Select } from '@/components/ui/select.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { cn } from '@/lib/utils'
import checkIcon from '@/assets/icons/check.svg'

/**
 * Figma: Enrollment / Panel (path=roczne | krotkie) on a dark background. Tabs switch the sign-up path: title,
 * description and a checklist of steps on the left, a 4:3 photo on the right (624 × 468 px in Figma). Two columns
 * from `lg`, on mobile the text with the photo below. The path title is an h3, so the component belongs in a
 * section with an h2 heading. The steps have their number in the text ("01. …"), so the list is unordered (as in
 * Figma), not an <ol>: screen readers do not read the number twice.
 * Without `steps` it is Figma: Funding / Paths panel (title and description only, 32 px from the photo).
 * - `tabsSurface` (default "dark"): tab appearance. "light" is the new Tabs on a shared magenta/100 surface, which
 *   Funding paths uses even on a dark background;
 * - `paths`: a list of { value, tab, title, description, steps, image }; `steps` are strings or elements (e.g.
 *   with a ContactLink to an e-mail; the list is static, so the index is the key), and `image` is { src, width,
 *   height } (decorative photo, empty alt);
 * - `mobileSelect`: below `sm` a select replaces the tabs (Select variant="pill", as in FilteredList), 16 px above
 *   the path title, and the title is body/md/semibold (Figma: Funding / Mobile path picker).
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
