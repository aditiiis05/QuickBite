// =========================================
// QUICKBITE FOOD DETAILS
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // GET ELEMENTS
    // =========================================

    const quantityElement = document.getElementById("quantity");
    const increaseBtn = document.getElementById("increase-btn");
    const decreaseBtn = document.getElementById("decrease-btn");
    const addCartBtn = document.getElementById("add-cart-btn");
    const cartCount = document.getElementById("cart-count");

    const foodName = document.getElementById("food-name");
    const foodPrice = document.getElementById("food-price");
    const foodImage = document.getElementById("food-image");
    const foodDescription = document.getElementById("food-description");
    const foodBadge = document.getElementById("food-badge");


    // =========================================
    // DEFAULT FOOD DATA
    // =========================================

    let food = {

        name: "Delicious Pizza",

        price: 299,

        image:
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",

        description:
            "Freshly prepared delicious pizza made with quality ingredients. Perfect for enjoying a tasty and satisfying meal.",

        type: "veg"

    };


    // =========================================
    // READ URL PARAMETERS
    // =========================================

    const params = new URLSearchParams(window.location.search);

    const nameFromURL = params.get("name");
    const priceFromURL = params.get("price");
    const imageFromURL = params.get("image");
    const typeFromURL = params.get("type");


    if (nameFromURL) {
        food.name = nameFromURL;
    }

    if (priceFromURL && !isNaN(priceFromURL)) {
        food.price = Number(priceFromURL);
    }

    if (imageFromURL) {
        food.image = decodeURIComponent(imageFromURL);
    }

    if (typeFromURL) {
        food.type = typeFromURL;
    }


    // =========================================
    // DISPLAY FOOD
    // =========================================

    foodName.textContent = food.name;

    foodPrice.textContent = food.price;

    foodImage.src = food.image;

    foodImage.alt = food.name;

    foodDescription.textContent = food.description;


    if (food.type.toLowerCase() === "nonveg" ||
        food.type.toLowerCase() === "non-veg") {

        foodBadge.textContent = "🔴 Non-Veg";

        foodBadge.style.background = "#fff0f0";
        foodBadge.style.color = "#e74c3c";

    } else {

        foodBadge.textContent = "🟢 Veg";

    }


    // =========================================
    // QUANTITY
    // =========================================

    let quantity = 1;


    increaseBtn.addEventListener("click", function () {

        quantity++;

        quantityElement.textContent = quantity;

    });


    decreaseBtn.addEventListener("click", function () {

        if (quantity > 1) {

            quantity--;

            quantityElement.textContent = quantity;

        }

    });


    // =========================================
    // GET CART
    // =========================================

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    // =========================================
    // UPDATE CART COUNT
    // =========================================

    function updateCartCount() {

        let totalQuantity = 0;

        cart.forEach(function (item) {

            totalQuantity += Number(item.quantity) || 0;

        });

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

    }


    updateCartCount();


    // =========================================
    // ADD TO CART
    // =========================================

    addCartBtn.addEventListener("click", function () {

        const existingItem = cart.find(function (item) {

            return item.name === food.name;

        });


        if (existingItem) {

            existingItem.quantity += quantity;

        } else {

            cart.push({

                name: food.name,

                price: food.price,

                image: food.image,

                quantity: quantity

            });

        }


        // Save cart

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );


        // Update count

        updateCartCount();


        // Button feedback

        addCartBtn.innerHTML =
            '<i class="fa-solid fa-check"></i> Added to Cart';

        addCartBtn.style.background = "#27ae60";


        setTimeout(function () {

            addCartBtn.innerHTML =
                '<i class="fa-solid fa-cart-plus"></i> Add to Cart';

            addCartBtn.style.background = "";

        }, 1500);

    });

});