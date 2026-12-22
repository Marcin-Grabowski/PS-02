import { useId } from 'react'
import { CardReview } from '@/components/ui/card/card-review.jsx'
import {
  Carousel,
  CarouselContent,
  CarouselCounter,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel.jsx'
import { GoogleRating } from '@/components/ui/google-rating.jsx'
import { GOOGLE_RATING } from '@/lib/google-rating.js'

/**
 * Tymczasowe opinie z Figmy (osiem kart: sześć różnych i dwie powtórzone, tak jak w tracku), dopóki nie ma pobierania z Google Maps. Kształt wpisu (`id`, `name`,
 * `meta` opcjonalne, `rating`, `text`) to to, czego potrzebuje <CardReview />, więc dane z Google
 * wystarczy zmapować do tej postaci i podać w propsie `reviews`.
 */
const PLACEHOLDER_REVIEWS = [
  {
    id: 'review-1',
    name: 'Marta K.',
    meta: 'Web Designer UI/UX',
    rating: 5,
    text: 'Po roku mam portfolio z trzema projektami i pierwsze zlecenia od klientów.',
  },
  {
    id: 'review-2',
    name: 'Tomasz W.',
    meta: 'Grafika 3D',
    rating: 5,
    text: 'Prowadzący pokazywali, jak pracują w studiu. Wizualizacje z zajęć pokazuję dziś klientom.',
  },
  {
    id: 'review-3',
    name: 'Agnieszka P.',
    meta: 'Grafika DTP',
    rating: 5,
    text: 'Konkretne zadania na każdych zajęciach. Wiem, jak przygotować plik do drukarni bez poprawek.',
  },
  {
    id: 'review-4',
    name: 'Paweł S.',
    meta: 'Blender 3D od podstaw',
    rating: 5,
    text: 'Trzy dni i pierwsza scena gotowa. Dobre tempo dla kogoś, kto wcześniej nie otwierał Blendera.',
  },
  {
    id: 'review-5',
    name: 'Karolina M.',
    meta: 'Graphic Designer',
    rating: 5,
    text: 'Zajęcia w weekendy dało się pogodzić z pracą. Sekretariat pomógł mi z wnioskiem o dofinansowanie.',
  },
  {
    id: 'review-6',
    name: 'Michał R.',
    meta: 'Webflow od podstaw',
    rating: 5,
    text: 'Przeniosłem projekt z Figmy na działającą stronę jeszcze w trakcie kursu. Bez pisania kodu.',
  },
  {
    id: 'review-7',
    name: 'Marta K.',
    meta: 'Web Designer UI/UX',
    rating: 5,
    text: 'Po roku mam portfolio z trzema projektami i pierwsze zlecenia od klientów.',
  },
  {
    id: 'review-8',
    name: 'Tomasz W.',
    meta: 'Grafika 3D',
    rating: 5,
    text: 'Prowadzący pokazywali, jak pracują w studiu. Wizualizacje z zajęć pokazuję dziś klientom.',
  },
]

/**
 * Figma: Carousel / Reviews (nadtytuł, nagłówek, lead, Reviews / Google rating i Carousel / Review
 * track z kartami Card / Review). Tło strony jest globalne, więc sekcja nie ma własnego.
 * - `reviews` to opinie z Google (domyślnie tymczasowe z Figmy);
 * - `rating` i `reviewCount` to ocena średnia i liczba opinii w nagłówku (też z Google).
 * Lead („Tak o zajęciach piszą…”) jest w Figmie oznaczony jako tekst roboczy do zatwierdzenia.
 * Tor kart wychodzi poza kontener do obu krawędzi ekranu (`bleed`): w Figmie widać część poprzedniej
 * i następnej karty. Figma pokazuje trzy pełne karty w widoku; na węższych ekranach są dwie (md), a na mobile
 * jedna karta 280 px z fragmentem następnej (Figma 7017:92521); nagłówek jest wtedy do lewej.
 */
export default function Reviews({
  reviews = PLACEHOLDER_REVIEWS,
  rating = GOOGLE_RATING.rating,
  reviewCount = GOOGLE_RATING.reviewCount,
}) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center overflow-x-clip py-12"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex w-full max-w-156 flex-col items-start gap-4 text-left text-foreground sm:items-center sm:text-center">
          <p className="text-xs font-light text-brand uppercase max-sm:self-center">Opinie</p>
          <h2 id={titleId} className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">
            Opinie słuchaczy w Google
          </h2>
          <p className="text-body-md">Tak o zajęciach piszą słuchacze kursów rocznych i krótkich.</p>

          <GoogleRating rating={rating} reviewCount={reviewCount} />
        </div>

        <Carousel bleed aria-label="Opinie słuchaczy" className="flex w-full flex-col gap-4">
          <CarouselContent className="min-h-60">
            {reviews.map(({ id, ...review }, index) => (
              <CarouselItem
                key={id}
                aria-label={`${index + 1} z ${reviews.length}`}
                className="basis-76 md:basis-1/2 lg:basis-1/3"
              >
                <CardReview {...review} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex items-center justify-center gap-4">
            <CarouselPrevious aria-label="Poprzednie opinie" />
            <CarouselCounter />
            <CarouselNext aria-label="Następne opinie" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
