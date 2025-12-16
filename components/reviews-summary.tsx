"use client"

import type { Review } from "@/types/review"  // ← Cambia esta línea

interface ReviewsSummaryProps {
  reviews: Review[]
}

export function ReviewsSummary({ reviews }: ReviewsSummaryProps) {
  // Calculate statistics
  const totalReviews = reviews.length
  const ratingCounts = [0, 0, 0, 0, 0] // Index 0 = 1 star, index 4 = 5 stars

  reviews.forEach((review) => {
    if (review.rating >= 1 && review.rating <= 5) {
      ratingCounts[review.rating - 1]++
    }
  })

  const averageRating = totalReviews > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews : 0

  // Generate star display
  const getStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    let stars = ""

    for (let i = 0; i < fullStars; i++) {
      stars += "★"
    }
    if (hasHalfStar) {
      stars += "★"
    }
    while (stars.length < 5) {
      stars += "☆"
    }
    return stars
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Average Rating */}
        <div className="flex flex-col items-center justify-center border-r border-slate-200">
          <div className="text-6xl font-bold text-slate-900">{averageRating.toFixed(1)}</div>
          <div className="text-3xl text-amber-400 my-2">{getStars(averageRating)}</div>
          <div className="text-slate-600">
            {totalReviews} {totalReviews === 1 ? "reseña" : "reseñas"}
          </div>
        </div>

        {/* Rating Bars */}
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = ratingCounts[rating - 1]
            const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0

            return (
              <div key={rating} className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-700 w-8">{rating}★</span>
                <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-slate-600 w-8 text-right">{count}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
