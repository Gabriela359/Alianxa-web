import { createClient } from "@/lib/supabase/server"
import { ReviewForm } from "./review-form"
import { ReviewsList } from "./reviews-list"
import type { Review } from "@/types/review"  // ← Cambia esta línea
import { ReviewsSummary } from "./reviews-summary"

export async function ReviewsSection() {
  const supabase = await createClient()

  // Fetch all reviews from database
  const { data: reviews, error } = await supabase.from("reviews").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching reviews:", error)
  }

  const reviewsData = (reviews as Review[]) || []

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">💬 Reseñas y Comentarios</h1>
        <p className="text-lg text-slate-600">Comparte tu experiencia con nosotros</p>
      </div>

      {/* Summary Section */}
      <ReviewsSummary reviews={reviewsData} />

      {/* Content Wrapper */}
      <div className="grid lg:grid-cols-3 gap-8 mt-8">
        {/* Reviews List - Takes 2 columns on large screens */}
        <div className="lg:col-span-2">
          <ReviewsList reviews={reviewsData} />
        </div>

        {/* Review Form - Takes 1 column on large screens */}
        <div className="lg:col-span-1">
          <ReviewForm />
        </div>
      </div>
    </section>
  )
}
