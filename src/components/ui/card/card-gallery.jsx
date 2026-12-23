import { cn } from '@/lib/utils'

/**
 * Card/gallery from Figma (Section / Cards: cards=gallery): a graduate's work (256 px image at full width, 24 px
 * corners) and a one-line caption: author on the left, major on the right (caption).
 * - `image` is the file URL, and `alt` describes the work (it is content, not decoration, so it is not empty);
 * - `author` (e.g. "Natalia S.") and `course` form the caption; `courseFirst` puts the major on the left and the
 *   author on the right (gallery on the Prace absolwentów page). Figma truncates them with an ellipsis, here the
 *   caption wraps to a second line so nothing disappears on a narrow screen.
 * Figma has two variants (Property 1=Course and Variant2, without state names): in Course the card has shadow/sm
 * and a 4 px top offset (`mt-1`), in Variant2 shadow/md (shadow/lg in code) and sits 4 px higher (`pt-0`, `pb-1`).
 * I read this as the hover state (`hover:shadow-lg hover:-translate-y-1`), as in CardCourse and CardReview; Figma
 * has no state name, so this needs confirming with the designer. The card's overflow clips the caption shadow from
 * Figma, so the code does not have it. The card is a `figure` with `figcaption`; with `onOpen` the whole card is
 * clickable (a button stretched over it) and opens the preview.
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
