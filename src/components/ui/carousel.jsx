import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'

const CarouselContext = createContext(null)

function useCarousel() {
  const context = useContext(CarouselContext)
  if (!context) throw new Error('Elementy karuzeli muszą być wewnątrz <Carousel />')
  return context
}

/**
 * Carousel from Figma (Carousel / Review track): shadcn Carousel on embla-carousel-react, horizontal only. One
 * step moves one item (Figma: 6 cards, 3 in view = 4 positions, counter "1/4"), and the number of positions
 * changes with the items' `basis-*` at successive breakpoints. Composition:
 * <Carousel><CarouselContent><CarouselItem /></CarouselContent> plus <CarouselPrevious /> <CarouselCounter />
 * <CarouselNext /> (the parent lays out the controls). Keyboard arrows work when focus is inside the carousel.
 * Scrolling ends when the last card reaches the right edge of the container, so the number of positions is the
 * number of cards minus the cards in view plus one (8 cards, 3 in view = "6/6").
 * `bleed` (Figma: the track extends beyond the container): cards outside the container stay visible up to the
 * screen edge. The parent (section) must have `overflow-x-clip`, otherwise the page scrolls horizontally.
 */
export function Carousel({ opts, bleed = false, className, children, ...props }) {
  const [viewportRef, api] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps', ...opts })
  const [state, setState] = useState({ canScrollPrev: false, canScrollNext: false, selected: 0, count: 0 })

  const sync = useCallback((embla) => {
    setState({
      canScrollPrev: embla.canScrollPrev(),
      canScrollNext: embla.canScrollNext(),
      selected: embla.selectedScrollSnap(),
      count: embla.scrollSnapList().length,
    })
  }, [])

  useEffect(() => {
    if (!api) return
    sync(api)
    api.on('reInit', sync).on('select', sync)
    return () => {
      api.off('reInit', sync).off('select', sync)
    }
  }, [api, sync])

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = useCallback(() => api?.scrollNext(), [api])

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollPrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollNext()
    }
  }

  return (
    <CarouselContext.Provider value={{ viewportRef, scrollPrev, scrollNext, bleed, ...state }}>
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        onKeyDownCapture={handleKeyDown}
        className={cn('relative', className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

/**
 * Viewport (overflow hidden) with the item track. Equal vertical margin and padding do not change the layout but
 * let the card shadows show (shadow/md reaches about 10 px down).
 */
export function CarouselContent({ className, ...props }) {
  const { viewportRef, bleed } = useCarousel()
  return (
    <div ref={viewportRef} data-slot="carousel-viewport" className={cn('-my-3 py-3', bleed ? 'overflow-visible' : 'overflow-hidden')}>
      <div data-slot="carousel-content" className={cn('-ml-6 flex', className)} {...props} />
    </div>
  )
}

/** Track item: the 24 px gap (gap/6) is left padding, the parent sets the width with `basis-*`. */
export function CarouselItem({ className, ...props }) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn('min-w-0 shrink-0 grow-0 basis-full pl-6', className)}
      {...props}
    />
  )
}

/**
 * Figma: Button Icon (primary, 48 × 48 px, 24 px icon, no shadow); disabled is opacity/40. The button is the DS
 * Button (size default, 48 px, fully rounded) without horizontal padding.
 */
const CONTROL_CLASS = 'w-12 px-0 disabled:opacity-40'

export function CarouselPrevious({ className, ...props }) {
  const { scrollPrev, canScrollPrev } = useCarousel()
  return (
    <Button
      data-slot="carousel-previous"
      aria-label="Poprzedni slajd"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      className={cn(CONTROL_CLASS, className)}
      {...props}
    >
      <Icon src={chevronRightIcon} className="rotate-180" />
    </Button>
  )
}

export function CarouselNext({ className, ...props }) {
  const { scrollNext, canScrollNext } = useCarousel()
  return (
    <Button
      data-slot="carousel-next"
      aria-label="Następny slajd"
      disabled={!canScrollNext}
      onClick={scrollNext}
      className={cn(CONTROL_CLASS, className)}
      {...props}
    >
      <Icon src={chevronRightIcon} />
    </Button>
  )
}

/** Position counter "1/4" (body/md/regular); screen readers get the change through aria-live. */
export function CarouselCounter({ className, ...props }) {
  const { selected, count } = useCarousel()
  return (
    <p
      aria-live="polite"
      data-slot="carousel-counter"
      className={cn('text-body-md text-foreground', className)}
      {...props}
    >
      {count > 0 && `${selected + 1}/${count}`}
    </p>
  )
}
