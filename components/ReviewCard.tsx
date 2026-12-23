import StarRating from '@/components/StarRating'
import { formatDate, getRating, getText } from '@/lib/cosmic'
import type { Review } from '@/types'

export default function ReviewCard({ review }: { review: Review }) {
  const rating = getRating(review.metadata?.rating)
  const text = getText(review.metadata?.review)
  const date = formatDate(review.metadata?.visit_date)
  const location = review.metadata?.location
  const locationName = typeof location === 'object' ? location?.title : ''

  return (
    <figure className="flex flex-col rounded-2xl border border-stone-800 bg-stone-900 p-6">
      {rating > 0 && <StarRating rating={rating} />}
      {text && <blockquote className="mt-4 whitespace-pre-line leading-relaxed text-stone-300">{text}</blockquote>}
      <figcaption className="mt-auto pt-6 text-sm text-stone-500">
        <p className="font-semibold text-stone-100">{review.title}</p>
        {date && <p>Visited {date}</p>}
        {locationName && <p>{locationName}</p>}
      </figcaption>
    </figure>
  )
}