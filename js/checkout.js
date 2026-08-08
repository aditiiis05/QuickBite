// ============================================
// QuickBite — Checkout Page
// Reads cart from "quickbite_cart"
// Saves order to Firestore under users/{uid}/orders
// ============================================

import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, addDoc, serverTimestamp }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const CART_KEY = "quickbite_cart";

// ---- DOM refs ----
const checkoutItemsEl = document.getElementById("checkout-items");
const subtotalEl      = document.getElementById("checkout-subtotal");
const gstEl           = document.getElementById("checkout-gst");
const totalEl         = document.getElementById("checkout-total");
const placeOrderBtn   = document.getElementById("placeOrderBtn");
const checkoutForm    = document.getElementById("checkoutForm");

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// ---- Render cart items in summary ----
function renderSummary() {
    const cart = getCart();

    if (!checkoutItemsEl) return;

    if (cart.length === 0) {
        checkoutItemsEl.innerHTML = `
            <div class="empty-checkout">
                <i class="fa-solid fa-cart-shopping"></i>
                <p>Your cart is empty.</p>
                <a href="restaurants.html" class="btn">Browse Restaurants</a>
            </div>`;
        if (subtotalEl) subtotalEl.textContent = "₹0";
        if (totalEl)    totalEl.textContent    = "₹0";
        if (placeOrderBtn) placeOrderBtn.disabled = true;
        return;
    }

    let subtotal = 0;
    checkoutItemsEl.innerHTML = cart.map(item => {
        const qty   = item.qty || 1;
        const price = Number(item.price) || 0;
        const line  = price * qty;
        subtotal += line;
        const imgSrc = item.img || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&q=60";
        return `
        <div class="checkout-item">
            <img src="${imgSrc}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&q=60'">
            <div class="checkout-item-info">
                <h3>${item.name}</h3>
                <p>₹${price} × ${qty}</p>
            </div>
            <div class="checkout-item-price">₹${line}</div>
        </div>`;
    }).join("");

    const delivery   = 40;
    const gst        = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + delivery + gst;

    if (subtotalEl) subtotalEl.textContent = "₹" + subtotal;
    if (gstEl)      gstEl.textContent      = "₹" + gst;
    if (totalEl)    totalEl.textContent    = "₹" + grandTotal;
}

// ---- Pre-fill form from Firebase user ----
onAuthStateChanged(auth, async (user) => {
    if (user) {
        const nameEl = document.getElementById("fullName");
        if (nameEl && !nameEl.value && user.displayName) {
            nameEl.value = user.displayName;
        }
    }
});

// ---- Place Order ----
if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", async () => {
        const cart = getCart();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            window.location.href = "restaurants.html";
            return;
        }

        if (checkoutForm && !checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }

        const phone   = document.getElementById("phone").value.trim();
        const pincode = document.getElementById("pincode").value.trim();

        if (!/^[0-9]{10}$/.test(phone))   { alert("Enter a valid 10-digit phone number."); return; }
        if (!/^[0-9]{6}$/.test(pincode))  { alert("Enter a valid 6-digit PIN code."); return; }

        const paymentEl = document.querySelector('input[name="payment"]:checked');
        const payment   = paymentEl ? paymentEl.value : "cod";

        const subtotal   = cart.reduce((s, i) => s + (Number(i.price) * (i.qty || 1)), 0);
        const gst        = Math.round(subtotal * 0.05);
        const grandTotal = subtotal + 40 + gst;

        const orderData = {
            orderId:     "QB" + Date.now(),
            customerName: document.getElementById("fullName").value.trim(),
            phone,
            address:     document.getElementById("address").value.trim(),
            city:        document.getElementById("city").value.trim(),
            pincode,
            payment,
            items:       cart,
            subtotal,
            gst,
            delivery:    40,
            total:       grandTotal,
            status:      "Placed",
            createdAt:   serverTimestamp()
        };

        placeOrderBtn.disabled   = true;
        placeOrderBtn.textContent = "Placing order...";

        try {
            // Save to Firestore if logged in
            const user = auth.currentUser;
            if (user) {
                const ref = collection(db, "users", user.uid, "orders");
                await addDoc(ref, orderData);
            }

            // Always save locally so order-success page can read it
            localStorage.setItem("qb_last_order", JSON.stringify({
                ...orderData,
                createdAt: new Date().toLocaleString()
            }));

            // Clear cart
            localStorage.removeItem(CART_KEY);

            window.location.href = "order-success.html";

        } catch (err) {
            console.error("Order save failed:", err);
            // Still redirect — order locally saved
            localStorage.setItem("qb_last_order", JSON.stringify({
                ...orderData,
                createdAt: new Date().toLocaleString()
            }));
            localStorage.removeItem(CART_KEY);
            window.location.href = "order-success.html";
        }
    });
}

// ---- Update GST label in checkout.html ----
const staticGst = document.querySelector(".summary-row strong:nth-child(2)");

// ---- Init ----
renderSummary();
