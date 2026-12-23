interface StarRatingProps {
  rating: number
  className?: string
}

export default function StarRating({ rating, className = '' }: StarRatingProps) {
  const safeRating = Number.isFinite(rating) ? Math.min(5, Math.max(0, rating)) : 0
  const filled = Math.round(safeRating)

  return (
    <div
      className={`inline-flex gap-0.5 ${className}`}
      role="img"
      aria-label={`${Number(safeRating.toFixed(1))} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} aria-hidden="true" className={star <= filled ? 'text-amber-500' : 'text-gray-400'}>
          ★
        </span>
      ))}
    </div>
  )
}