window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  }
});

// Menú móvil
document.addEventListener("DOMContentLoaded", function () {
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

const blogData = {
  1: {
    title: "EcoFlow vs. plantas eléctricas tradicionales",
    date: "15 de noviembre, 2025",
    author: "Alianxa Group",
    image: "/blogs/blog1.jpeg",
    content: `
                    <h3 class="text-2xl font-bold mb-4">La comparación definitiva</h3>
                    <p class="mb-4">Aunque las plantas eléctricas han sido por años la opción más común, EcoFlow llegó para ofrecer una alternativa moderna, silenciosa y eficiente. Esta es la comparación real basada en uso cotidiano.</p>
                    
                    <h4 class="text-xl font-bold mt-6 mb-3">🔇 Ruido</h4>
                    <ul class="list-disc pl-6 mb-4">
                        <li><strong>Planta eléctrica:</strong> entre 60 y 90 decibeles - equivalente a una conversación en voz alta o tráfico pesado</li>
                        <li><strong>EcoFlow:</strong> cero ruido - funcionamiento completamente silencioso</li>
                    </ul>
                    
                    <h4 class="text-xl font-bold mt-6 mb-3">⛽ Combustible</h4>
                    <ul class="list-disc pl-6 mb-4">
                        <li><strong>Planta eléctrica:</strong> consume gasolina o ACPM, genera olores, manchas y requiere mantenimiento constante</li>
                        <li><strong>EcoFlow:</strong> no usa combustible; recarga con corriente o panel solar</li>
                    </ul>
                    
                    <h4 class="text-xl font-bold mt-6 mb-3">🎒 Portabilidad</h4>
                    <ul class="list-disc pl-6 mb-4">
                        <li><strong>Planta eléctrica:</strong> pesadas, requiere arranque manual o eléctrico</li>
                        <li><strong>EcoFlow:</strong> ligera, listo para usar con solo oprimir un botón</li>
                    </ul>
                    
                    <h4 class="text-xl font-bold mt-6 mb-3">⚙️ Estabilidad</h4>
                    <ul class="list-disc pl-6 mb-4">
                        <li><strong>Planta eléctrica:</strong> puede generar picos de voltaje.</li>
                        <li><strong>EcoFlow:</strong> energía limpia, estable y segura.</li>
                    </ul>
                    
                    <h4 class="text-xl font-bold mt-6 mb-3">🌍 Ventaja final</h4>
                    <ul class="list-disc pl-6 mb-4">
                        <li><strong>Planta:</strong> emisiones de CO2 y contaminantes</li>
                        <li><strong>EcoFlow:</strong> 100% limpio, especialmente con paneles solares</li>
                    </ul>
                    
                    <p class="mt-6 bg-blue-50 p-4 rounded-lg">EcoFlow no reemplaza una planta industrial, pero para uso doméstico, emprendedores, oficinas y proyectos medianos es más práctica, más moderna y mucho más limpia.
                    En Alianxa Cúcuta hemos visto que clientes de ferreterías, instaladores y creadores de contenido prefieren EcoFlow porque es una solución inmediata y confiable.</p>                

`,
  },
  2: {
    title: "¿Para qué sirve una EcoFlow? 10 usos reales que te facilitan la vida en Cúcuta",
    date: "14 de noviembre, 2025",
    author: "Alianxa Group",
    image: "/blogs/blog2.jpeg",
    content: `
                    <h3 class="text-2xl font-bold mb-4">10 usos reales que facilitan tu vida</h3>
                    <p class="mb-4">Las estaciones EcoFlow no son solo para emergencias. Hoy son equipos de uso diario que mejoran la productividad y permiten tener energía donde antes no era posible.</p>
                    
                    <ol class="list-decimal pl-6 space-y-4">
                        <li><strong>Proyectos audiovisuales y fotografía: </strong>Creadores de contenido, camarógrafos y fotógrafos pueden alimentar luces, cámaras, cargadores y laptops sin depender de una toma eléctrica.</li>
                        <li><strong>Emprendimientos y ferias: </strong>Muchos vendedores en Cúcuta usan EcoFlow para POS, iluminación, sonido, pantallas y ventiladores en ferias, stands y eventos.</li>
                        <li><strong>Instaladores de seguridad: </strong>Los técnicos pueden alimentar cámaras, routers, herramientas y testers sin parar su trabajo.</li>
                        <li><strong>Viajes y camping: </strong>Para cargar celulares, drones, parlantes, cocinas eléctricas portátiles y neveras de camping.</li>
                        <li><strong>Fincas y zonas rurales: </strong>Perfectas donde no hay energía o cuando se quiere evitar instalar una planta.</li>
                        <li><strong>Foodtrucks y negocios móviles: </strong>Permiten alimentar equipos pequeños sin ruido ni humo.</li>
                        <li><strong>Oficinas portátiles: </strong>Para laptops, routers y luces cuando se necesita un punto de trabajo rápido.</li>
                        <li><strong>Estaciones de CCTV temporales: </strong>Alianxa las usa para pruebas y para alimentar cámaras en sitios donde aún no hay energía.</li>
                        <li><strong>Mantenimiento de herramientas: </strong>Taladros, pulidoras pequeñas, ventiladores industriales y más.</li>
                        <li><strong>Vida diaria: </strong>Desde cargar un celular hasta prender una nevera pequeña durante varias horas.</li>
                    </ol>
                    
                    <p class="mt-6 bg-blue-50 p-4 rounded-lg">En Cúcuta, EcoFlow se vende porque da libertad, no porque haya cortes.</p>
                `,
  },
  3: {
    title: "La evolución de la energía solar portátil",
    date: "13 de noviembre, 2025",
    author: "Alianxa Group",
    image: "/blogs/blog3.jpeg",
    content: `
                    <p class="mb-4">La demanda por soluciones de energía portátil ha crecido en todo el mundo, y EcoFlow se ha posicionado como la marca número uno gracias a su innovación, diseño y rendimiento. Pero ¿qué hace que una estación EcoFlow sea diferente a una batería portátil tradicional? Todo empieza en su tecnología.</p>
                    
                    <h4 class="text-xl font-bold mt-6 mb-3">Energía inteligente y estable</h4>
                    <p class="mb-4">Las estaciones de carga EcoFlow están diseñadas para entregar energía estable y segura a todo tipo de dispositivos: desde celulares hasta refrigeradores pequeños. Su sistema de gestión energética (BMS) protege contra sobrecalentamientos, picos y sobrecargas, garantizando un rendimiento confiable durante años</p>
                    
                    <h4 class="text-xl font-bold mt-6 mb-3">Carga ultrarrápida X-Stream</h4>
                    <p class="mb-4">Uno de los mayores diferenciadores de EcoFlow es su tecnología X-Stream, que permite cargar la estación del 0% al 80% en menos de una hora. Mientras otras marcas tardan 5–6 horas, EcoFlow lo hace en minutos, lo que la convierte en la opción ideal para uso diario, trabajo y actividades al aire libre.</p>
                    
                    <h4 class="text-xl font-bold mt-6 mb-3">Compatibilidad con paneles solares</h4>
                    <p class="mb-4">EcoFlow es líder en integración solar. Sus estaciones permiten conectar paneles plegables o rígidos, convirtiéndolas en una fuente de energía autónoma y sostenible. Esto las hace perfectas para fincas, viajes, camping o lugares donde se necesita energía sin depender de la red.</p>
                    
                    <h4 class="text-xl font-bold mt-6 mb-3">Durabilidad real</h4>
                    <p class="mb-4">EcosFlow utiliza celdas LFP (Litio Ferro Fosfato), lo que aumenta su vida útil a más de 3.000 ciclos. Esto equivale a usar la estación todos los días durante más de 8 años sin pérdida significativa de capacidad.</p>

                    <h4 class="text-xl font-bold mt-6 mb-3">EcoFlow en Cúcuta</h4>
                    <p class="mb-4">En Alianxa Cúcuta ofrecemos modelos como River, River 2 Pro, Delta 2 y Delta Max, todos con garantía y soporte local. Son ideales para emprendedores, creadores de contenido, instaladores, negocios y hogares que buscan energía confiable sin depender de plantas ruidosas o del cableado.</p>
                    
                `,
  }
};

function openModal(id) {
  const data = blogData[id];
  document.getElementById("modal-title").textContent = data.title;
  document.getElementById("modal-date").textContent = data.date;
  document.getElementById("modal-author").textContent = "Por " + data.author;
  document.getElementById(
    "modal-image"
  ).innerHTML = `<img src="${data.image}" alt="${data.title}" class="w-full h-auto">`;
  document.getElementById("modal-content").innerHTML = data.content;
  document.getElementById("modal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal").classList.remove("active");
  document.body.style.overflow = "auto";
}

function closeModalOnBackdrop(event) {
  if (event.target.id === "modal") {
    closeModal();
  }
}

// Close modal with ESC key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});
