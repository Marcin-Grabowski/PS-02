import { useRef } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import { Button } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { cn } from '@/lib/utils'

// Button Icon secondary (48 px) na przyciemnieniu: jasne tło z Figmy pod konturem.
const CONTROL_CLASS = 'w-12 bg-background px-0 aria-disabled:opacity-40'
// Prototyp: podgląd pojawia się przez przenikanie, 200 ms ease-out.
const FADE_CLASS =
  'transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none'

/**
 * Figma: Gallery / Lightbox (7721:19075 desktop, 7721:19122 mobile): karta z podpisem (autor, obszar) i
 * zdjęciem wypełniającym podgląd, pod nią paginacja ‹ 1 / 16 ›. Zamyka kliknięcie w tło i Escape;
 * strzałki na klawiaturze przewijają. Przycisk „Zamknij” widać tylko po wejściu na niego klawiaturą
 * (makieta go nie ma). Koloru przyciemnienia w kodzie z Figmy nie ma: czerń 80%, żeby biały licznik
 * był czytelny.
 * - `items` to [{ image, alt, author, course }];
 * - `index` to numer otwartej pozycji, `null` zamyka; `onIndexChange(n | null)`.
 */
export function GalleryLightbox({ items, index, onIndexChange }) {
  const popupRef = useRef(null)
  // Ostatnia otwarta pozycja zostaje w treści na czas zamykania.
  const lastIndex = useRef(0)
  if (index !== null) lastIndex.current = index
  const current = index ?? lastIndex.current
  const item = items[current]

  const go = (next) => {
    if (next >= 0 && next < items.length) onIndexChange(next)
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') go(current - 1)
    if (event.key === 'ArrowRight') go(current + 1)
  }

  return (
    <Dialog.Root open={index !== null} onOpenChange={(open) => !open && onIndexChange(null)}>
      <Dialog.Portal>
        <Dialog.Backdrop className={cn('fixed inset-0 z-60 bg-black/80', FADE_CLASS)} />
        {/* pointer-events-none: kliknięcie obok karty i przycisków trafia w tło i zamyka. */}
        <Dialog.Popup
          ref={popupRef}
          initialFocus={popupRef}
          onKeyDown={handleKeyDown}
          className={cn(
            'pointer-events-none fixed top-1/2 left-1/2 z-60 flex w-[min(67.5rem,calc(100%-2rem))] -translate-1/2 flex-col items-center gap-6 outline-none',
            FADE_CLASS,
          )}
        >
          <Dialog.Title className="sr-only">Podgląd pracy</Dialog.Title>
          <figure className="pointer-events-auto flex w-full flex-col overflow-clip rounded-3xl bg-card text-foreground shadow-md">
            <figcaption className="flex flex-wrap justify-between gap-x-6 gap-y-2 p-4 text-body-md sm:grid sm:grid-cols-2">
              <span>{item.author}</span>
              <span>{item.course}</span>
            </figcaption>
            <img
              src={item.image}
              alt={item.alt}
              className="h-[min(14.5rem,calc(100dvh-12rem))] w-full object-cover sm:h-[min(36.5rem,calc(100dvh-12rem))]"
            />
          </figure>
          <div className="pointer-events-auto flex items-center gap-4">
            <Button
              variant="outline"
              aria-label="Poprzednia praca"
              disabled={current === 0}
              focusableWhenDisabled
              onClick={() => go(current - 1)}
              className={CONTROL_CLASS}
            >
              <Icon src={chevronRightIcon} className="rotate-180" />
            </Button>
            <p aria-live="polite" className="text-body-md font-medium whitespace-nowrap text-white">
              {current + 1} / {items.length}
            </p>
            <Button
              variant="outline"
              aria-label="Następna praca"
              disabled={current === items.length - 1}
              focusableWhenDisabled
              onClick={() => go(current + 1)}
              className={CONTROL_CLASS}
            >
              <Icon src={chevronRightIcon} />
            </Button>
          </div>
          <Dialog.Close
            render={<Button variant="inverse" />}
            className="pointer-events-auto sr-only focus-visible:not-sr-only"
          >
            Zamknij podgląd
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
