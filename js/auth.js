// ============================================
// QuickBite — Global Auth State
// Included on every page via <script type="module">
// Updates navbar: shows Profile & Logout when
// logged in, shows Login when logged out.
// ============================================

import { auth } from "./firebase-config.js";
import { onAuthStateChanged, signOut }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

onAuthStateChanged(auth, (user) => {

    const loginLink   = document.getElementById("nav-login");
    const profileLink = document.getElementById("nav-profile");
    const logoutLink  = document.getElementById("nav-logout");

    if (user) {
        // Logged in
        if (loginLink)   loginLink.style.display   = "none";
        if (profileLink) profileLink.style.display = "list-item";
        if (logoutLink)  logoutLink.style.display  = "list-item";

        // Store display name for greeting
        localStorage.setItem("qb_user_name", user.displayName || user.email.split("@")[0]);
        localStorage.setItem("qb_user_email", user.email);
    } else {
        // Logged out
        if (loginLink)   loginLink.style.display   = "list-item";
        if (profileLink) profileLink.style.display = "none";
        if (logoutLink)  logoutLink.style.display  = "none";

        localStorage.removeItem("qb_user_name");
        localStorage.removeItem("qb_user_email");
    }
});

// Global logout handler — called by the Logout nav link
window.qbLogout = function () {
    signOut(auth).then(() => {
        window.location.href = "index.html";
    }).catch(err => console.error("Logout error:", err));
};
