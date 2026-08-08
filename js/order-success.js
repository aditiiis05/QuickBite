// ============================================
// QuickBite — Order Success Page
// Reads last order from localStorage
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    const order = JSON.parse(localStorage.getItem("qb_last_order"));

    if (!order) {
        // No order found — redirect home
        window.location.href = "index.html";
        return;
    }

    const set = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val || "—";
    };

    set("order-id",       "#" + (order.orderId || "QB---"));
    set("customer-name",  order.customerName);
    set("payment-method", order.payment === "cod" ? "Cash on Delivery"
                        : order.payment === "upi" ? "UPI"
                        : order.payment === "card" ? "Card"
                        : order.payment);
    set("order-date",     order.createdAt || new Date().toLocaleString());

    // Show items summary if element exists
    const itemsEl = document.getElementById("success-items");
    if (itemsEl && order.items) {
        itemsEl.innerHTML = order.items.map(i =>
            `<p><strong>${i.name}</strong> × ${i.qty || 1} — ₹${(Number(i.price) * (i.qty || 1))}</p>`
        ).join("");
    }

    // Show total
    set("success-total", order.total ? "₹" + order.total : "");

    // Add order history link
    const historyLink = document.getElementById("view-history-link");
    if (historyLink) historyLink.style.display = "inline-block";

    // Clear the stored order after reading
    // (keep it for a few seconds so any refresh still works)
    setTimeout(() => localStorage.removeItem("qb_last_order"), 30000);
});
