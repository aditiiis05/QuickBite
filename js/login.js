// ============================================
// QuickBite — Login Page
// ============================================

import { auth, provider } from "./firebase-config.js";
import {
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// If already logged in, redirect to home
onAuthStateChanged(auth, (user) => {
    if (user) window.location.href = "index.html";
});

// ---- Helpers ----
function showError(msg) {
    let el = document.getElementById("login-error");
    if (!el) {
        el = document.createElement("p");
        el.id = "login-error";
        el.style.cssText = "color:#e74c3c;font-size:13px;margin:8px 0 0;text-align:center;";
        document.getElementById("loginForm").prepend(el);
    }
    el.textContent = msg;
}

function clearError() {
    const el = document.getElementById("login-error");
    if (el) el.textContent = "";
}

function setLoading(loading) {
    const btn = document.querySelector(".login-btn");
    if (!btn) return;
    btn.disabled = loading;
    btn.textContent = loading ? "Logging in..." : "Login";
}

// ---- Email / Password Login ----
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        clearError();

        const email    = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            window.location.href = "index.html";
        } catch (err) {
            setLoading(false);
            switch (err.code) {
                case "auth/user-not-found":
                    showError("No account found with this email."); break;
                case "auth/wrong-password":
                    showError("Incorrect password. Try again."); break;
                case "auth/invalid-email":
                    showError("Please enter a valid email address."); break;
                case "auth/too-many-requests":
                    showError("Too many failed attempts. Try again later."); break;
                default:
                    showError("Login failed. Please try again.");
            }
        }
    });
}

// ---- Google Sign-In ----
const googleBtn = document.getElementById("googleSignIn");
if (googleBtn) {
    googleBtn.addEventListener("click", async () => {
        clearError();
        try {
            await signInWithPopup(auth, provider);
            window.location.href = "index.html";
        } catch (err) {
            if (err.code !== "auth/popup-closed-by-user") {
                showError("Google sign-in failed. Try again.");
            }
        }
    });
}

// ---- Forgot Password ----
const forgotLink = document.getElementById("forgotPassword");
if (forgotLink) {
    forgotLink.addEventListener("click", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value.trim();
        if (!email) {
            showError("Enter your email above, then click Forgot Password.");
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email);
            showError(""); // clear
            alert("Password reset email sent to " + email);
        } catch (err) {
            showError("Could not send reset email. Check your email address.");
        }
    });
}

// ---- Password visibility toggle ----
const togglePassword = document.getElementById("togglePassword");
if (togglePassword) {
    togglePassword.addEventListener("click", () => {
        const input = document.getElementById("password");
        const icon  = togglePassword.querySelector("i");
        if (input.type === "password") {
            input.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            input.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }
    });
}
