// ==========================================
// MAISON DE MARIE
// CONFIGURACIÓN GENERAL
// ==========================================

// Sustituye estas imágenes por tus propias fotografías
// cuando tengas preparada la colección definitiva.

const artwork = "https://commons.wikimedia.org/wiki/Special:FilePath/Bartolom%C3%A9_Esteban_Murillo_-_The_Immaculate_Conception_of_Los_Venerables_-_Google_Art_Project.jpg";

const products = [
    {
        id: 1,
        name: "La Inmaculada",
        category: "clasica",
        description: "Una representación clásica y atemporal.",
        price: 29.90,
        image: artwork,
        filter: "none"
    },
    {
        id: 2,
        name: "Mater Amoris",
        category: "floral",
        description: "Una imagen delicada inspirada en la naturaleza.",
        price: 32.90,
        image: artwork,
        filter: "saturate(0.8) sepia(0.12)"
    },
    {
        id: 3,
        name: "Stella Maris",
        category: "artistica",
        description: "Elegancia y serenidad en una pieza especial.",
        price: 34.90,
        image: artwork,
        filter: "saturate(0.7) hue-rotate(10deg)"
    },
    {
        id: 4,
        name: "Rosa Mystica",
        category: "floral",
        description: "Una composición de inspiración romántica.",
        price: 32.90,
        image: artwork,
        filter: "sepia(0.18) saturate(0.9)"
    },
    {
        id: 5,
        name: "Ave Maria",
        category: "clasica",
        description: "Tradición, arte y devoción.",
        price: 29.90,
        image: artwork,
        filter: "contrast(1.05)"
    },
    {
        id: 6,
        name: "Gratia Plena",
        category: "artistica",
        description: "Una interpretación artística especial.",
        price: 36.90,
        image: artwork,
        filter: "saturate(0.65) brightness(1.05)"
    },
    {
        id: 7,
        name: "Dolce Maria",
        category: "floral",
        description: "Inspirada en la belleza de las flores.",
        price: 32.90,
        image: artwork,
        filter: "sepia(0.1) brightness(1.04)"
    },
    {
        id: 8,
        name: "Mater Dei",
        category: "clasica",
        description: "Una pieza clásica para cualquier espacio.",
        price: 34.90,
        image: artwork,
        filter: "none"
    }
];

// ==========================================
// PRECIOS
// ==========================================

const framePrices = {
    none: 0,
    natural: 12,
    white: 12,
    black: 12,
    gold: 18,
    vintage: 20
};

const sizePrices = {
    small: 0,
    medium: 8,
    large: 17,
    xl: 27
};

const sizeNames = {
    small: "Pequeño (20 × 30 cm)",
    medium: "Mediano (30 × 40 cm)",
    large: "Grande (40 × 50 cm)",
    xl: "Extra grande (50 × 70 cm)"
};

const frameNames = {
    none: "Sin marco",
    natural: "Madera natural",
    white: "Blanco",
    black: "Negro",
    gold: "Dorado",
    vintage: "Envejecido"
};

const backgroundNames = {
    cream: "Blanco roto",
    beige: "Beige",
    pink: "Rosa empolvado",
    sage: "Verde salvia",
    blue: "Azul suave"
};

// ==========================================
// ESTADO DE LA TIENDA
// ==========================================

let selectedProduct = null;

let customization = {
    frame: "none",
    background: "cream",
    size: "medium"
};

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("maisonCart")) || [];
} catch (error) {
    cart = [];
}

// ==========================================
// ELEMENTOS HTML
// ==========================================

const productGrid = document.getElementById("productGrid");

const customModal = document.getElementById("customModal");
const cartModal = document.getElementById("cartModal");

const previewImage = document.getElementById("previewImage");
const previewFrame = document.getElementById("previewFrame");
const previewBackground = document.getElementById("previewBackground");

const customTitle = document.getElementById("customTitle");
const customPrice = document.getElementById("customPrice");

