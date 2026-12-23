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
 * Temporary reviews from Figma (eight cards: six different and two repeated, as in the track) until they are
 * fetched from Google Maps. The entry shape (`id`, `name`, optional `meta`, `rating`, `text`) is what <CardReview
 * /> needs, so Google data only has to be mapped to it and passed in the `reviews` prop.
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
 * Figma: Carousel / Reviews (eyebrow, heading, lead, Reviews / Google rating and Carousel / Review track with Card
 * / Review cards). The page background is global, so the section has none of its own.
 * - `reviews` are Google reviews (temporary ones from Figma by default);
 * - `rating` and `reviewCount` are the average rating and review count in the header (also from Google).
 * The lead ("Tak o zajęciach piszą…") is marked in Figma as working copy pending approval. The card track extends
 * beyond the container to both screen edges (`bleed`): Figma shows part of the previous and next card. Figma shows
 * three full cards in view; narrower screens have two (md), and mobile one 280 px card with a piece of the next
 * (Figma 7017:92521); the header is then left aligned.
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
