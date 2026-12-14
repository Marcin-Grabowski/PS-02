import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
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
 * Carousel z Figmy (Carousel / Review track): shadcn Carousel na embla-carousel-react, tylko poziomy.
 * Jedno przesunięcie to jeden element (Figma: 6 kart po 3 w widoku = 4 pozycje, licznik „1/4”),
 * a liczba pozycji zmienia się razem z `basis-*` elementów na kolejnych breakpointach.
 * Składanie: <Carousel><CarouselContent><CarouselItem /></CarouselContent> oraz
 * <CarouselPrevious /> <CarouselCounter /> <CarouselNext /> (kontrolki układa rodzic).
 * Strzałki z klawiatury działają, gdy fokus jest wewnątrz karuzeli.
 * `bleed` (Figma: track wychodzi poza kontener): tor sięga obu krawędzi ekranu, a aktywna karta zawsze
 * staje przy lewej krawędzi kontenera, więc poprzednia widać z lewej, a następna z prawej. Każda karta
 * to osobna pozycja (licznik „2/6”), także ostatnia.
 */
export function Carousel({ opts, bleed = false, className, children, ...props }) {
  const rootRef = useRef(null)
  // Odsunięcie aktywnej karty od lewej krawędzi ekranu to połowa różnicy szerokości ekranu i kontenera.
  // Funkcja jest stabilna, żeby Embla nie inicjowała się ponownie przy każdym renderze.
  // „- 12”: poprawka dobrana pomiarem (320, 360, 390, 768 i 1440 px), bo bez niej aktywna karta stała 12 px
  // (połowa odstępu 24 px) za daleko od lewej krawędzi kontenera, a Figma ma ją równo z nim.
  const bleedOpts = useMemo(
    () => ({
      align: (viewSize) => (viewSize - (rootRef.current?.offsetWidth ?? viewSize)) / 2 - 12,
      containScroll: false,
    }),
    [],
  )
  const [viewportRef, api] = useEmblaCarousel({ align: 'start', ...(bleed && bleedOpts), ...opts })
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
        ref={rootRef}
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
 * Viewport (overflow hidden) z torem elementów. Pionowy margines i padding o tej samej wartości
 * nie zmieniają układu, a pozwalają pokazać cień kart (shadow/md sięga ok. 10 px w dół).
 */
export function CarouselContent({ className, ...props }) {
  const { viewportRef, bleed } = useCarousel()
  return (
    <div ref={viewportRef} data-slot="carousel-viewport" className={cn('-my-3 overflow-hidden py-3', bleed && 'mx-[calc(50%-50vw)]')}>
      <div data-slot="carousel-content" className={cn('-ml-6 flex', className)} {...props} />
    </div>
  )
}

/** Element toru: odstęp 24 px (gap/6) to lewy padding, szerokość ustawia rodzic przez `basis-*`. */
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
 * Figma: Button Icon (primary, 48 × 48 px, ikona 24 px, bez cienia); disabled to opacity/40.
 * Przycisk to Button z DS (size default, 48 px, pełne zaokrąglenie) bez poziomego paddingu.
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

/** Licznik pozycji „1/4” (body/md/regular); czytnik ekranu dostaje zmianę przez aria-live. */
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
