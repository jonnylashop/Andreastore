// Catálogo de demostración local; estos datos se muestran sin consultar la API.
// Cada objeto contiene id, nombre, precio actual/anterior, etiqueta e imagen.
const productos = [{
    id: 1,
    nombre: "Spellbook Crimson",
    precio: 19.99,
    old: 24.99,
    tipo: "new",
    img: "assets/productos/producto-01.jpeg"
}, {
    id: 2,
    nombre: "Arcane Box",
    precio: 29.99,
    old: 0,
    tipo: "sale",
    img: "assets/productos/producto-02.jpeg"
}, {
    id: 3,
    nombre: "Mystic Deck",
    precio: 14.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-03.jpeg"
}, {
    id: 4,
    nombre: "Shadow Relic",
    precio: 39.99,
    old: 49.99,
    tipo: "sale",
    img: "assets/productos/producto-04.jpeg"
}, {
    id: 5,
    nombre: "Runic Pack",
    precio: 9.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-05.jpeg"
}, {
    id: 6,
    nombre: "Legend Sleeve Set",
    precio: 12.99,
    old: 16.99,
    tipo: "sale",
    img: "assets/productos/producto-06.jpeg"
}, {
    id: 7,
    nombre: "Crystal Pouch",
    precio: 11.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-07.jpeg"
}, {
    id: 8,
    nombre: "Phoenix Dice",
    precio: 17.49,
    old: 21.49,
    tipo: "sale",
    img: "assets/productos/producto-08.jpeg"
}, {
    id: 9,
    nombre: "Moonlight Binder",
    precio: 22.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-09.jpeg"
}, {
    id: 10,
    nombre: "Relic Token Set",
    precio: 8.99,
    old: 10.99,
    tipo: "sale",
    img: "assets/productos/producto-10.jpeg"
}, {
    id: 11,
    nombre: "Celestial Playmat",
    precio: 26.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-11.jpeg"
}, {
    id: 12,
    nombre: "Vault Collector Box",
    precio: 44.99,
    old: 52.99,
    tipo: "sale",
    img: "assets/productos/producto-12.jpeg"
}, {
    id: 13,
    nombre: "Obsidian Deck Case",
    precio: 18.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-13.jpeg"
}, {
    id: 14,
    nombre: "Prism Counter Pack",
    precio: 7.99,
    old: 9.99,
    tipo: "sale",
    img: "assets/productos/producto-14.jpeg"
}, {
    id: 15,
    nombre: "Ancient Scroll Tube",
    precio: 15.49,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-15.jpeg"
}, {
    id: 16,
    nombre: "Titanium Token Tray",
    precio: 24.99,
    old: 29.99,
    tipo: "sale",
    img: "assets/productos/producto-16.jpeg"
}, {
    id: 17,
    nombre: "Starlight Collector Tin",
    precio: 31.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-17.jpeg"
}];

// Imagen remota alternativa si el archivo principal de un producto no carga.
const IMG_FALLBACK = "https://via.placeholder.com/400x300?text=Sin+imagen";

// Referencias a elementos HTML para usarlos en JS.
const grid = document.getElementById("grid");
// Elemento que muestra cuántos productos están renderizados.
const count = document.getElementById("count");

// Funcion para pintar tarjetas segun una lista recibida.
function render(lista) {
    // Esta función reconstruye la cuadrícula a partir de la lista recibida.
    // Actualiza contador de resultados.
    count.textContent = `${lista.length} resultados`;

    // Si no hay datos, mostramos mensaje.
    if (!lista.length) {
        grid.innerHTML = "<p>No hay productos para esa busqueda.</p>";
        return;
    }

    // Convierte cada producto en una tarjeta y concatena el HTML resultante.
    grid.innerHTML = lista.map((p) => `
        <article class="card">
            <div class="media">
                <img src="${p.img}" alt="${p.nombre}" loading="lazy" onerror="this.onerror=null;this.src='${IMG_FALLBACK}'" />
            </div>
            <div class="card-body">
                <h3 class="name">${p.nombre}</h3>
                <div class="price-row">
                    <span class="price">${p.precio.toFixed(2)} EUR</span>
                    <!-- El precio anterior solo aparece cuando su valor es mayor que cero. -->
                    ${p.old ? `<span class="old">${p.old.toFixed(2)} EUR</span>` : ""}
                </div>
                <div class="actions">
                    <!-- Estos controles son demostrativos y muestran el producto seleccionado. -->
                    <button class="btn-main" onclick="alert('Anadido: ${p.nombre}')">Ver opciones</button>
                    <button class="btn-soft" onclick="alert('Detalle: ${p.nombre}')">Detalle</button>
                </div>
            </div>
        </article>
    `).join(""); // Une las tarjetas para actualizar el contenedor en una sola operación.
}

// Primera carga de la pagina: renderiza todos los productos.
render(productos);