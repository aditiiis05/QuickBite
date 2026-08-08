// ============================================
// QuickBite — Order History Page
// Loads orders from Firestore for logged-in user
// ============================================

import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, getDocs, orderBy, query }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const container  = document.querySelector(".order-container");
const noOrdersEl = document.getElementById("no-orders");

function statusClass(status) {
    if (!status) return "delivered";
    const s = status.toLowerCase();
    if (s === "cancelled") return "cancelled";
    if (s === "placed" || s === "processing") return "processing";
    return "delivered";
}

function renderOrders(orders) {
    // Remove static placeholder cards
    document.querySelectorAll(".order-card").forEach(c => c.remove());

    if (orders.length === 0) {
        if (noOrdersEl) noOrdersEl.style.display = "block";
        return;
    }

    if (noOrdersEl) noOrdersEl.style.display = "none";

    const heading = document.querySelector(".order-heading");

    orders.forEach(order => {
        const itemLines = (order.items || [])
            .map(i => `<p>${i.name} × ${i.qty || 1}</p>`)
            .join("");

        const date = order.createdAt?.toDate
            ? order.createdAt.toDate().toLocaleDateString("en-IN", { day:"2-digit", month:"long", year:"numeric" })
            : (order.createdAt || "");

        const card = document.createElement("div");
        card.className = "order-card";
        card.innerHTML = `
            <div class="order-top">
                <div>
                    <span class="order-label">Order ID</span>
                    <strong>#${order.orderId || "QB---"}</strong>
                </div>
                <span class="order-status ${statusClass(order.status)}">${order.status || "Delivered"}</span>
            </div>
            <div class="order-details">
                <div class="order-info">
                    <h3>${order.customerName || "Your Order"}</h3>
                    <p><i class="fa-regular fa-calendar"></i> ${date}</p>
                </div>
                <div class="order-items">${itemLines}</div>
                <div class="order-price">
                    <span>Total</span>
                    <strong>₹${order.total || 0}</strong>
                </div>
            </div>
            <div class="order-bottom">
                <span class="${order.status === 'Cancelled' ? 'cancel-text' : ''}">
                    <i class="fa-solid fa-${order.status === 'Cancelled' ? 'xmark' : 'check'}"></i>
                    ${order.status === 'Cancelled' ? 'Order cancelled' : 'Delivered successfully'}
                </span>
                <button class="reorder-btn" onclick="reorder(${JSON.stringify(order.items || []).replace(/"/g, '&quot;')})">
                    <i class="fa-solid fa-rotate-right"></i> Reorder
                </button>
            </div>`;

        if (heading && heading.nextSibling) {
            container.insertBefore(card, heading.nextSibling);
        } else {
            container.appendChild(card);
        }
    });
}

// ---- Reorder: puts items back in cart ----
window.reorder = function (items) {
    let cart = JSON.parse(localStorage.getItem("quickbite_cart")) || [];
    items.forEach(item => {
        const existing = cart.find(c => c.name === item.name);
        if (existing) {
            existing.qty = (existing.qty || 1) + (item.qty || 1);
        } else {
            cart.push({ name: item.name, price: item.price, qty: item.qty || 1, img: item.img || "" });
        }
    });
    localStorage.setItem("quickbite_cart", JSON.stringify(cart));
    if (typeof window.showToast === "function") {
        window.showToast("✅ Items added to cart!");
    }
    setTimeout(() => window.location.href = "cart.html", 800);
};

// ---- Auth check ----
onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    try {
        const q      = query(collection(db, "users", user.uid, "orders"), orderBy("createdAt", "desc"));
        const snap   = await getDocs(q);
        const orders = snap.docs.map(d => d.data());
        renderOrders(orders);
    } catch (err) {
        console.error("Could not load orders:", err);
        renderOrders([]);
    }
});
