// ============================================
// QuickBite — Forgot Password
// ============================================

import { auth } from "./firebase-config.js";
import { sendPasswordResetEmail }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const form       = document.getElementById("forgot-form");
const successMsg = document.getElementById("success-message");
const errorMsg   = document.getElementById("error-message");
const submitBtn  = form ? form.querySelector(".reset-btn") : null;

function showSuccess() {
    if (successMsg) successMsg.style.display = "block";
    if (errorMsg)   errorMsg.style.display   = "none";
}

function showError(msg) {
    if (!errorMsg) {
        const el = document.createElement("p");
        el.id = "error-message";
        el.style.cssText = "color:#e74c3c;font-size:13px;margin:10px 0;text-align:center;";
        form.appendChild(el);
    }
    const el = document.getElementById("error-message");
    if (el) el.textContent = msg;
    if (successMsg) successMsg.style.display = "none";
}

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value.trim();
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending..."; }

        try {
            await sendPasswordResetEmail(auth, email);
            showSuccess();
            if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Reset Link'; }
        } catch (err) {
            if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Reset Link'; }
            switch (err.code) {
                case "auth/user-not-found":   showError("No account found with this email."); break;
                case "auth/invalid-email":    showError("Please enter a valid email address."); break;
                default: showError("Failed to send reset email. Try again.");
            }
        }
    });
}
