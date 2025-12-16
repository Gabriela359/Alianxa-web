import type { Review } from "@/types/review"  // ← Cambia esta línea


interface ReviewsListProps {
  reviews: Review[]
}

export function ReviewsList({ reviews }: ReviewsListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date)
  }

  const getStars = (rating: number) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">🌟 Comentarios Recientes</h2>

      {reviews.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500 text-lg">Aún no hay comentarios. ¡Sé el primero en dejar uno!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-slate-200 pb-6 last:border-b-0 last:pb-0">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">{review.name}</h3>
                  <p className="text-sm text-slate-500">{formatDate(review.created_at)}</p>
                </div>
                <div className="text-amber-400 text-xl">{getStars(review.rating)}</div>
              </div>
              <p className="text-slate-700 leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
