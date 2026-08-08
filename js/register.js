// ============================================
// QuickBite — Register Page
// ============================================

import { auth, db, provider } from "./firebase-config.js";
import {
    createUserWithEmailAndPassword,
    updateProfile,
    signInWithPopup,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, setDoc, serverTimestamp }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// If already logged in, redirect to home
onAuthStateChanged(auth, (user) => {
    if (user) window.location.href = "index.html";
});

// ---- Helpers ----
function showError(msg) {
    let el = document.getElementById("reg-error");
    if (!el) {
        el = document.createElement("p");
        el.id = "reg-error";
        el.style.cssText = "color:#e74c3c;font-size:13px;margin:8px 0 0;text-align:center;";
        document.getElementById("registerForm").prepend(el);
    }
    el.textContent = msg;
}

function setLoading(loading) {
    const btn = document.querySelector(".register-btn");
    if (!btn) return;
    btn.disabled = loading;
    btn.textContent = loading ? "Creating account..." : "Create Account";
}

async function saveUserToFirestore(user, extra = {}) {
    await setDoc(doc(db, "users", user.uid), {
        uid:       user.uid,
        name:      extra.name  || user.displayName || "",
        email:     user.email,
        phone:     extra.phone || "",
        city:      "",
        createdAt: serverTimestamp()
    }, { merge: true });
}

// ---- Register with Email ----
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        showError("");

        const name    = document.getElementById("name").value.trim();
        const email   = document.getElementById("email").value.trim();
        const phone   = document.getElementById("phone").value.trim();
        const pass    = document.getElementById("password").value;
        const confirm = document.getElementById("confirmPassword").value;
        const terms   = document.getElementById("terms").checked;

        if (!terms) { showError("Please accept the Terms & Conditions."); return; }
        if (pass !== confirm) { showError("Passwords do not match."); return; }
        if (pass.length < 6)  { showError("Password must be at least 6 characters."); return; }
        if (phone.length !== 10) { showError("Enter a valid 10-digit phone number."); return; }

        setLoading(true);
        try {
            const cred = await createUserWithEmailAndPassword(auth, email, pass);
            await updateProfile(cred.user, { displayName: name });
            await saveUserToFirestore(cred.user, { name, phone });
            window.location.href = "index.html";
        } catch (err) {
            setLoading(false);
            switch (err.code) {
                case "auth/email-already-in-use":
                    showError("This email is already registered. Try logging in."); break;
                case "auth/invalid-email":
                    showError("Please enter a valid email address."); break;
                case "auth/weak-password":
                    showError("Password is too weak. Use at least 6 characters."); break;
                default:
                    showError("Registration failed. Please try again.");
            }
        }
    });
}

// ---- Google Sign-Up ----
const googleBtn = document.getElementById("googleSignUp");
if (googleBtn) {
    googleBtn.addEventListener("click", async () => {
        showError("");
        try {
            const cred = await signInWithPopup(auth, provider);
            await saveUserToFirestore(cred.user);
            window.location.href = "index.html";
        } catch (err) {
            if (err.code !== "auth/popup-closed-by-user") {
                showError("Google sign-up failed. Try again.");
            }
        }
    });
}

// ---- Password toggles ----
[["togglePassword", "password"], ["toggleConfirmPassword", "confirmPassword"]].forEach(([btnId, inputId]) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener("click", () => {
        const input = document.getElementById(inputId);
        const icon  = btn.querySelector("i");
        if (input.type === "password") {
            input.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            input.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }
    });
});
