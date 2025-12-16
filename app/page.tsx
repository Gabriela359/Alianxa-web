import { ReviewsSection } from "@/components/reviews-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto p-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-center mb-4">Sistema de Comentarios</h1>
          <p className="text-center text-gray-600 mb-6">Versión React con Next.js y Supabase</p>
          <ReviewsSection />
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mt-8">
          <h2 className="text-xl font-semibold mb-3 text-blue-900">📄 Versión HTML Pura</h2>
          <p className="text-blue-800 mb-4">También he creado una versión en HTML puro que puedes usar directamente:</p>
          <ul className="list-disc list-inside space-y-2 text-blue-900">
            <li>
              <code className="bg-white px-2 py-1 rounded">public/index.html</code> - Estructura HTML completa
            </li>
            <li>
              <code className="bg-white px-2 py-1 rounded">public/reviews.css</code> - Estilos CSS puros
            </li>
            <li>
              <code className="bg-white px-2 py-1 rounded">public/reviews.js</code> - JavaScript con Supabase
            </li>
          </ul>
          <p className="mt-4 text-sm text-blue-700">
            <strong>Nota:</strong> Recuerda actualizar las credenciales de Supabase en <code>reviews.js</code>
          </p>
        </div>
      </div>
    </main>
  )
}
