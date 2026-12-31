import { HERO_SIZES } from '@/lib/avif.js'
import { cn } from '@/lib/utils'

/**
 * Hero image, shared by all heroes with a picture: 4:3 below the content, from `lg` a fixed 578 px high (the home
 * hero at 1440 px) whatever the height of the text column, without a shadow. The image is decorative (empty alt).
 * `avif` is an optional `srcSet` of AVIF variants, and `src` is then the fallback.
 */
export default function HeroImage({ src, avif, width, height, className, imgClassName }) {
  return (
    <div className={cn('relative aspect-4/3 self-center overflow-hidden rounded-3xl lg:aspect-auto lg:h-144.5', className)}>
      <picture className="contents">
        {avif && <source type="image/avif" srcSet={avif} sizes={HERO_SIZES} />}
        <img
          src={src}
          alt=""
          width={width}
          height={height}
          fetchPriority="high"
          className={cn('absolute inset-0 size-full object-cover', imgClassName)}
        />
      </picture>
    </div>
  )
}
