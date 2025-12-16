/*************************
 * NAVBAR & UI
 *************************/
window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    }
});

// Menú móvil
document.addEventListener("DOMContentLoaded", function() {
    const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            const icon = this.querySelector("i");
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-times");
        });
    }
    
    // Cerrar menú al hacer clic en enlaces
    document.querySelectorAll(".nav-menu a").forEach((link) => {
        link.addEventListener("click", () => {
            if (window.innerWidth <= 768 && navMenu) {
                navMenu.classList.remove("active");
                const icon = mobileMenuToggle?.querySelector("i");
                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-times");
                }
            }
        });
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (!target) return;
        window.scrollTo({
            top: target.offsetTop - 80,
            behavior: "smooth",
        });
    });
});



// Configuración de Supabase
const SUPABASE_URL = "https://oknbeyugrlfypgpuelqg.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9rbmJleXVncmxmeXBncHVlbHFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU4Mjg5MzQsImV4cCI6MjA4MTQwNDkzNH0.BhI6BsItXpkBws1oszc1pbqIrv1djg_MMEEMWk89SBk"

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

let selectedRating = 0

// Inicializar la aplicación
document.addEventListener("DOMContentLoaded", () => {
  initStarRating()
  initForm()
  loadReviews()
})

// Sistema de calificación por estrellas
function initStarRating() {
  const stars = document.querySelectorAll(".star")

  stars.forEach((star) => {
    star.addEventListener("click", () => {
      selectedRating = Number.parseInt(star.dataset.rating)
      document.getElementById("rating").value = selectedRating
      updateStars(selectedRating)
    })

    star.addEventListener("mouseenter", () => {
      updateStars(Number.parseInt(star.dataset.rating))
    })
  })

  document.getElementById("starRating").addEventListener("mouseleave", () => {
    updateStars(selectedRating)
  })
}

function updateStars(rating) {
  const stars = document.querySelectorAll(".star")
  stars.forEach((star, index) => {
    if (index < rating) {
      star.classList.add("active")
    } else {
      star.classList.remove("active")
    }
  })
}

// Inicializar formulario
function initForm() {
  const form = document.getElementById("reviewForm")

  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    // CORREGIDO: Usa las variables correctas
    const name = document.getElementById("name").value
    const rating = Number.parseInt(document.getElementById("rating").value)
    const comment = document.getElementById("comment").value

    if (rating === 0) {
      alert("Por favor selecciona una calificación")
      return
    }

    const submitBtn = form.querySelector(".submit-btn")
    submitBtn.disabled = true
    submitBtn.textContent = "Publicando..."

    try {
      // CORREGIDO: Usa las variables definidas arriba
      const { data, error } = await supabase.from("reviews").insert([
        {
          name: name,        // ← Usa 'name' (variable de arriba)
          rating: rating,    // ← Ya es número
          comment: comment   // ← Usa 'comment'
        },
      ])

      if (error) throw error

      // Mostrar mensaje de éxito
      const successMessage = document.getElementById("successMessage")
      successMessage.classList.add("show")
      setTimeout(() => {
        successMessage.classList.remove("show")
      }, 3000)

      // Limpiar formulario
      form.reset()
      selectedRating = 0
      updateStars(0)

      // Recargar reseñas
      loadReviews()
    } catch (error) {
      console.error("Error al guardar:", error)
      alert("Error al publicar tu reseña. Por favor intenta de nuevo.")
    } finally {
      submitBtn.disabled = false
      submitBtn.textContent = "Publicar Reseña"
    }
  })
}

// Cargar reseñas desde Supabase
async function loadReviews() {
  try {
    const { data: reviews, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error

    displayReviews(reviews)
    updateSummary(reviews)
  } catch (error) {
    console.error("Error al cargar reseñas:", error)
    document.getElementById("reviewsContainer").innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⚠️</div>
                <p class="empty-state-text">Error al cargar los comentarios</p>
            </div>
        `
  }
}

// Mostrar reseñas
function displayReviews(reviews) {
  const container = document.getElementById("reviewsContainer")

  if (reviews.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">💭</div>
                <p class="empty-state-text">No hay comentarios aún. ¡Sé el primero en dejar uno!</p>
            </div>
        `
    return
  }

  container.innerHTML = reviews
    .map(
      (review) => `
        <div class="review-card">
            <div class="review-header">
                <div>
                    <div class="review-author">${escapeHtml(review.name)}</div>
                    <div class="review-date">${formatDate(review.created_at)}</div>
                </div>
                <div class="review-stars">${getStars(review.rating)}</div>
            </div>
            <p class="review-comment">${escapeHtml(review.comment)}</p>
        </div>
    `,
    )
    .join("")
}

// Actualizar resumen de calificaciones
function updateSummary(reviews) {
  if (reviews.length === 0) {
    document.getElementById("avgRating").textContent = "0.0"
    document.getElementById("avgStars").textContent = "☆☆☆☆☆"
    document.getElementById("totalReviews").textContent = "0 reseñas"

    for (let i = 1; i <= 5; i++) {
      document.getElementById(`bar${i}`).style.width = "0%"
      document.getElementById(`count${i}`).textContent = "0"
    }
    return
  }

  // Calcular promedio
  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0)
  const avgRating = totalRating / reviews.length

  // Contar por estrellas
  const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  reviews.forEach((review) => {
    ratingCounts[review.rating]++
  })

  // Actualizar UI
  document.getElementById("avgRating").textContent = avgRating.toFixed(1)
  document.getElementById("avgStars").textContent = getStars(Math.round(avgRating))
  document.getElementById("totalReviews").textContent =
    `${reviews.length} ${reviews.length === 1 ? "reseña" : "reseñas"}`

  // Actualizar barras
  for (let i = 1; i <= 5; i++) {
    const count = ratingCounts[i]
    const percentage = (count / reviews.length) * 100
    document.getElementById(`bar${i}`).style.width = `${percentage}%`
    document.getElementById(`count${i}`).textContent = count
  }
}

// Funciones auxiliares
function getStars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating)
}

function formatDate(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now - date
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return "Hace un momento"
  if (diffMins < 60) return `Hace ${diffMins} ${diffMins === 1 ? "minuto" : "minutos"}`
  if (diffHours < 24) return `Hace ${diffHours} ${diffHours === 1 ? "hora" : "horas"}`
  if (diffDays < 7) return `Hace ${diffDays} ${diffDays === 1 ? "día" : "días"}`

  return date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function escapeHtml(text) {
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}
