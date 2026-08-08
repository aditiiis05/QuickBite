// ===============================
// Restaurants Page JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("restaurantSearch");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".restaurant-card");
    const noResults = document.getElementById("noResults");

    let activeFilter = "all";

    function toSlug(name) {
        return name
            .trim()
            .toLowerCase()
            .replace(/&/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    }

    function filterRestaurants() {

        const search = searchInput.value.toLowerCase().trim();
        let visible = 0;

        cards.forEach(card => {

            const category = card.dataset.category;
            const name = card.querySelector("h3").textContent.toLowerCase();
            const cuisine = card.querySelector(".cuisine").textContent.toLowerCase();

            const matchFilter =
                activeFilter === "all" ||
                category === activeFilter;

            const matchSearch =
                name.includes(search) ||
                cuisine.includes(search);

            if (matchFilter && matchSearch) {
                card.classList.remove("hidden");
                visible++;
            } else {
                card.classList.add("hidden");
            }

        });

        if (noResults) {
            noResults.style.display = visible ? "none" : "block";
        }

    }

    filterBtns.forEach(btn => {

        btn.addEventListener("click", function () {

            filterBtns.forEach(b => b.classList.remove("active"));

            this.classList.add("active");

            activeFilter = this.dataset.filter;

            filterRestaurants();

        });

    });

    if (searchInput) {
        searchInput.addEventListener("input", filterRestaurants);
    }

    document.querySelectorAll(".fav-btn").forEach(btn => {

        btn.addEventListener("click", function (e) {

            e.stopPropagation();

            const icon = this.querySelector("i");

            this.classList.toggle("active");

            if (this.classList.contains("active")) {
                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");
            } else {
                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");
            }

        });

    });

    cards.forEach(card => {

        card.addEventListener("click", function () {

            const name = this.querySelector("h3").textContent;

            window.location.href =
                "restaurant-details.html?restaurant=" + toSlug(name);

        });

    });

});