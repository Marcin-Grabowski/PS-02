/** `srcSet` of the AVIF variants of a hero photo: 800 and 1200 px plus the full width `width` (no upscaling). */
export const avifSrcSet = (small, medium, full, width) => `${small} 800w, ${medium} 1200w, ${full} ${width}w`

/** `sizes` for a hero photo: half the window from lg (two columns), full width below. */
export const HERO_SIZES = '(min-width: 1024px) 50vw, 100vw'
