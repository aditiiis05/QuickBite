// ============================================
// QuickBite — Profile Page
// ============================================

import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged, signOut, updateProfile }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, getDoc, setDoc, serverTimestamp }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        // Not logged in — redirect to login
        window.location.href = "login.html";
        return;
    }

    // ---- Populate fields ----
    const nameEl  = document.getElementById("profile-name");
    const emailEl = document.getElementById("profile-email");
    const phoneEl = document.getElementById("profile-phone");
    const cityEl  = document.getElementById("profile-city");

    // Set from Auth immediately
    if (nameEl)  nameEl.value  = user.displayName || "";
    if (emailEl) {
        emailEl.value    = user.email || "";
        emailEl.readOnly = true; // email cannot be changed easily
    }

    // ---- Load extra data from Firestore ----
    try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) {
            const data = snap.data();
            if (nameEl  && data.name)  nameEl.value  = data.name;
            if (phoneEl && data.phone) phoneEl.value = data.phone;
            if (cityEl  && data.city)  cityEl.value  = data.city;
        }
    } catch (err) {
        console.error("Could not load profile data:", err);
    }

    // ---- Save Changes ----
    const saveBtn = document.getElementById("save-profile");
    if (saveBtn) {
        saveBtn.addEventListener("click", async () => {

            const name  = nameEl  ? nameEl.value.trim()  : "";
            const phone = phoneEl ? phoneEl.value.trim() : "";
            const city  = cityEl  ? cityEl.value.trim()  : "";

            saveBtn.textContent = "Saving...";
            saveBtn.disabled    = true;

            try {
                // Update Firebase Auth display name
                await updateProfile(user, { displayName: name });

                // Update Firestore
                await setDoc(doc(db, "users", user.uid), {
                    uid:       user.uid,
                    name,
                    email:     user.email,
                    phone,
                    city,
                    updatedAt: serverTimestamp()
                }, { merge: true });

                saveBtn.textContent = "✅ Saved!";
                saveBtn.disabled    = false;
                setTimeout(() => {
                    saveBtn.innerHTML = '<i class="fa-solid fa-check"></i> Save Changes';
                }, 2000);

            } catch (err) {
                console.error("Save failed:", err);
                saveBtn.textContent = "Save failed — try again";
                saveBtn.disabled    = false;
            }
        });
    }

    // ---- Logout button (if present on profile page) ----
    const logoutBtn = document.getElementById("profile-logout");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", async () => {
            await signOut(auth);
            window.location.href = "index.html";
        });
    }
});
