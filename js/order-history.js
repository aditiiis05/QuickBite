// =========================================
// QUICKBITE ORDER HISTORY
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const reorderButtons =
        document.querySelectorAll(".reorder-btn");

    const cartCount =
        document.getElementById("cart-count");


    // =========================================
    // UPDATE CART COUNT
    // =========================================

    function updateCartCount() {

        const cart =
            JSON.parse(localStorage.getItem("cart")) || [];

        let total = 0;

        cart.forEach(function (item) {

            total += Number(item.quantity) || 0;

        });

        if (cartCount) {
            cartCount.textContent = total;
        }

    }


    updateCartCount();


    // =========================================
    // REORDER
    // =========================================

    reorderButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const orderCard =
                button.closest(".order-card");

            const itemElements =
                orderCard.querySelectorAll(".order-items p");

            let cart =
                JSON.parse(localStorage.getItem("cart")) || [];


            itemElements.forEach(function (element) {

                const text =
                    element.textContent.trim();

                const parts =
                    text.split(" × ");

                const name =
                    parts[0];

                const quantity =
                    parts[1]
                        ? parseInt(parts[1])
                        : 1;


                // Simple default price
                let price = 200;


                if (name.toLowerCase().includes("pizza")) {
                    price = 299;
                }

                if (name.toLowerCase().includes("biryani")) {
                    price = 250;
                }

                if (name.toLowerCase().includes("chicken")) {
                    price = 320;
                }

                if (name.toLowerCase().includes("paneer")) {
                    price = 220;
                }

                if (name.toLowerCase().includes("garlic")) {
                    price = 150;
                }


                const existingItem =
                    cart.find(function (item) {

                        return item.name === name;

                    });


                if (existingItem) {

                    existingItem.quantity += quantity;

                } else {

                    cart.push({

                        name: name,

                        price: price,

                        image:
                            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",

                        quantity: quantity

                    });

                }

            });


            // Save cart

            localStorage.setItem(
                "cart",
                JSON.stringify(cart)
            );


            updateCartCount();


            // Message

            alert("Items added to your cart!");


            // Go to cart

            window.location.href = "cart.html";

        });

    });

});