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
// Referencias al botón flotante, al panel y a los datos del pedido.
const orderToggle = document.getElementById("order-toggle");
const orderPanel = document.getElementById("order-panel");
const closeOrderButton = document.getElementById("close-order");
const orderItems = document.getElementById("order-items");
const orderCount = document.getElementById("order-count");
const orderTotal = document.getElementById("order-total");
const contactName = document.getElementById("contact-name");
const contactPhone = document.getElementById("contact-phone");
const downloadPdfButton = document.getElementById("download-pdf");
const sendWhatsAppButton = document.getElementById("send-whatsapp");

// Cada clave es el ID de un producto; así, si se añade de nuevo, aumenta su cantidad.
const pedido = new Map();
// Número internacional de WhatsApp de la tienda, tomado del enlace del pie de página.
const WHATSAPP_PHONE = "34673121529";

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
                    <!-- Este botón añade el producto a la lista del pedido. -->
                    <button class="btn-main" type="button" data-add-product="${p.id}">Añadir al pedido</button>
                    <!-- El detalle sigue siendo una acción de ejemplo. -->
                    <button class="btn-soft" type="button" data-detail-product="${p.id}">Detalle</button>
                </div>
            </div>
        </article>
    `).join(""); // Une todas las tarjetas en un texto e inserta el resultado en la página.
}

// Al abrir la página, llama a render con la lista completa para mostrar el catálogo.
render(productos);

// Convierte un importe a texto con dos decimales y la moneda de la tienda.
function formatMoney(amount) {
    return `${amount.toFixed(2)} EUR`;
}

// Muestra el panel flotante o lo pliega sin borrar el pedido.
function setOrderPanelOpen(isOpen) {
    orderPanel.hidden = !isOpen;
    orderToggle.setAttribute("aria-expanded", String(isOpen));
}

// Crea un botón de cantidad para una fila del pedido.
function createQuantityButton(label, action, productId, accessibleName) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quantity-button";
    button.textContent = label;
    button.setAttribute("aria-label", accessibleName);
    button.dataset.action = action;
    button.dataset.productId = String(productId);
    return button;
}

// Actualiza la lista, el contador, el importe y el estado de los botones.
function updateOrder() {
    const entries = Array.from(pedido.values());
    const totalUnits = entries.reduce((sum, entry) => sum + entry.quantity, 0);
    const totalPrice = entries.reduce((sum, entry) => sum + entry.product.precio * entry.quantity, 0);

    orderCount.textContent = `${totalUnits} ${totalUnits === 1 ? "artículo" : "artículos"}`;
    orderTotal.textContent = formatMoney(totalPrice);
    downloadPdfButton.disabled = entries.length === 0;
    sendWhatsAppButton.disabled = entries.length === 0;
    orderItems.replaceChildren();

    if (entries.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "empty-order";
        emptyMessage.textContent = "Aún no has añadido productos.";
        orderItems.appendChild(emptyMessage);
        return;
    }

    // Dibuja una fila por producto; las unidades repetidas se resumen en esa fila.
    entries.forEach(({ product, quantity }) => {
        const row = document.createElement("li");
        row.className = "order-item";

        const details = document.createElement("div");
        details.className = "order-item-details";

        const name = document.createElement("strong");
        name.textContent = product.nombre;

        const price = document.createElement("small");
        price.textContent = `${quantity} x ${formatMoney(product.precio)} = ${formatMoney(product.precio * quantity)}`;

        details.append(name, price);

        const controls = document.createElement("div");
        controls.className = "order-item-controls";
        controls.appendChild(createQuantityButton("−", "decrease", product.id, `Quitar una unidad de ${product.nombre}`));

        const quantityText = document.createElement("span");
        quantityText.className = "quantity-value";
        quantityText.textContent = String(quantity);
        controls.append(quantityText, createQuantityButton("+", "increase", product.id, `Añadir una unidad de ${product.nombre}`));

        const removeButton = createQuantityButton("×", "remove", product.id, `Eliminar ${product.nombre} del pedido`);
        removeButton.className = "remove-item";
        controls.appendChild(removeButton);

        row.append(details, controls);
        orderItems.appendChild(row);
    });
}

// Añade una unidad; si el producto ya está en la lista, incrementa su cantidad.
function addProductToOrder(productId) {
    const product = productos.find((item) => item.id === productId);
    if (!product) return;

    const existingEntry = pedido.get(productId);
    pedido.set(productId, {
        product,
        quantity: existingEntry ? existingEntry.quantity + 1 : 1
    });

    updateOrder();
    setOrderPanelOpen(true);
}

// Comprueba que haya productos y que la persona haya escrito sus datos de contacto.
function getOrderForSharing() {
    if (pedido.size === 0) {
        window.alert("Añade al menos un producto antes de preparar el pedido.");
        return null;
    }

    if (!contactName.value.trim()) {
        contactName.focus();
        window.alert("Escribe tu nombre de contacto.");
        return null;
    }

    if (!contactPhone.value.trim()) {
        contactPhone.focus();
        window.alert("Escribe tu teléfono de contacto.");
        return null;
    }

    const entries = Array.from(pedido.values());
    const total = entries.reduce((sum, entry) => sum + entry.product.precio * entry.quantity, 0);

    return {
        entries,
        total,
        name: contactName.value.trim(),
        phone: contactPhone.value.trim(),
        createdAt: new Date()
    };
}

// Construye y descarga el comprobante PDF usando la biblioteca cargada en index.html.
function downloadOrderPdf() {
    const orderDetails = getOrderForSharing();
    if (!orderDetails) return;

    if (!window.jspdf || !window.jspdf.jsPDF) {
        window.alert("No se pudo cargar la herramienta de PDF. Comprueba tu conexión e inténtalo de nuevo.");
        return;
    }

    const pdf = new window.jspdf.jsPDF();
    let verticalPosition = 20;

    pdf.setFontSize(18);
    pdf.text("Pedido para Andrea's Shop", 14, verticalPosition);
    verticalPosition += 12;

    pdf.setFontSize(11);
    pdf.text(`Fecha y hora del pedido: ${orderDetails.createdAt.toLocaleString("es-ES")}`, 14, verticalPosition);
    verticalPosition += 8;
    pdf.text(`Nombre de contacto: ${orderDetails.name}`, 14, verticalPosition);
    verticalPosition += 8;
    pdf.text(`Teléfono de contacto: ${orderDetails.phone}`, 14, verticalPosition);
    verticalPosition += 12;

    pdf.setFontSize(13);
    pdf.text("Productos", 14, verticalPosition);
    verticalPosition += 8;
    pdf.setFontSize(10);

    orderDetails.entries.forEach(({ product, quantity }) => {
        const line = `${quantity} x ${product.nombre} - ${formatMoney(product.precio)} cada uno = ${formatMoney(product.precio * quantity)}`;
        const wrappedLines = pdf.splitTextToSize(line, 180);

        if (verticalPosition + wrappedLines.length * 6 > 275) {
            pdf.addPage();
            verticalPosition = 20;
        }

        pdf.text(wrappedLines, 14, verticalPosition);
        verticalPosition += wrappedLines.length * 6 + 2;
    });

    if (verticalPosition > 275) {
        pdf.addPage();
        verticalPosition = 20;
    }

    pdf.setFontSize(13);
    pdf.text(`TOTAL: ${formatMoney(orderDetails.total)}`, 14, verticalPosition + 4);
    pdf.save(`pedido-andrea-store-${orderDetails.createdAt.toISOString().replace(/[:.]/g, "-")}.pdf`);

    // Avisa después de iniciar la descarga para recordar el siguiente paso.
    window.setTimeout(() => {
        window.alert("¡No te olvides de mandárselo a la artesana!");
    }, 100);
}

// Abre WhatsApp con el pedido escrito; la persona todavía debe pulsar Enviar allí.
function sendOrderToWhatsApp() {
    const orderDetails = getOrderForSharing();
    if (!orderDetails) return;

    const messageLines = [
        "Hola, quiero hacer este pedido:",
        `Fecha y hora: ${orderDetails.createdAt.toLocaleString("es-ES")}`,
        `Nombre de contacto: ${orderDetails.name}`,
        `Teléfono de contacto: ${orderDetails.phone}`,
        "",
        ...orderDetails.entries.map(({ product, quantity }) =>
            `${quantity} x ${product.nombre} - ${formatMoney(product.precio * quantity)}`
        ),
        "",
        `Total: ${formatMoney(orderDetails.total)}`
    ];

    const message = encodeURIComponent(messageLines.join("\n"));
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${message}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

// Escucha los clics del catálogo sin crear un evento distinto para cada tarjeta.
grid.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-product]");
    if (addButton) {
        addProductToOrder(Number(addButton.dataset.addProduct));
        return;
    }

    const detailButton = event.target.closest("[data-detail-product]");
    if (detailButton) {
        const product = productos.find((item) => item.id === Number(detailButton.dataset.detailProduct));
        if (product) window.alert(`Detalle: ${product.nombre}`);
    }
});

// Gestiona abrir y cerrar el panel flotante.
orderToggle.addEventListener("click", () => setOrderPanelOpen(orderPanel.hidden));
closeOrderButton.addEventListener("click", () => setOrderPanelOpen(false));

// Gestiona los botones de sumar, restar y eliminar dentro de la lista del pedido.
orderItems.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const productId = Number(button.dataset.productId);
    const entry = pedido.get(productId);
    if (!entry) return;

    if (button.dataset.action === "increase") {
        entry.quantity += 1;
    } else if (button.dataset.action === "decrease") {
        entry.quantity -= 1;
        if (entry.quantity <= 0) pedido.delete(productId);
    } else if (button.dataset.action === "remove") {
        pedido.delete(productId);
    }

    updateOrder();
});

// Conecta los botones finales con la descarga del documento y el mensaje de WhatsApp.
downloadPdfButton.addEventListener("click", downloadOrderPdf);
sendWhatsAppButton.addEventListener("click", sendOrderToWhatsApp);

// Dibuja inicialmente el mensaje de lista vacía y desactiva las acciones.
updateOrder();