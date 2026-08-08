// ==============================
// QuickBite — Cart Page
// Storage key : "quickbite_cart"
// Item shape  : { name, price, qty, img }
// ==============================

const STORAGE_KEY = "quickbite_cart";

// ---- DOM refs ----
const cartItemsEl   = document.getElementById("cart-items");
const subtotalEl    = document.getElementById("subtotal");
const grandTotalEl  = document.getElementById("grand-total");
const cartCountEl   = document.getElementById("cart-count");
const emptyCartEl   = document.getElementById("empty-cart");
const cartContainer = document.querySelector(".cart-container");

// ---- Load cart ----
function getCart() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

// ---- Render ----
function displayCart() {
    const cart = getCart();

    if (cart.length === 0) {
        if (cartContainer) cartContainer.style.display = "none";
        if (emptyCartEl)   emptyCartEl.style.display   = "block";
        if (cartCountEl)   cartCountEl.textContent      = "0";
        return;
    }

    if (cartContainer) cartContainer.style.display = "grid";
    if (emptyCartEl)   emptyCartEl.style.display   = "none";

    let subtotal  = 0;
    let totalQty  = 0;

    cartItemsEl.innerHTML = cart.map((item, i) => {
        const qty      = item.qty || 1;
        const price    = Number(item.price) || 0;
        const itemTotal = price * qty;
        subtotal  += itemTotal;
        totalQty  += qty;

        const imgSrc = item.img && item.img.trim() !== ""
            ? item.img
            : "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=60";

        return `
        <div class="cart-item" id="cart-item-${i}">
            <img src="${imgSrc}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=60'">
            <div class="cart-info">
                <h3>${item.name}</h3>
                <p class="cart-item-price">₹${price}</p>
                <div class="quantity">
                    <button onclick="changeQty(${i}, -1)">−</button>
                    <span>${qty}</span>
                    <button onclick="changeQty(${i}, +1)">+</button>
                </div>
            </div>
            <div class="cart-item-right">
                <p class="price">₹${itemTotal}</p>
                <button class="remove-btn" onclick="removeItem(${i})">
                    <i class="fa-solid fa-trash"></i> Remove
                </button>
            </div>
        </div>`;
    }).join("");

    const delivery   = 40;
    const gst        = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + delivery + gst;

    if (subtotalEl)   subtotalEl.textContent  = "₹" + subtotal;
    if (grandTotalEl) grandTotalEl.textContent = "₹" + grandTotal;

    // update GST dynamically
    const gstEl = document.getElementById("gst-amount");
    if (gstEl) gstEl.textContent = "₹" + gst;

    if (cartCountEl)  cartCountEl.textContent  = totalQty;
}

// ---- Change quantity ----
window.changeQty = function (index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty = (cart[index].qty || 1) + delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart(cart);
    displayCart();
};

// ---- Remove item ----
window.removeItem = function (index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    displayCart();
};

// ---- Clear cart ----
window.clearCart = function () {
    if (confirm("Clear all items from cart?")) {
        saveCart([]);
        displayCart();
    }
};

// ---- Checkout button ----
const checkoutBtn = document.querySelector(".checkout-btn");
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
        const cart = getCart();
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        window.location.href = "checkout.html";
    });
}

// ---- Init ----
displayCart();
