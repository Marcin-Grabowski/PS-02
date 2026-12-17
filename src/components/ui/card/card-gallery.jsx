import { cn } from '@/lib/utils'

/**
 * Card/gallery z Figmy (Section / Cards: cards=gallery): praca absolwenta (obraz 256 px na całą
 * szerokość, rogi 24 px) i podpis w jednym wierszu: autor po lewej, kierunek po prawej (caption).
 * - `image` to adres pliku, a `alt` opisuje pracę (to treść, nie ozdoba, więc nie jest pusty);
 * - `author` (np. „Natalia S.”) i `course` to podpis; `courseFirst` stawia kierunek po lewej, a autora po
 *   prawej (galeria na podstronie Prace absolwentów). Figma ucina je wielokropkiem, tutaj podpis zawija się
 *   do drugiego wiersza, żeby nic nie znikało przy wąskim ekranie.
 * Figma ma dwa warianty (Property 1=Course i Variant2, bez nazw stanów): w Course karta ma cień
 * shadow/sm i 4 px odstępu u góry (`mt-1`), w Variant2 cień shadow/md (w kodzie shadow/lg) i jest o 4 px wyżej (`pt-0`,
 * `pb-1`). Czytam to jako stan hover (`hover:shadow-lg hover:-translate-y-1`), jak w CardCourse
 * i CardReview; nazwy stanu w Figmie brak, więc do potwierdzenia z projektantem. Cień podpisu
 * z Figmy obcina overflow karty, więc w kodzie go nie ma. Karta to `figure` z `figcaption`; z `onOpen`
 * cała jest klikalna (przycisk rozciągnięty na kartę) i otwiera podgląd.
 */
export function CardGallery({ image, alt, author, course, courseFirst, onOpen, className, ...props }) {
  return (
    <figure
      data-slot="card-gallery"
      className={cn(
        'relative mt-1 flex flex-col overflow-clip rounded-3xl bg-card text-foreground shadow-sm transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      <img
        src={image}
        alt={alt}
        width="640"
        height="427"
        loading="lazy"
        decoding="async"
        className="h-64 w-full shrink-0 object-cover"
      />
      {onOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Powiększ pracę: ${alt} Autor: ${author}, ${course}.`}
          className="absolute inset-0 cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring"
        />
      )}
      <figcaption className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-6 pt-4 pb-6 text-xs">
        <span>{courseFirst ? course : author}</span>
        <span className="text-right">{courseFirst ? author : course}</span>
      </figcaption>
    </figure>
  )
}
