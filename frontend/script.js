
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        category: "Electronics",
        image: "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
        id: 3,
        name: "Casual T-Shirt",
        price: 599,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=T-Shirt"
    },
    {
        id: 4,
        name: "Backpack",
        price: 899,
        category: "Accessories",
        image: "https://placehold.co/300x200?text=Backpack"
    }
];

const productContainer = document.getElementById("productList");

function displayProducts(items) {
    productContainer.innerHTML = "";

    items.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <strong>₹${product.price}</strong>
            <button type="button" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (product) {
        alert(`${product.name} added to cart!`);
    }
}

displayProducts(products);

// Search and category filter
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// Search event
searchInput.addEventListener("input", filterProducts);

// Category filter event
categoryFilter.addEventListener("change", filterProducts);
