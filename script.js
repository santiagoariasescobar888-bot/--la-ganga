
const telefono = "573025919037";

// Por ahora el catálogo estará vacío.
// Aquí agregaremos tus prendas reales más adelante.
const productos = [];

const contenedor = document.getElementById("products");

if (productos.length === 0) {
    contenedor.innerHTML = `
        <div class="empty-catalog">
            <h3>PRÓXIMAMENTE</h3>
            <p>Estamos preparando nuestra nueva colección.</p>
            <span>LA GANGA STREETWEAR</span>
        </div>
    `;
}

productos.forEach(producto => {
    const mensaje = encodeURIComponent(
        `Hola, estoy interesado en ${producto.nombre}. ¿Está disponible?`
    );

    contenedor.innerHTML += `
        <article class="product">
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="product-info">
                <h3>${producto.nombre}</h3>
                <p class="price">
                    $${producto.precio.toLocaleString("es-CO")} COP
                </p>
                <a class="buy-button"
                   href="https://wa.me/${telefono}?text=${mensaje}"
                   target="_blank">
                   CONSULTAR PRODUCTO →
                </a>
            </div>
        </article>
    `;
});

const mensajeGeneral = encodeURIComponent(
    "Hola, quiero conocer el catálogo de LA GANGA."
);

document.getElementById("whatsappButton").href =
    `https://wa.me/${telefono}?text=${mensajeGeneral}`;