const sizeSelect = document.getElementById("sizeSelect");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

// ==========================================
// UTILIDADES
// ==========================================

function formatPrice(price) {
    return price.toLocaleString("es-ES", {
        style: "currency",
        currency: "EUR"
    });
}

function saveCart() {
    localStorage.setItem("maisonCart", JSON.stringify(cart));
}

function calculatePrice() {
    if (!selectedProduct) return 0;

    return selectedProduct.price
        + framePrices[customization.frame]
        + sizePrices[customization.size];
}

// ==========================================
// MOSTRAR PRODUCTOS
// ==========================================

function renderProducts(category = "todos") {

    productGrid.innerHTML = "";

    const filteredProducts = category === "todos"
        ? products
        : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    style="filter:${product.filter}"
                    onerror="this.style.display='none'"
                >

                <div class="product-overlay">
                    <span>Personalizar pieza</span>
                </div>
            </div>

            <div class="product-info">
                <div>
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                </div>

                <span class="product-price">
                    Desde ${formatPrice(product.price)}
                </span>
            </div>
        `;

        card.addEventListener("click", () => {
            openCustomizer(product.id);
        });

        productGrid.appendChild(card);
    });
}

// ==========================================
// FILTROS DE PRODUCTOS
// ==========================================

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderProducts(button.dataset.filter);
    });

});

// ==========================================
// ABRIR PERSONALIZADOR
// ==========================================

function openCustomizer(productId) {

    selectedProduct = products.find(p => p.id === productId);

    if (!selectedProduct) return;

    customization = {
        frame: "none",
        background: "cream",
        size: "medium"
    };

    customTitle.textContent = selectedProduct.name;

    previewImage.src = selectedProduct.image;
    previewImage.style.filter = selectedProduct.filter;

    sizeSelect.value = "medium";

    document.querySelectorAll(".choice").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.frame === "none"
        );
    });

    document.querySelectorAll(".color-choice").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.bg === "cream"
        );
    });

    updatePreview();

    customModal.classList.add("open");

    document.body.style.overflow = "hidden";
}

// ==========================================
// ACTUALIZAR PREVISUALIZACIÓN
// ==========================================

function updatePreview() {

    previewFrame.className = "preview-frame frame-" + customization.frame;

    previewBackground.className =
        "preview-background bg-" + customization.background;

    customPrice.textContent = formatPrice(calculatePrice());

}

// ==========================================
// SELECCIONAR MARCO
// ==========================================

document.querySelectorAll(".choice").forEach(button => {

    button.addEventListener("click", () => {

        customization.frame = button.dataset.frame;

        document.querySelectorAll(".choice").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        updatePreview();
    });

});

// ==========================================
// SELECCIONAR FONDO
// ==========================================

document.querySelectorAll(".color-choice").forEach(button => {

    button.addEventListener("click", () => {

        customization.background = button.dataset.bg;

        document.querySelectorAll(".color-choice").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        updatePreview();
    });

});

// ==========================================
// SELECCIONAR TAMAÑO
// ==========================================

sizeSelect.addEventListener("change", () => {

    customization.size = sizeSelect.value;

    updatePreview();

});

// ==========================================
// CERRAR PERSONALIZADOR
// ==========================================

document.getElementById("closeCustom").addEventListener("click", () => {

    customModal.classList.remove("open");

    document.body.style.overflow = "";

});

customModal.addEventListener("click", event => {

    if (event.target === customModal) {
        customModal.classList.remove("open");
        document.body.style.overflow = "";
    }

});

// ==========================================
// AÑADIR PRODUCTO AL CARRITO
// ==========================================

document.getElementById("addToCart").addEventListener("click", () => {

    if (!selectedProduct) return;

    const newItem = {
        cartId: Date.now() + Math.random(),
        productId: selectedProduct.id,
        name: selectedProduct.name,
        image: selectedProduct.image,
        filter: selectedProduct.filter,
        frame: customization.frame,
        background: customization.background,
        size: customization.size,
        price: calculatePrice(),
        quantity: 1
    };

    cart.push(newItem);

    saveCart();

    updateCart();

    customModal.classList.remove("open");

    document.body.style.overflow = "";

    document.getElementById("openCart").classList.add("added");

    setTimeout(() => {
        document.getElementById("openCart").classList.remove("added");
    }, 500);

});

// ==========================================
// ACTUALIZAR CARRITO
// ==========================================

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let quantity = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Tu cesta está esperando una pieza especial.
            </p>
        `;

    }

    cart.forEach(item => {

        total += item.price * item.quantity;
        quantity += item.quantity;

        const element = document.createElement("div");

        element.className = "cart-item";

        element.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="filter:${item.filter || "none"}">

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>Marco: ${frameNames[item.frame]}</p>

                <p>Fondo: ${backgroundNames[item.background]}</p>

                <p>Tamaño: ${sizeNames[item.size]}</p>

                <p>Cantidad: ${item.quantity}</p>

                <strong>${formatPrice(item.price * item.quantity)}</strong>

                <div class="quantity-controls">
                    <button class="remove-item" data-id="${item.cartId}">
                        Eliminar producto
                    </button>
                    <button class="remove-item" data-action="minus" data-id="${item.cartId}">
                        −
                    </button>
                    <button class="remove-item" data-action="plus" data-id="${item.cartId}">
                        +
                    </button>
                </div>

            </div>
        `;

        cartItems.appendChild(element);

    });

    cartTotal.textContent = formatPrice(total);

    cartCount.textContent = quantity;

    saveCart();

}

// ==========================================
// MODIFICAR CANTIDADES Y ELIMINAR
// ==========================================

cartItems.addEventListener("click", event => {

    const id = Number(event.target.dataset.id);

    if (!id) return;

    const item = cart.find(product => product.cartId === id);

    if (!item) return;

    const action = event.target.dataset.action;

    if (action === "plus") {
        item.quantity++;
    }

    else if (action === "minus") {

        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.cartId !== id);
        }

    }

    else {
        cart = cart.filter(product => product.cartId !== id);
    }

    updateCart();

});

// ==========================================
// ABRIR Y CERRAR CARRITO
// ==========================================

document.getElementById("openCart").addEventListener("click", () => {

    cartModal.classList.add("open");

    document.body.style.overflow = "hidden";

});

document.getElementById("closeCart").addEventListener("click", () => {

    cartModal.classList.remove("open");

    document.body.style.overflow = "";

});

cartModal.addEventListener("click", event => {

    if (event.target === cartModal) {

        cartModal.classList.remove("open");

        document.body.style.overflow = "";

    }

});

// ==========================================
// CHECKOUT
// ==========================================

document.getElementById("checkoutButton").addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Tu cesta está vacía.");

        return;

    }

    alert(
        "¡Gracias por elegir Maison de Marie!\n\n" +
        "El carrito está preparado, pero todavía debes integrar " +
        "una pasarela de pago y configurar el proceso de compra."
    );

});

// ==========================================
// NEWSLETTER
// ==========================================

document.getElementById("newsletterForm").addEventListener("submit", event => {

    event.preventDefault();

    document.getElementById("newsletterMessage").textContent =
        "¡Gracias por formar parte de Maison de Marie!";

    event.target.reset();

});

// ==========================================
// MENÚ MÓVIL
// ==========================================

document.getElementById("mobileMenu").addEventListener("click", () => {

    document.querySelector(".nav-left").classList.toggle("show");

});

document.querySelectorAll(".nav-left a").forEach(link => {

    link.addEventListener("click", () => {
        document.querySelector(".nav-left").classList.remove("show");
    });

});

// ==========================================
// INICIALIZACIÓN
// ==========================================

renderProducts();

updateCart();
