/** `srcSet` of the AVIF variants of a hero photo: 800 and 1200 px plus the full width `width` (no upscaling). */
export const avifSrcSet = (small, medium, full, width) => `${small} 800w, ${medium} 1200w, ${full} ${width}w`

/** `sizes` for a hero photo: from lg the frame is 578 × 576 px, but object-cover scales a 16:9 photo to 1024 px wide
 * to fill its height; full width below. */
export const HERO_SIZES = '(min-width: 1024px) 1024px, 100vw'
