import { HERO_SIZES } from '@/lib/avif.js'
import { cn } from '@/lib/utils'

/**
 * Hero image, shared by all heroes with a picture: 4:3 below the content, from `lg` as high as the window leaves
 * below the header (38rem to 48rem, never shorter than the text column), without a shadow. At most 578 px wide;
 * from `lg` it keeps to the right edge of the container. The image is decorative (empty alt).
 * `avif` is an optional `srcSet` of AVIF variants, and `src` is then the fallback.
 */
export default function HeroImage({ src, avif, width, height, className, imgClassName }) {
  return (
    <div className={cn('relative aspect-4/3 w-full max-w-144.5 self-center overflow-hidden rounded-3xl lg:aspect-auto lg:min-h-[clamp(38rem,calc(100svh-14rem),48rem)] lg:self-stretch lg:justify-self-end', className)}>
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
