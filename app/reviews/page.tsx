import type { Metadata } from 'next'
import { getRating, getReviews } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'
import ReserveBanner from '@/components/ReserveBanner'

export const metadata: Metadata = { title: 'Guest Reviews' }

export default async function ReviewsPage() {
  const reviews = await getReviews()
  const ratings = reviews.map((r) => getRating(r.metadata?.rating)).filter((r) => r > 0)
  const average = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0

  return (
    <>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-center font-serif text-5xl font-bold">Guest Reviews</h1>
        {average > 0 && (
          <div className="mt-6 flex flex-col items-center gap-2">
            <StarRating rating={average} />
            <p className="text-stone-400">
              {average.toFixed(1)} average from {ratings.length} {ratings.length === 1 ? 'review' : 'reviews'}
            </p>
          </div>
        )}
        {reviews.length === 0 ? (
          <p className="mt-12 text-center text-stone-400">No reviews yet.</p>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => <ReviewCard key={review.id} review={review} />)}
          </div>
        )}
      </div>
      <ReserveBanner />
    </>
  )
}