/** `srcSet` wariantów AVIF zdjęcia hero: 800 i 1200 px oraz pełna szerokość `width` (bez powiększania). */
export const avifSrcSet = (small, medium, full, width) => `${small} 800w, ${medium} 1200w, ${full} ${width}w`

/** `sizes` dla zdjęcia hero: od lg połowa okna (dwie kolumny), niżej cała szerokość. */
export const HERO_SIZES = '(min-width: 1024px) 50vw, 100vw'
