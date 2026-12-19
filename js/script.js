
// Shopping Cart
let cartCount = 0;

function addToCart() {
    cartCount++;

    document.getElementById("cart-count").textContent = cartCount;

    alert("Product added to your UrbanStyle cart!");
}

// Active Category
let activeCategory = "all";

// Product Search
function searchProducts() {
    displayProducts();
}

// Category Filtering
function filterProducts(category) {
    activeCategory = category;
    displayProducts();
}

// Display Matching Products
function displayProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase();

    let products = document.querySelectorAll(".product-card");
    let categories = document.getElementById("categories");

    products.forEach(function(product) {
        let name = product.getAttribute("data-name").toLowerCase();
        let category = product.getAttribute("data-category");

        let matchesSearch = name.includes(input);
        let matchesCategory =
            activeCategory === "all" || category === activeCategory;

        if (matchesSearch && matchesCategory) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });

    // Hide categories while searching
    if (input.trim() !== "") {
        categories.style.display = "none";
    } else {
        categories.style.display = "block";
    }
}
