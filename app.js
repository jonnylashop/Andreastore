// Esta lista guarda los productos de ejemplo directamente en el navegador.
// Todavía no vienen de un servidor ni de una base de datos.
// Cada grupo entre llaves es un producto con varios datos llamados propiedades.
const productos = [{
    // Número que permite distinguir este producto de los demás.
    id: 1,
    // Nombre que aparecerá en la tarjeta.
    nombre: "Spellbook Crimson",
    // Precio actual del producto, como número para poder formatearlo.
    precio: 19.99,
    // Precio anterior; si vale 0, la página no lo muestra.
    old: 24.99,
    // Etiqueta interna para clasificar el producto como novedad u oferta.
    tipo: "new",
    // Dirección relativa de la imagen dentro de la carpeta de la web.
    img: "assets/productos/producto-01.jpeg"
}, {
    // Producto 2: mantiene los mismos campos, pero tiene sus propios valores.
    id: 2,
    nombre: "Arcane Box",
    precio: 29.99,
    old: 0,
    tipo: "sale",
    img: "assets/productos/producto-02.jpeg"
}, {
    // Producto 3 del catálogo.
    id: 3,
    nombre: "Mystic Deck",
    precio: 14.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-03.jpeg"
}, {
    // Producto 4 del catálogo.
    id: 4,
    nombre: "Shadow Relic",
    precio: 39.99,
    old: 49.99,
    tipo: "sale",
    img: "assets/productos/producto-04.jpeg"
}, {
    // Producto 5 del catálogo.
    id: 5,
    nombre: "Runic Pack",
    precio: 9.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-05.jpeg"
}, {
    // Producto 6 del catálogo.
    id: 6,
    nombre: "Legend Sleeve Set",
    precio: 12.99,
    old: 16.99,
    tipo: "sale",
    img: "assets/productos/producto-06.jpeg"
}, {
    // Producto 7 del catálogo.
    id: 7,
    nombre: "Crystal Pouch",
    precio: 11.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-07.jpeg"
}, {
    // Producto 8 del catálogo.
    id: 8,
    nombre: "Phoenix Dice",
    precio: 17.49,
    old: 21.49,
    tipo: "sale",
    img: "assets/productos/producto-08.jpeg"
}, {
    // Producto 9 del catálogo.
    id: 9,
    nombre: "Moonlight Binder",
    precio: 22.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-09.jpeg"
}, {
    // Producto 10 del catálogo.
    id: 10,
    nombre: "Relic Token Set",
    precio: 8.99,
    old: 10.99,
    tipo: "sale",
    img: "assets/productos/producto-10.jpeg"
}, {
    // Producto 11 del catálogo.
    id: 11,
    nombre: "Celestial Playmat",
    precio: 26.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-11.jpeg"
}, {
    // Producto 12 del catálogo.
    id: 12,
    nombre: "Vault Collector Box",
    precio: 44.99,
    old: 52.99,
    tipo: "sale",
    img: "assets/productos/producto-12.jpeg"
}, {
    // Producto 13 del catálogo.
    id: 13,
    nombre: "Obsidian Deck Case",
    precio: 18.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-13.jpeg"
}, {
    // Producto 14 del catálogo.
    id: 14,
    nombre: "Prism Counter Pack",
    precio: 7.99,
    old: 9.99,
    tipo: "sale",
    img: "assets/productos/producto-14.jpeg"
}, {
    // Producto 15 del catálogo.
    id: 15,
    nombre: "Ancient Scroll Tube",
    precio: 15.49,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-15.jpeg"
}, {
    // Producto 16 del catálogo.
    id: 16,
    nombre: "Titanium Token Tray",
    precio: 24.99,
    old: 29.99,
    tipo: "sale",
    img: "assets/productos/producto-16.jpeg"
}, {
    // Producto 17 del catálogo.
    id: 17,
    nombre: "Starlight Collector Tin",
    precio: 31.99,
    old: 0,
    tipo: "new",
    img: "assets/productos/producto-17.jpeg"
}];

// Imagen de reemplazo que se usará si alguna foto local no se puede abrir.
const IMG_FALLBACK = "https://via.placeholder.com/400x300?text=Sin+imagen";

// Busca en el HTML el espacio vacío donde se dibujarán las tarjetas.
const grid = document.getElementById("grid");
// Busca el texto del contador para poder cambiarlo desde JavaScript.
const count = document.getElementById("count");

// Recibe una lista de productos y actualiza la parte visible del catálogo.
function render(lista) {
    // Muestra cuántos productos contiene la lista recibida.
    count.textContent = `${lista.length} resultados`;

    // Si la lista está vacía, muestra un aviso y termina la función aquí.
    if (!lista.length) {
        grid.innerHTML = "<p>No hay productos para esa busqueda.</p>";
        return;
    }

    // map recorre la lista: p representa el producto que se está dibujando en ese momento.
    // Las comillas inclinadas permiten mezclar etiquetas HTML con valores de JavaScript.
    grid.innerHTML = lista.map((p) => `
        <!-- article representa una tarjeta independiente de producto. -->
        <article class="card">
            <!-- Zona de la imagen; las clases conectan el HTML con sus reglas de CSS. -->
            <div class="media">
                <!-- src señala la foto; alt describe la foto; loading=lazy la carga al acercarse. -->
                <!-- onerror cambia a la imagen de respaldo si la foto indicada no existe. -->
                <img src="${p.img}" alt="${p.nombre}" loading="lazy" onerror="this.onerror=null;this.src='${IMG_FALLBACK}'" />
            </div>
            <!-- Contenedor del texto y controles de la tarjeta. -->
            <div class="card-body">
                <!-- Inserta aquí el nombre del producto actual. -->
                <h3 class="name">${p.nombre}</h3>
                <!-- Agrupa el precio actual y, cuando existe, el precio anterior. -->
                <div class="price-row">
                    <!-- toFixed(2) fuerza a mostrar siempre dos cifras decimales. -->
                    <span class="price">${p.precio.toFixed(2)} EUR</span>
                    <!-- El signo ? comprueba si old tiene valor; si no, deja el texto vacío. -->
                    ${p.old ? `<span class="old">${p.old.toFixed(2)} EUR</span>` : ""}
                </div>
                <!-- Fila de botones de ejemplo. -->
                <div class="actions">
                    <!-- onclick ejecuta el aviso al pulsar; todavía no añade al carrito. -->
                    <button class="btn-main" onclick="alert('Anadido: ${p.nombre}')">Ver opciones</button>
                    <!-- Este segundo botón también muestra un aviso, no una ficha real. -->
                    <button class="btn-soft" onclick="alert('Detalle: ${p.nombre}')">Detalle</button>
                </div>
            </div>
        </article>
    `).join(""); // Une todas las tarjetas en un texto e inserta el resultado en la página.
}

// Al abrir la página, llama a render con la lista completa para mostrar el catálogo.
render(productos);