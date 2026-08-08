// ==========================================
// QUICKBITE OFFERS JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // COPY COUPON CODE
    // ==========================================

    const copyButtons = document.querySelectorAll(".copy-btn");

    copyButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const code = this.dataset.code;

            if (!code) {
                return;
            }

            navigator.clipboard.writeText(code)
                .then(function () {

                    const originalText = button.textContent;

                    button.textContent = "Copied!";

                    button.style.color = "#2e7d32";

                    setTimeout(function () {

                        button.textContent = originalText;

                        button.style.color = "";

                    }, 1500);

                })
                .catch(function () {

                    alert("Coupon Code: " + code);

                });

        });

    });


    // ==========================================
    // USE OFFER
    // ==========================================

    const offerButtons =
        document.querySelectorAll(".offer-btn");

    offerButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const code = this.dataset.code;

            if (!code) {
                return;
            }

            // Save coupon for cart/checkout
            localStorage.setItem("quickbiteCoupon", code);

            // Show message
            alert(
                "Offer selected!\n\nCoupon Code: " +
                code +
                "\n\nYou can apply it on the cart page."
            );

            // Go to restaurants page
            window.location.href = "restaurants.html";

        });

    });


    // ==========================================
    // UPDATE CART COUNT
    // ==========================================

    function updateCartCount() {

        const cartCount =
            document.getElementById("cart-count");

        if (!cartCount) {
            return;
        }

        const cart =
            JSON.parse(localStorage.getItem("cart")) || [];

        let totalQuantity = 0;

        cart.forEach(function (item) {

            totalQuantity +=
                Number(item.quantity) || 0;

        });

        cartCount.textContent = totalQuantity;

    }

    updateCartCount();

});