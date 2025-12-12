// ====================================
//  CARRITO ESTILO TU EJEMPLO
// ====================================

// Carrito almacenado
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Elementos del DOM
const cartPanel = document.getElementById("cart-panel");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

// ===============================
//  AÑADIR AL CARRITO
// ===============================
document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", (e) => {

        // Datos del botón
        const name = e.target.dataset.name;
        const price = parseFloat(e.target.dataset.price);
        const img = e.target.dataset.img;

        cart.push({ name, price, img });

        saveCart();
        updateCart();

        // Abrir carrito
        cartPanel.classList.add("open");
    });
});

// ===============================
//  GUARDAR CARRITO
// ===============================
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ===============================
//  ACTUALIZAR CARRITO
// ===============================
function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((product, index) => {
        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <p><strong>${product.name}</strong></p>
            <p>${product.price} €</p>
            <button class="remove-btn" onclick="removeItem(${index})">❌</button>
        `;

        cartItems.appendChild(div);
        total += product.price;
    });

    cartTotal.textContent = total + "€";
    cartCount.textContent = cart.length;
}

// ===============================
//  ELIMINAR PRODUCTO
// ===============================
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCart();
}

// ===============================
//  ABRIR / CERRAR CARRITO
// ===============================
document.querySelectorAll("[data-cart-toggle]").forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        cartPanel.classList.toggle("open");
    });
});

// ===============================
//  INICIAR
// ===============================
updateCart();
