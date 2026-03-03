document.addEventListener("DOMContentLoaded", () => {

    const destinos = [
        { nombre: "España", imagen: "assets/españa.jpg" },
        { nombre: "Francia", imagen: "assets/francia.jpg" },
        { nombre: "Italia", imagen: "assets/italia.jpg" },
        { nombre: "Inglaterra", imagen: "assets/inglaterra.jpg" },
        { nombre: "Holanda", imagen: "assets/holanda.jpg" },
        { nombre: "Alemania", imagen: "assets/alemania.jpg" }
        
    ];

    const grid = document.getElementById("destinations-grid");

destinos.forEach(destino => {
    grid.innerHTML += `
    <div class="col-md-4">
        <div class="card destination-card shadow-sm">
            <img src="${destino.imagen}" class="card-img-top" alt="${destino.nombre}">
            <div class="card-body">
                <h5 class="card-title">${destino.nombre}</h5>
                <p class="card-text">
                    Descubre la magia de ${destino.nombre} con experiencias exclusivas.
                </p>
                <a href="#" class="card-link">
                    Ver itinerario <span class="arrow">→</span>
                </a>
            </div>
        </div>
    </div>
    `;
});

    const testimonios = [
        { imagen: "assets/laura.jpg", texto: "La inmersión cultural que experimenté en Italia superó mis expectativas. Guías eruditos que me llevaron más allá del recorrido turístico tradicional. Altamente recomendado para mentes inquietas.", nombre: "Laura Mendoza" },
        { imagen: "assets/roberto.jpg", texto: "Recorrer la ruta de Gaudí en España organizada por esta agencia es un deleite. La ingeniería de sus experiencias se nota en la fluidez de sus itinerarios diarios y selección de hoteles.", nombre: "Roberto Salazar"},
        { imagen: "assets/alejandro.jpg", texto: "Mi viaje a Alemania con EuroVanguard fue una obra de precisión logística. Cada detalle estaba planeado a la perfección, liberándome de preocupaciones para disfrutar cada momento al máximo.", nombre: "Alejandro Torres" }
    ];

    const container = document.getElementById("testimonials-container");

    testimonios.forEach((persona, index) => {
        container.innerHTML += `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
        <div class="d-flex flex-column align-items-center text-center">
        <img src="${persona.imagen}" class="testimonial-img mb-3">
        <p class="testimonial-text w-75 mx-auto">${persona.texto}</p>
        <h5 class="testimonial-author mt-3">${persona.nombre}</h5>
    </div>
</div>
`;
    });

});
