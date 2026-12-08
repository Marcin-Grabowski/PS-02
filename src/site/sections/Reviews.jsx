import { useId } from 'react'
import googleRatingLogo from '@/assets/images/google-logo-rating.svg'
import { CardReview } from '@/components/ui/card/card-review.jsx'
import {
  Carousel,
  CarouselContent,
  CarouselCounter,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel.jsx'

/**
 * Tymczasowe opinie z Figmy, dopóki nie ma pobierania z Google Maps. Kształt wpisu (`id`, `name`,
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
]

const OPINION_FORMS = { one: 'opinia', few: 'opinie', many: 'opinii', other: 'opinii' }

/**
 * Figma: Carousel / Reviews (nadtytuł, nagłówek, lead, Reviews / Google rating i Carousel / Review
 * track z kartami Card / Review). Tło strony jest globalne, więc sekcja nie ma własnego.
 * - `reviews` to opinie z Google (domyślnie tymczasowe z Figmy);
 * - `rating` i `reviewCount` to ocena średnia i liczba opinii w nagłówku (też z Google).
 * Lead („Tak o zajęciach piszą…”) jest w Figmie oznaczony jako tekst roboczy do zatwierdzenia.
 * Figma pokazuje trzy karty w widoku; na węższych ekranach są dwie (md) i jedna.
 */
export default function Reviews({ reviews = PLACEHOLDER_REVIEWS, rating = 5, reviewCount = 109 }) {
  const titleId = useId()
  const ratingLabel = rating.toLocaleString('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const opinionForm = OPINION_FORMS[new Intl.PluralRules('pl').select(reviewCount)]

  return (
    <section
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center py-12"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex w-full max-w-156 flex-col items-center gap-4 text-center text-foreground">
          <p className="text-xs font-light text-brand uppercase">Opinie</p>
          <h2 id={titleId} className="text-h2">
            Opinie słuchaczy w Google
          </h2>
          <p className="text-body-md">Tak o zajęciach piszą słuchacze kursów rocznych i krótkich.</p>

          <div className="flex items-center gap-2">
            <img
              src={googleRatingLogo}
              alt="Google"
              width="74"
              height="24"
              className="h-6 w-18.5 shrink-0"
            />
            <div className="flex items-center gap-2">
              <span className="text-body-md font-semibold">{ratingLabel}</span>
              <span
                role="img"
                aria-label={`Ocena ${ratingLabel} na 5`}
                className="text-xs font-normal text-rating"
              >
                ★★★★★
              </span>
              <span className="text-xs">
                {reviewCount} {opinionForm}
              </span>
            </div>
          </div>
        </div>

        <Carousel className="flex w-full flex-col gap-4">
          <CarouselContent className="min-h-60">
            {reviews.map(({ id, ...review }) => (
              <CarouselItem key={id} className="md:basis-1/2 lg:basis-1/3">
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
