
// API URL
const apiURL = "https://dummyjson.com/products?limit=8";

// HTML Elements
const productContainer = document.getElementById("productContainer");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");
const searchInput = document.getElementById("searchInput");

let allProducts = [];

// Fetch Products
async function fetchProducts() {
    loading.classList.remove("d-none");
    errorMessage.classList.add("d-none");

    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        allProducts = data.products;

        displayProducts(allProducts);

    } catch (error) {
        console.error("API Error:", error);
        errorMessage.classList.remove("d-none");
        productContainer.innerHTML = "";

    } finally {
        loading.classList.add("d-none");
    }
}

// Display Products
function displayProducts(products) {
    productContainer.innerHTML = "";

    if (products.length === 0) {
        productContainer.innerHTML = `
            <div class="col-12 text-center">
                <p class="text-muted">No products found!</p>
            </div>
        `;
        return;
    }

    products.forEach(product => {
        const productCard = `
            <div class="col-12 col-md-6 col-lg-3">
                <div class="card product-card h-100 shadow-sm">
                    <img src="${product.thumbnail}"
                         class="card-img-top"
                         alt="${product.title}">

                    <div class="card-body">
                        <h5 class="card-title">${product.title}</h5>
                        <p class="text-muted mb-2">
                            Category: ${product.category}
                        </p>
                        <h5 class="text-primary">$${product.price}</h5>
                    </div>
                </div>
            </div>
        `;

        productContainer.innerHTML += productCard;
    });
}

// Search Products
searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);
});

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    successMessage.classList.remove("d-none");
    contactForm.reset();
});

// Back to Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

 // Dark / Light Mode Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.innerHTML = "☀️ Light Mode";
    } else {
        themeToggle.innerHTML = "🌙 Dark Mode";
    }
});

// Load Products
fetchProducts();
