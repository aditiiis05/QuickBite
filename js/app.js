// ===============================
// QuickBite — Global App JS
// ===============================

(function () {

    // -----------------------------------------------
    // Cart badge — reads from localStorage on every page
    // Uses key "quickbite_cart" (array of items)
    // -----------------------------------------------
    function refreshCartBadge() {
        const badge = document.getElementById("cart-count");
        if (!badge) return;
        const cart  = JSON.parse(localStorage.getItem("quickbite_cart")) || [];
        const total = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
        badge.textContent = total;
    }
    refreshCartBadge();

    // -----------------------------------------------
    // Home page search box
    // Typing + Enter or clicking Search → menu.html?search=query
    // -----------------------------------------------
    const searchBox = document.getElementById("searchBox");
    const searchBtn = document.getElementById("searchBtn");

    function doSearch() {
        if (!searchBox) return;
        const q = searchBox.value.trim();
        if (q !== "") {
            window.location.href = "menu.html?search=" + encodeURIComponent(q);
        }
    }

    if (searchBox) {
        searchBox.addEventListener("keypress", function (e) {
            if (e.key === "Enter") doSearch();
        });
    }
    if (searchBtn) {
        searchBtn.addEventListener("click", doSearch);
    }

    // -----------------------------------------------
    // Smooth scroll for in-page anchor links
    // -----------------------------------------------
    document.querySelectorAll("a[href^='#']").forEach(link => {
        link.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // -----------------------------------------------
    // Navbar: highlight active link based on current page
    // -----------------------------------------------
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(link => {
        const href = link.getAttribute("href").split("?")[0];
        if (href === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // -----------------------------------------------
    // Button press animation (subtle scale)
    // -----------------------------------------------
    document.querySelectorAll(".btn").forEach(btn => {
        btn.addEventListener("mousedown",  () => btn.style.transform = "scale(0.97)");
        btn.addEventListener("mouseup",    () => btn.style.transform = "");
        btn.addEventListener("mouseleave", () => btn.style.transform = "");
    });

    // -----------------------------------------------
    // Hamburger menu toggle (mobile)
    // Looks for #hamburger toggling .nav-links.open
    // -----------------------------------------------
    const hamburger = document.getElementById("hamburger");
    const navLinks  = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", function () {
            navLinks.classList.toggle("open");
            this.classList.toggle("active");
        });
        // Close menu when a link is clicked
        navLinks.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => navLinks.classList.remove("open"));
        });
    }

    // -----------------------------------------------
    // Global addToCart helper (used by any page)
    // Stores items as: { name, price, qty, img }
    // -----------------------------------------------
    window.addToCart = function (name, price, img) {
        let cart = JSON.parse(localStorage.getItem("quickbite_cart")) || [];
        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.qty = (existing.qty || 1) + 1;
        } else {
            cart.push({ name, price: Number(price), qty: 1, img: img || "" });
        }
        localStorage.setItem("quickbite_cart", JSON.stringify(cart));
        refreshCartBadge();
        showToast("✅ " + name + " added to cart!");
    };

    // -----------------------------------------------
    // Global toast notification
    // -----------------------------------------------
    window.showToast = function (message) {
        let toast = document.getElementById("qb-toast");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "qb-toast";
            toast.style.cssText = [
                "position:fixed", "bottom:28px", "left:50%",
                "transform:translateX(-50%) translateY(60px)",
                "background:#2d2d2d", "color:#fff",
                "padding:13px 26px", "border-radius:50px",
                "font-size:14px", "font-weight:500",
                "box-shadow:0 8px 28px rgba(0,0,0,0.2)",
                "opacity:0", "transition:opacity .3s,transform .3s",
                "z-index:9999", "pointer-events:none",
                "white-space:nowrap", "font-family:Poppins,sans-serif"
            ].join(";");
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.style.opacity = "1";
        toast.style.transform = "translateX(-50%) translateY(0)";
        clearTimeout(toast._t);
        toast._t = setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateX(-50%) translateY(60px)";
        }, 2600);
    };

    console.log("🍔 QuickBite loaded");

})();
